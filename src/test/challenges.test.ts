import { describe, expect, it } from "vitest";

import { challengeCategories, challenges, getRandomChallenge } from "@/lib/challenges";

describe("ChallengeX challenge catalog", () => {
  it("includes at least ten unique challenges in every category", () => {
    for (const category of challengeCategories) {
      const items = challenges.filter((challenge) => challenge.category === category);
      expect(items.length).toBeGreaterThanOrEqual(10);
      expect(new Set(items.map((challenge) => challenge.text)).size).toBe(items.length);
    }
  });

  it("generates from the selected category and avoids repeating the current challenge", () => {
    const current = getRandomChallenge("Fitness", undefined, () => 0);
    const next = getRandomChallenge("Fitness", current.id, () => 0);

    expect(next.category).toBe("Fitness");
    expect(next.id).not.toBe(current.id);
  });

  it("lets Surprise Me draw from the full catalog", () => {
    const surprise = getRandomChallenge("All", undefined, () => 0.99);

    expect(challenges).toContainEqual(surprise);
  });
});