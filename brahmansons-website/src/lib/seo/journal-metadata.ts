import type { Metadata } from "next";

export function journalRobots(postCount: number): Metadata["robots"] {
  return postCount === 0 ? { index: false, follow: true } : undefined;
}
