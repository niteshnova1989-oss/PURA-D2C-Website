export interface QuizQuestion {
  id: string;
  question: string;
  options: { value: string; label: string; emoji: string }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "skin_type",
    question: "How does your skin feel by midday?",
    options: [
      { value: "oily", label: "Shiny all over", emoji: "✨" },
      { value: "dry", label: "Tight and flaky", emoji: "🌵" },
      { value: "combination", label: "Oily T-zone, dry cheeks", emoji: "⚖️" },
      { value: "sensitive", label: "Easily irritated or red", emoji: "🌸" },
      { value: "normal", label: "Balanced and comfortable", emoji: "☁️" },
    ],
  },
  {
    id: "concern_primary",
    question: "What's your #1 skin concern right now?",
    options: [
      { value: "acne", label: "Breakouts & acne", emoji: "😤" },
      { value: "aging", label: "Fine lines & wrinkles", emoji: "⏳" },
      { value: "hyperpigmentation", label: "Dark spots & uneven tone", emoji: "🎭" },
      { value: "dryness", label: "Dryness & dehydration", emoji: "💧" },
      { value: "pores", label: "Large pores", emoji: "🔬" },
    ],
  },
  {
    id: "concern_secondary",
    question: "Any secondary concern?",
    options: [
      { value: "sensitivity", label: "Redness & sensitivity", emoji: "🌺" },
      { value: "brightening", label: "Dull, lackluster skin", emoji: "💫" },
      { value: "dryness", label: "Dehydration", emoji: "🫙" },
      { value: "pores", label: "Pores & texture", emoji: "🪨" },
      { value: "none", label: "Just the one above", emoji: "✅" },
    ],
  },
  {
    id: "routine_complexity",
    question: "How many steps do you want in your routine?",
    options: [
      { value: "minimal", label: "2–3 steps max", emoji: "⚡" },
      { value: "moderate", label: "4–5 steps", emoji: "🌿" },
      { value: "full", label: "Full 6+ step ritual", emoji: "🧖" },
    ],
  },
  {
    id: "budget",
    question: "What's your monthly skincare budget?",
    options: [
      { value: "budget", label: "Under ₹1,000", emoji: "💰" },
      { value: "mid", label: "₹1,000 – ₹3,000", emoji: "💳" },
      { value: "premium", label: "₹3,000+", emoji: "💎" },
    ],
  },
];
