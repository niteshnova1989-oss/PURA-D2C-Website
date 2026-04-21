"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/quiz-questions";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const question = QUIZ_QUESTIONS[step];
  const total = QUIZ_QUESTIONS.length;
  const progress = ((step) / total) * 100;
  const selected = answers[question.id];

  async function handleNext() {
    if (!selected) return;
    if (step < total - 1) {
      setStep(step + 1);
      return;
    }
    // Submit
    setLoading(true);
    const res = await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    const json = await res.json();
    if (json.success) {
      sessionStorage.setItem("quiz_result", JSON.stringify(json.data));
      router.push("/quiz/results");
    }
    setLoading(false);
  }

  function handleSelect(value: string) {
    setAnswers({ ...answers, [question.id]: value });
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-bark-light mb-2">
            <span>Question {step + 1} of {total}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-1.5 bg-cream-dark rounded-full overflow-hidden">
            <div className="h-full bg-sage rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-card p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-sage" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-bark leading-snug">{question.question}</h2>
          </div>

          <div className="space-y-3 mb-8">
            {question.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                  selected === opt.value
                    ? "border-sage bg-sage/5 text-bark"
                    : "border-cream-dark hover:border-sage/50 text-bark-light"
                }`}
              >
                <span className="text-2xl">{opt.emoji}</span>
                <span className="font-medium text-sm">{opt.label}</span>
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 text-sm text-bark-light hover:text-bark disabled:opacity-30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              onClick={handleNext}
              disabled={!selected || loading}
              className="flex items-center gap-2 bg-sage text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-sage-dark transition-colors disabled:opacity-40"
            >
              {loading ? "Analysing…" : step === total - 1 ? "See My Results" : "Next"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
