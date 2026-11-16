export const LEVEL_UNLOCK_THRESHOLD = 70;

export function canAccessLevel(level: number, completedScores: Record<number, number>): boolean {
  if (level === 1) return true;
  return (completedScores[level - 1] ?? -1) >= LEVEL_UNLOCK_THRESHOLD;
}

export function getStarRating(score: number): number {
  if (score < LEVEL_UNLOCK_THRESHOLD) return 0;
  if (score >= 95) return 3;
  if (score >= 85) return 2;
  return 1;
}

export function calculateScore(correctAnswers: number, totalQuestions: number): number {
  if (totalQuestions <= 0) return 0;
  return Math.round((correctAnswers / totalQuestions) * 100);
}