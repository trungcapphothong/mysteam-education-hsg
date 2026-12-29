import { notFound } from "next/navigation";
import { EXAM_BANK, getExamById } from "@/lib/exam-bank";
import { loadReferenceSolutions, type ReferenceSolutions } from "@/lib/exam-files";
import { ExamWorkspace } from "@/components/ExamWorkspace";

export function generateStaticParams() {
  return EXAM_BANK.map((exam) => ({ examId: exam.id }));
}

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ examId: string }>;
}) {
  const { examId } = await params;
  const exam = getExamById(examId);
  if (!exam) {
    notFound();
  }

  const referenceSolutions: Record<string, ReferenceSolutions> = {};
  for (const problem of exam.problems) {
    referenceSolutions[problem.id] = loadReferenceSolutions(exam.id, problem.id);
  }

  return <ExamWorkspace exam={exam} referenceSolutions={referenceSolutions} />;
}
