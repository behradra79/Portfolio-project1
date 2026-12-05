import { expect, test, type Page } from "@playwright/test";
import { siteConfig } from "../src/config/site";

const SITE = siteConfig.siteUrl;

const CASE_STUDY_PATHS = [
  "/work/tv-store-journey-mapping",
  "/work/streaming-usage-and-error-analytics",
  "/work/ai-assisted-operator-guides",
  "/work/this-portfolio",
];
const INDEXED_PATHS = ["/", "/about", ...CASE_STUDY_PATHS];

async function headMeta(page: Page) {
  // Read the rendered head directly; a missing tag reads as null.
  const content = (selector: string) =>
    page.evaluate(
      (s) => document.querySelector(s)?.getAttribute("content") ?? null,
      selector,
    );
  return {
    title: await page.title(),
    description: await content('meta[name="description"]'),
    ogTitle: await content('meta[property="og:title"]'),
    ogDescription: await content('meta[property="og:description"]'),
    ogUrl: await content('meta[property="og:url"]'),
    ogImage: await content('meta[property="og:image"]'),
    ogImageWidth: await content('meta[property="og:image:width"]'),
    ogImageAlt: await content('meta[property="og:image:alt"]'),
    twitterCard: await content('meta[name="twitter:card"]'),
    canonical: await page.evaluate(
      () =>
        document.querySelector('link[rel="canonical"]')?.getAttribute("href") ??
        null,
    ),
  };
}

test.describe("SEO and sharing metadata", () => {
  test("every page has a unique title and description", async ({ page }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of [...INDEXED_PATHS, "/no-such-page"]) {
      await page.goto(path);
      const { title, description } = await headMeta(page);
      expect(title, path).toBeTruthy();
      expect(description, path).toBeTruthy();
      titles.add(title);
      descriptions.add(description!);
    }
    expect(titles.size).toBe(INDEXED_PATHS.length + 1);
    expect(descriptions.size).toBe(INDEXED_PATHS.length + 1);
  });

  for (const path of INDEXED_PATHS) {
    test(`${path} exposes Open Graph metadata from the site URL`, async ({
      page,
      request,
    }) => {
      await page.goto(path);
      const meta = await headMeta(page);
      const url = path === "/" ? SITE : `${SITE}${path}`;
      expect(meta.ogTitle).toBeTruthy();
      expect(meta.ogDescription).toBe(meta.description);
      expect(meta.ogUrl).toBe(url);
      expect(meta.canonical).toBe(url);
      expect(meta.twitterCard).toBe("summary_large_image");
      expect(meta.ogImageWidth).toBe("1200");
      expect(meta.ogImageAlt).toBeTruthy();
      expect(meta.ogImage).toMatch(new RegExp(`^${SITE}/`));

      // The image itself is served by this build as a PNG.
      const imagePath = new URL(meta.ogImage!).pathname;
      const image = await request.get(imagePath);
      expect(image.status()).toBe(200);
      expect(image.headers()["content-type"]).toBe("image/png");
    });
  }

  test("each Case Study has its own Open Graph image", async ({ page }) => {
    const images = new Set<string>();
    for (const path of ["/", ...CASE_STUDY_PATHS]) {
      await page.goto(path);
      images.add((await headMeta(page)).ogImage!);
    }
    expect(images.size).toBe(CASE_STUDY_PATHS.length + 1);
  });
});

test.describe("sitemap and robots", () => {
  test("sitemap lists home, About and every Case Study", async ({
    request,
  }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const xml = await response.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.sort()).toEqual(
      INDEXED_PATHS.map((p) => (p === "/" ? SITE : `${SITE}${p}`)).sort(),
    );
  });

  test("robots rules allow indexing and point to the sitemap", async ({
    request,
  }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const robots = await response.text();
    expect(robots).toMatch(/User-Agent: \*/i);
    expect(robots).toMatch(/Allow: \//);
    expect(robots).not.toMatch(/Disallow: \/\s*$/m);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });
});

test.describe("analytics", () => {
  test("browsing the site sets no cookies and shows no banner", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    await page.goto("/about");
    expect(await context.cookies()).toEqual([]);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByText(/cookie/i)).toHaveCount(0);
  });

  test("pages log no console errors when served outside Vercel", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    for (const path of INDEXED_PATHS) {
      await page.goto(path, { waitUntil: "networkidle" });
    }
    expect(errors).toEqual([]);
  });
});

test.describe("structured data", () => {
  test("home page describes Behrad as a Person without phone or address", async ({
    page,
  }) => {
    await page.goto("/");
    const scripts = page.locator('script[type="application/ld+json"]');
    await expect(scripts).toHaveCount(1);
    const data = JSON.parse((await scripts.textContent())!);
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Behrad Rahmani");
    expect(data.jobTitle).toBeTruthy();
    expect(data.url).toBe(SITE);
    expect(data.sameAs).toContain("https://www.linkedin.com/in/behrad-rahmani/");
    for (const key of ["telephone", "address"]) {
      expect(data).not.toHaveProperty(key);
    }
  });
});
