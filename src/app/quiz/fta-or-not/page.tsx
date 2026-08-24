import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FtaOrNotQuiz } from "@/components/quiz/FtaOrNotQuiz";

export const metadata: Metadata = {
  title: "FTA or Not? Quiz",
  description: "A short interactive quiz testing your grasp of trade agreement types — PTA, FTA, Customs Union, Economic Union and where India's deals fit.",
};

export default function FtaOrNotQuizPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Quiz"
        title="FTA or Not?"
        description="Six questions on the trade-agreement spectrum — from PTA to full Economic Union — with an explanation after every answer."
      />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <FtaOrNotQuiz />
      </div>
    </div>
  );
}
