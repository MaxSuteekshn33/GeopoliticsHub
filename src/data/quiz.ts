export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ftaOrNotQuiz: QuizQuestion[] = [
  {
    id: "q1",
    question: "Which of the following provides the deepest economic integration?",
    options: ["PTA", "FTA", "Customs Union", "Economic Union"],
    correctIndex: 3,
    explanation:
      "An Economic Union is the deepest form here — it's a Common Market (itself a Customs Union plus free movement of labour/capital) that also harmonises economic policy, sometimes including a shared currency. PTA is the shallowest, covering only a limited product list.",
  },
  {
    id: "q2",
    question: "What's the main difference between a Customs Union and a Free Trade Agreement?",
    options: [
      "A Customs Union also sets a common external tariff toward non-members",
      "An FTA always includes services, a Customs Union never does",
      "There is no real difference",
      "A Customs Union is always regional, an FTA is always bilateral",
    ],
    correctIndex: 0,
    explanation:
      "In an FTA, each member keeps setting its own tariffs toward non-member countries. In a Customs Union, members agree on a shared external tariff — a bigger sovereignty trade-off, as seen in the EU.",
  },
  {
    id: "q3",
    question: "India's CEPA with the UAE is best classified as:",
    options: [
      "A narrow Preferential Trade Agreement covering a fixed product list",
      "A Customs Union",
      "A comprehensive agreement covering goods, services and investment",
      "A currency union",
    ],
    correctIndex: 2,
    explanation:
      "CEPA (Comprehensive Economic Partnership Agreement) goes beyond a plain goods FTA to cover services, investment, IP and regulatory cooperation — that's what 'comprehensive' signals in the name.",
  },
  {
    id: "q4",
    question: "Why does India need strict 'Rules of Origin' in its FTAs?",
    options: [
      "To decide which language the agreement is written in",
      "To stop non-member countries routing goods through an FTA partner to dodge tariffs",
      "To set the exchange rate between partner currencies",
      "To determine visa rules for businesspeople",
    ],
    correctIndex: 1,
    explanation:
      "Without strict rules of origin, a non-member country's goods could be lightly processed in an FTA partner country and re-exported to claim tariff-free access — undermining the whole point of negotiated market access.",
  },
  {
    id: "q5",
    question: "India exited RCEP negotiations in 2019 mainly because of concern over:",
    options: [
      "RCEP not including any Asian countries",
      "Market-access terms, especially the risk of a flood of Chinese imports",
      "RCEP being a currency union",
      "India not being invited to join",
    ],
    correctIndex: 1,
    explanation:
      "India was concerned that RCEP's terms, especially with China as a member, would worsen its already-large trade deficit with China and hurt sensitive sectors like dairy and manufacturing — so it chose to stay out.",
  },
  {
    id: "q6",
    question: "A Monetary Union (like the Eurozone) specifically requires members to:",
    options: [
      "Share a single currency and monetary policy",
      "Only trade in goods, not services",
      "Have identical population sizes",
      "Avoid all foreign investment",
    ],
    correctIndex: 0,
    explanation:
      "A Monetary Union means giving up your own currency and independent monetary policy — the Eurozone is the leading real-world example, with the ECB setting one interest rate for all members.",
  },
];
