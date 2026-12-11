import type { TopicNotes } from "@/content/types";
import a1 from "./A1";
import a2 from "./A2";
import a3 from "./A3";
import a4 from "./A4";
import b1 from "./B1";
import b2 from "./B2";
import b3 from "./B3";
import b4 from "./B4";

/** Keyed by topic slug ("A1" → "A1", "B4" → "B4"). */
export const CS_NOTES: Record<string, TopicNotes> = {
  A1: a1,
  A2: a2,
  A3: a3,
  A4: a4,
  B1: b1,
  B2: b2,
  B3: b3,
  B4: b4,
};
