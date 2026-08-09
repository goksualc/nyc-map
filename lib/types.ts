export type Borough = "Manhattan" | "Brooklyn" | "Queens";

export type Personality =
  | "Creative"
  | "Career-focused"
  | "Food obsessed"
  | "Social butterfly"
  | "Low-key"
  | "Outdoors-ish"
  | "Night owl"
  | "Coffee-shop laptop person";

export type Hub =
  | "midtown"
  | "downtown"
  | "soho"
  | "fidi"
  | "nyu"
  | "columbia"
  | "brooklyn"
  | "remote";

export interface DayInLifeMoment {
  time: string;
  activity: string;
}

export interface Neighborhood {
  slug: string;
  name: string;
  borough: Borough;
  coordinates: [number, number]; // [lng, lat]
  medianRent: number; // studio, monthly $
  roomRent: number; // room in shared apt, monthly $
  commuteToMidtown: number; // minutes
  nightlife: number; // 0-10
  quiet: number; // 0-10
  food: number; // 0-10
  cafes: number; // 0-10
  greenSpace: number; // 0-10
  transit: number; // 0-10
  dating: number; // 0-10
  walkability: number; // 0-10
  apartmentSpace: number; // 0-10
  creativeEnergy: number; // 0-10
  description: string;
  oneLiner: string;
  personality: Personality[];
  bestFor: string[];
  tradeoffs: string;
  tags: string[];
  stickers: string[];
  dayInLife: DayInLifeMoment[];
  whoLivesHere: string[];
  shareLines: string[];
}

export interface NeighborhoodMatch {
  neighborhood: Neighborhood;
  score: number;
  reasons: string[];
}

export type BudgetAnswer =
  | "under-1500"
  | "1500-2000"
  | "2000-2500"
  | "2500-3500"
  | "unlimited";

export type CommuteToleranceAnswer = "15" | "30" | "45" | "podcast";

export type SaturdayNightAnswer =
  | "wine-dinner"
  | "dive-bar"
  | "club"
  | "house-party"
  | "comedy-live-music"
  | "stay-home";

export type Priority =
  | "Restaurants"
  | "Nightlife"
  | "Cafés"
  | "Parks"
  | "Quiet streets"
  | "Dating"
  | "Community"
  | "Subway access"
  | "Apartment space"
  | "Walkability"
  | "Culture / art";

export type ApartmentTradeoffAnswer = "apartment" | "balanced" | "shoebox";

export interface QuizAnswers {
  budget: BudgetAnswer | null;
  hub: Hub | null;
  commuteTolerance: CommuteToleranceAnswer | null;
  saturdayNight: SaturdayNightAnswer | null;
  priorities: Priority[];
  vibeEnergy: number; // 0 (quiet residential) - 100 (chaotic main character)
  apartmentTradeoff: ApartmentTradeoffAnswer | null;
  personality: Personality[];
}

export const EMPTY_QUIZ_ANSWERS: QuizAnswers = {
  budget: null,
  hub: null,
  commuteTolerance: null,
  saturdayNight: null,
  priorities: [],
  vibeEnergy: 50,
  apartmentTradeoff: null,
  personality: [],
};
