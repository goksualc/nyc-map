import type { Metadata } from "next";
import QuizFlow from "@/components/quiz/QuizFlow";

export const metadata: Metadata = {
  title: "Find My Neighborhood — Where NYC",
};

export default function QuizPage() {
  return <QuizFlow />;
}
