import type { TopicNotes } from "@/content/types";
import { CS_NOTES } from "@/content/cs";
import { ECONOMICS_NOTES } from "@/content/economics";

const NOTES: Record<string, Record<string, TopicNotes>> = {
  economics: ECONOMICS_NOTES,
  cs: CS_NOTES,
};

export function getTopicNotes(subject: string, topicSlug: string): TopicNotes | undefined {
  return NOTES[subject]?.[topicSlug];
}

export function listNoteParams(): { subject: string; topic: string }[] {
  return Object.entries(NOTES).flatMap(([subject, topics]) =>
    Object.keys(topics).map((topic) => ({ subject, topic })),
  );
}
