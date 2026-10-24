export interface MCQ {
  id: string;
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const GUARDIAN_QUESTIONS: MCQ[] = [
  {
    id: "g1", topic: "Emergency supplies",
    question: "Which set belongs in an emergency go-bag?",
    options: ["Video game console and snacks", "Water, medicines, torch, first-aid kit, copies of documents", "Heavy furniture tools", "Only a phone"],
    answer: 1, explanation: "Focus on essentials that keep you safe, healthy and identifiable for at least a few days.",
  },
  {
    id: "g2", topic: "Warning verification",
    question: "A dramatic forwarded message says a dam will burst tonight. What first?",
    options: ["Forward it to everyone immediately", "Check official sources like your state disaster authority or SACHET alerts", "Ignore all warnings forever", "Post it with extra details"],
    answer: 1, explanation: "Verify with official channels before acting or sharing — rumours can cause panic.",
  },
  {
    id: "g3", topic: "Flood avoidance",
    question: "How deep must moving water be to knock an adult off their feet?",
    options: ["Waist-deep only", "It can happen in water just ankle-to-knee deep", "Only deeper than 2 metres", "Moving water is never dangerous"],
    answer: 1, explanation: "Even shallow fast-moving water can sweep people away. Avoid walking or driving through floods.",
  },
  {
    id: "g4", topic: "Safe evacuation",
    question: "During a fire evacuation you should:",
    options: ["Use the lift", "Stay low under smoke and use stairs to your nearest safe exit", "Go back for belongings", "Hide in a cupboard"],
    answer: 1, explanation: "Lifts can fail in fires. Get out, stay out, and go to your meeting point.",
  },
  {
    id: "g5", topic: "Community support",
    question: "An older neighbor lives alone and a storm is forecast. A good action is:",
    options: ["Assume someone else will help", "Check in early by phone or visit, and help them prepare if they want it", "Break into their home to move them", "Post their address online"],
    answer: 1, explanation: "Respectful early check-ins help people prepare without putting anyone at risk.",
  },
  {
    id: "g6", topic: "Preparedness planning",
    question: "A family emergency plan should include:",
    options: ["A meeting point and how you'll contact each other", "Only the address of a hotel", "Nothing — plans are pointless", "A list of favourite movies"],
    answer: 0, explanation: "Meeting points and communication plans help families reunite when separated.",
  },
  {
    id: "g7", topic: "Emergency communication",
    question: "When calling emergency services, what should you share first?",
    options: ["Your full life story", "Location, what happened, and whether anyone is hurt", "Nothing, just hang up", "Your opinion of the situation"],
    answer: 1, explanation: "Clear location and situation details help responders reach you quickly.",
  },
  {
    id: "g8", topic: "Earthquake safety",
    question: "If you are indoors during an earthquake:",
    options: ["Run outside immediately", "Drop, Cover and Hold On under sturdy furniture", "Stand in a doorway near glass", "Use the lift to leave"],
    answer: 1, explanation: "Drop, Cover and Hold On protects you from falling objects until the shaking stops.",
  },
  {
    id: "g9", topic: "Humanitarian principles",
    question: "Relief should be given:",
    options: ["Based on need, without discrimination", "Only to people we know", "Only to those who pay", "Randomly"],
    answer: 0, explanation: "Humanity and impartiality mean helping based on need alone.",
  },
  {
    id: "g10", topic: "Heatwaves",
    question: "During a heatwave, which helps most?",
    options: ["Exercise at noon", "Drink water regularly and stay in shade during peak hours", "Leave children in a parked car briefly", "Wear heavy dark clothing"],
    answer: 1, explanation: "Hydration, shade and checking on vulnerable people reduce heat-related illness.",
  },
];
