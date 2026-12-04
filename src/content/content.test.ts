import { describe, expect, it } from "vitest";
import { getContactCharacter, getContactLinks, getProfile } from "@/content";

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
    expect(linkedIn.href).toBe("https://www.linkedin.com/in/behradrahmani/");
  });

  it("has no CV link while no PDF is configured", () => {
    expect(getContactLinks().cv).toBeUndefined();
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
