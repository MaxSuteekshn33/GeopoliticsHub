"use client";

import { useState } from "react";
import Link from "next/link";
import { ftaOrNotQuiz } from "@/data/quiz";
import { cn } from "@/lib/cn";

export function FtaOrNotQuiz() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);

  const question = ftaOrNotQuiz[step];
  const isLast = step === ftaOrNotQuiz.length - 1;
  const isDone = step >= ftaOrNotQuiz.length;

  function choose(index: number) {
    if (revealed) return;
    setSelected(index);
    setRevealed(true);
    if (index === question.correctIndex) setScore((s) => s + 1);
  }

  function next() {
    setSelected(null);
    setRevealed(false);
    setStep((s) => s + 1);
  }

  function restart() {
    setStep(0);
    setSelected(null);
    setRevealed(false);
    setScore(0);
  }

  if (isDone) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">Quiz complete</p>
        <p className="mt-2 text-3xl font-bold text-foreground">
          {score} / {ftaOrNotQuiz.length}
        </p>
        <p className="mt-2 text-sm text-muted">
          {score === ftaOrNotQuiz.length
            ? "Perfect score — you know your trade-agreement hierarchy cold."
            : score >= ftaOrNotQuiz.length / 2
            ? "Solid grasp of the FTA/PTA/Customs Union spectrum."
            : "Worth another pass — revisit the trade agreement types in the dictionary."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={restart}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink hover:opacity-90"
          >
            Retake Quiz
          </button>
          <Link
            href="/learn?category=Trade%20%26%20Economics"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground/80 hover:border-accent hover:text-accent"
          >
            Review Trade Terms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-muted">
        <span>
          Question {step + 1} of {ftaOrNotQuiz.length}
        </span>
        <span>Score: {score}</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border/60">
        <div
          className="h-full rounded-full bg-accent transition-all"
          style={{ width: `${(step / ftaOrNotQuiz.length) * 100}%` }}
        />
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <p className="text-base font-semibold text-foreground">{question.question}</p>

        <div className="mt-4 space-y-2">
          {question.options.map((option, i) => {
            const isCorrect = i === question.correctIndex;
            const isSelected = i === selected;
            return (
              <button
                key={option}
                onClick={() => choose(i)}
                disabled={revealed}
                className={cn(
                  "block w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                  !revealed && "border-border bg-background/40 hover:border-accent",
                  revealed && isCorrect && "border-[var(--status-inforce)] bg-[var(--status-inforce-bg)] text-[var(--status-inforce)]",
                  revealed && isSelected && !isCorrect && "border-alert bg-alert-soft text-alert",
                  revealed && !isCorrect && !isSelected && "border-border text-foreground/60"
                )}
              >
                {option}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="mt-4 rounded-xl border border-accent/30 bg-accent-soft p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">Explanation</p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{question.explanation}</p>
          </div>
        )}

        {revealed && (
          <button
            onClick={next}
            className="mt-4 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink hover:opacity-90"
          >
            {isLast ? "See Results" : "Next Question →"}
          </button>
        )}
      </div>
    </div>
  );
}
