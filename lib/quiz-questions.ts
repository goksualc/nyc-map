import type { Hub, Priority } from "./types";

export interface ChoiceOption {
  value: string;
  label: string;
  sub?: string;
}

export type QuestionType =
  | "single"
  | "hub-select"
  | "cards"
  | "multi"
  | "slider"
  | "single-card";

export interface QuizQuestion {
  id: number;
  key: string;
  type: QuestionType;
  title: string;
  microcopy?: string;
  options?: ChoiceOption[];
  maxSelect?: number;
}

export const HUB_OPTIONS: { value: Hub; label: string }[] = [
  { value: "midtown", label: "Midtown" },
  { value: "downtown", label: "Downtown Manhattan" },
  { value: "soho", label: "SoHo" },
  { value: "fidi", label: "FiDi" },
  { value: "nyu", label: "NYU" },
  { value: "columbia", label: "Columbia" },
  { value: "brooklyn", label: "Brooklyn" },
  { value: "remote", label: "Remote / anywhere" },
];

export const PRIORITY_OPTIONS: Priority[] = [
  "Restaurants",
  "Nightlife",
  "Cafés",
  "Parks",
  "Quiet streets",
  "Dating",
  "Community",
  "Subway access",
  "Apartment space",
  "Walkability",
  "Culture / art",
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    key: "budget",
    type: "single",
    title: "What can NYC realistically take from your bank account every month?",
    microcopy: "Rent budget, not your entire monthly spend.",
    options: [
      { value: "under-1500", label: "Under $1,500" },
      { value: "1500-2000", label: "$1,500–$2,000" },
      { value: "2000-2500", label: "$2,000–$2,500" },
      { value: "2500-3500", label: "$2,500–$3,500" },
      { value: "unlimited", label: "Money is temporary" },
    ],
  },
  {
    id: 2,
    key: "hub",
    type: "hub-select",
    title: "Where do you need to be?",
    microcopy: "Work, school, whatever runs your life on weekdays.",
  },
  {
    id: 3,
    key: "commuteTolerance",
    type: "single",
    title: "How much commute pain can you tolerate?",
    options: [
      { value: "15", label: "15 min", sub: "door to door, no exceptions" },
      { value: "30", label: "30 min", sub: "reasonable, I have a life" },
      { value: "45", label: "45 min", sub: "fine, within reason" },
      { value: "podcast", label: "I have a podcast", sub: "commute is podcast time now" },
    ],
  },
  {
    id: 4,
    key: "saturdayNight",
    type: "cards",
    title: "Choose your Saturday night.",
    options: [
      { value: "wine-dinner", label: "Wine + dinner" },
      { value: "dive-bar", label: "Dive bar" },
      { value: "club", label: "Club until 4am" },
      { value: "house-party", label: "House party" },
      { value: "comedy-live-music", label: "Comedy / live music" },
      { value: "stay-home", label: "Stay home and recover" },
    ],
  },
  {
    id: 5,
    key: "priorities",
    type: "multi",
    title: "What matters most?",
    microcopy: "Pick up to 4.",
    maxSelect: 4,
    options: PRIORITY_OPTIONS.map((p) => ({ value: p, label: p })),
  },
  {
    id: 6,
    key: "vibeEnergy",
    type: "slider",
    title: "Your ideal neighborhood energy?",
  },
  {
    id: 7,
    key: "apartmentTradeoff",
    type: "single-card",
    title: "How much apartment are you willing to sacrifice for location?",
    options: [
      { value: "apartment", label: "Big apartment > location" },
      { value: "balanced", label: "Balanced" },
      { value: "shoebox", label: "I will live in a shoebox if the neighborhood is good" },
    ],
  },
  {
    id: 8,
    key: "personality",
    type: "multi",
    title: "Pick your NYC personality.",
    microcopy: "Pick up to 2.",
    maxSelect: 2,
    options: [
      { value: "Creative", label: "Creative" },
      { value: "Career-focused", label: "Career-focused" },
      { value: "Food obsessed", label: "Food obsessed" },
      { value: "Social butterfly", label: "Social butterfly" },
      { value: "Low-key", label: "Low-key" },
      { value: "Outdoors-ish", label: "Outdoors-ish" },
      { value: "Night owl", label: "Night owl" },
      { value: "Coffee-shop laptop person", label: "Coffee-shop laptop person" },
    ],
  },
];

export const LOADING_LINES = [
  "Consulting the five boroughs…",
  "Calculating your tolerance for the L train…",
  "Checking how much you really care about having a dishwasher…",
  "Judging your $18 cocktail decisions…",
  "Asking the G train to please just show up…",
  "Cross-referencing your vibe with 25 zip codes…",
  "Weighing rent against sanity…",
  "Confirming you can, in fact, handle a fifth-floor walk-up…",
];
