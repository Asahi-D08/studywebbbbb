import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubjectView } from "@/components/SubjectView";
import { getSubject, SUBJECTS } from "@/lib/subjects";

type Props = {
  params: Promise<{ subject: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) return {};
  return { title: `${subject.name.zh} — StudyWeb` };
}

export default async function SubjectPage({ params }: Props) {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();

  return <SubjectView subject={subject} />;
}
