import type { Metadata } from "next";
import Link from "next/link";
import { WrittenQuestionForm } from "@/components/trainer/templates/written-question-form";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { FORM_PATHS } from "@/config/trainer-forms";
import { getFrameworks, getLearningAims } from "@/lib/mock/templates";

export const metadata: Metadata = {
  title: "Create New Written Questions Learning Activity",
};

export default async function NewWrittenQuestionsPage() {
  const [learningAims, frameworks] = await Promise.all([
    getLearningAims(),
    getFrameworks(),
  ]);

  return (
    <Panel
      title="Create new learning activity"
      headingLevel="h1"
      action={
        <Link href={FORM_PATHS.writtenQuestions} className={smallButtonClass}>
          Display all learning activity
        </Link>
      }
    >
      <WrittenQuestionForm
        learningAims={learningAims}
        frameworks={frameworks}
      />
    </Panel>
  );
}
