import { describe, expect, it } from "vitest";

import { getLevelQuestions, shuffleQuestions } from "@/data/questions";
import { canAccessLevel, calculateScore, getStarRating, LEVEL_UNLOCK_THRESHOLD } from "@/lib/quiz-progress";

describe("Islamic quiz level progression", () => {
  it("keeps level one open and unlocks the next level at exactly 70 percent", () => {
    expect(LEVEL_UNLOCK_THRESHOLD).toBe(70);
    expect(canAccessLevel(1, {})).toBe(true);
    expect(canAccessLevel(2, { 1: 69 })).toBe(false);
    expect(canAccessLevel(2, { 1: 70 })).toBe(true);
  });

  it("awards one to three stars for passing results", () => {
    expect(getStarRating(70)).toBe(1);
    expect(getStarRating(85)).toBe(2);
    expect(getStarRating(95)).toBe(3);
    expect(getStarRating(69)).toBe(0);
  });

  it("rounds the quiz percentage before applying the passing threshold", () => {
    expect(calculateScore(3, 4)).toBe(75);
    expect(calculateScore(0, 0)).toBe(0);
  });

  it("shuffles all level questions and avoids repeating the previous order on retry", () => {
    const questions = getLevelQuestions("prophets", 1);
    const originalIds = questions.map((question) => question.id);
    const firstAttempt = shuffleQuestions(questions, () => 0, originalIds);
    const retry = shuffleQuestions(questions, () => 0, firstAttempt.map((question) => question.id));

    expect(questions.map((question) => question.id)).toEqual(originalIds);
    expect(firstAttempt.map((question) => question.id)).not.toEqual(originalIds);
    expect(retry.map((question) => question.id)).not.toEqual(firstAttempt.map((question) => question.id));
    expect([...firstAttempt.map((question) => question.id)].sort()).toEqual([...originalIds].sort());
    expect([...retry.map((question) => question.id)].sort()).toEqual([...originalIds].sort());
  });
});