import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicView } from "@/components/TopicView";
import { getTopicNotes, listNoteParams } from "@/content";
import { getSubject, topicSlug } from "@/lib/subjects";

type Props = {
  params: Promise<{ subject: string; topic: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return listNoteParams();
}

function findTopic(subjectSlug: string, slug: string) {
  const subject = getSubject(subjectSlug);
  if (!subject) return undefined;
  const groups = subject.courses[0].groups;
  const topics = groups.flatMap((g) => g.topics.map((tp) => ({ topic: tp, group: g })));
  const index = topics.findIndex((x) => topicSlug(x.topic.code) === slug);
  const notes = getTopicNotes(subject.slug, slug);
  if (index < 0 || !notes) return undefined;
  return {
    subject,
    notes,
    ...topics[index],
    prev: topics[index - 1]?.topic,
    next: topics[index + 1]?.topic,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject, topic } = await params;
  const found = findTopic(subject, topic);
  if (!found) return {};
  return { title: `${found.topic.code} ${found.topic.name.zh} — StudyWeb` };
}

export default async function TopicPage({ params }: Props) {
  const { subject: subjectSlug, topic: slug } = await params;
  const found = findTopic(subjectSlug, slug);
  if (!found) notFound();

  const { subject, notes, topic, group, prev, next } = found;

  return (
    <TopicView
      subject={{ slug: subject.slug, name: subject.name }}
      group={{ code: group.code, title: group.title }}
      topic={topic}
      slug={slug}
      summary={notes.summary}
      sections={notes.sections.map((s) => ({
        id: s.id,
        level: s.level,
        title: s.title,
        zh: s.body.zh,
        en: s.body.en,
      }))}
      sources={notes.sources}
      prev={prev}
      next={next}
    />
  );
}
