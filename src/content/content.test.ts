import { describe, expect, it } from "vitest";
import {
  getContactCharacter,
  getContactLinks,
  getEducationTimeline,
  getProfile,
  getWorkTimeline,
} from "@/content";

describe("profile", () => {
  it("presents Behrad's name, title, pitch and location line", () => {
    const profile = getProfile();
    expect(profile.name).toBe("Behrad Rahmani");
    expect(profile.title).toBe("Associate Product Manager · OTT & IPTV");
    expect(profile.pitch.trim().length).toBeGreaterThan(0);
    expect(profile.location).toBe(
      "Based in Tehran · works with a team in Zagreb",
    );
  });

  it("introduces him as based in Tehran, working with a team in Zagreb", () => {
    const [opening] = getProfile().about.introduction;
    expect(opening).toMatch(/Associate Product Manager at UniqCast/);
    expect(opening).toMatch(/based in Tehran/);
    expect(opening).toMatch(/team in Zagreb/);
    expect(opening).not.toMatch(/UniqCast in Zagreb/);
  });
});

describe("contact links", () => {
  it("has a valid primary email as a mailto link", () => {
    const { email } = getContactLinks();
    expect(email.address).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(email.address).toBe("behrad.ra79@gmail.com");
    expect(email.href).toBe("mailto:behrad.ra79@gmail.com");
  });

  it("has a valid LinkedIn profile URL", () => {
    const { linkedIn } = getContactLinks();
    const url = new URL(linkedIn.href);
    expect(url.protocol).toBe("https:");
    expect(url.hostname).toBe("www.linkedin.com");
    expect(linkedIn.href).toBe("https://www.linkedin.com/in/behrad-rahmani/");
  });

  it("links the CV PDF", () => {
    expect(getContactLinks().cv).toEqual({
      label: "CV (PDF)",
      href: "/behrad-rahmani-cv.pdf",
    });
  });

  it("exposes no phone number", () => {
    expect(Object.keys(getContactLinks())).not.toContain("phone");
  });
});

describe("contact character", () => {
  it("greets visitors with the agreed speech bubble line", () => {
    expect(getContactCharacter().bubble).toBe(
      "Hey! Hiring a Product Owner for streaming? Let's talk.",
    );
  });
});

describe("work timeline", () => {
  it("lists roles newest first, with years only", () => {
    expect(
      getWorkTimeline().map((e) => [e.organisation, e.role, e.years]),
    ).toEqual([
      ["UniqCast", "Associate Product Manager", "2026–present"],
      ["UniqCast", "Associate Researcher", "2024–2026"],
      ["UniqCast", "Product Manager Intern", "2024"],
      ["Namava", "Product Manager Intern", "2023–2024"],
      ["SnappTrip", "Data Analyst", "2021"],
    ]);
  });
});

describe("education timeline", () => {
  it("lists studies newest first, with years only", () => {
    expect(
      getEducationTimeline().map((e) => [e.organisation, e.role, e.years]),
    ).toEqual([
      [
        "Tarbiat Modares University",
        "Master's, Data Analysis and System Modeling",
        "2024–present",
      ],
      [
        "Amirkabir University of Technology",
        "BSc Industrial Engineering",
        "2018–2023",
      ],
    ]);
  });
});

describe("about text", () => {
  it("has a teaser, introduction, learning journey and interests", () => {
    const { about } = getProfile();
    expect(about.teaser.trim().length).toBeGreaterThan(0);
    for (const part of [
      about.introduction,
      about.learningJourney,
      about.interests,
    ]) {
      expect(part.length).toBeGreaterThan(0);
      for (const paragraph of part) {
        expect(paragraph.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
