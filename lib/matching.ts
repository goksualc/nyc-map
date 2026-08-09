import type {
  Hub,
  Neighborhood,
  NeighborhoodMatch,
  Priority,
  QuizAnswers,
} from "./types";
import { NEIGHBORHOODS } from "./neighborhoods";

// ─────────────────────────────────────────────────────────────
// Weights — tune here. Sums to 1.
// ─────────────────────────────────────────────────────────────
const WEIGHTS = {
  budget: 0.25,
  commute: 0.2,
  lifestyle: 0.25,
  vibe: 0.15,
  apartment: 0.05,
  social: 0.1,
};

// ─────────────────────────────────────────────────────────────
// Commute estimation — derived from real-ish coordinates so any
// hub can be scored without hand-authoring every neighborhood x
// hub combination. commuteToMidtown stays the authored baseline;
// every other hub is a distance-ratio adjustment of it.
// ─────────────────────────────────────────────────────────────
const HUB_COORDS: Record<Hub, [number, number] | null> = {
  midtown: [-73.9819, 40.7549],
  downtown: [-74.0089, 40.7128],
  soho: [-74.0021, 40.7233],
  fidi: [-74.0113, 40.7075],
  nyu: [-73.9962, 40.7295],
  columbia: [-73.9626, 40.8075],
  brooklyn: [-73.9857, 40.6913],
  remote: null,
};

const MIDTOWN_COORDS = HUB_COORDS.midtown as [number, number];

function haversineKm(a: [number, number], b: [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const [lng1, lat1] = a;
  const [lng2, lat2] = b;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

export function estimateCommuteMinutes(n: Neighborhood, hub: Hub): number {
  if (hub === "remote") return 0;
  if (hub === "midtown") return n.commuteToMidtown;

  const hubCoords = HUB_COORDS[hub] as [number, number];
  const distToHub = Math.max(haversineKm(n.coordinates, hubCoords), 0.3);
  const distToMidtown = Math.max(
    haversineKm(n.coordinates, MIDTOWN_COORDS),
    0.3
  );
  const ratio = distToHub / distToMidtown;
  const minutes = n.commuteToMidtown * ratio;
  return Math.round(Math.min(Math.max(minutes, 5), 75));
}

// ─────────────────────────────────────────────────────────────
// Sub-scores — each returns 0..1
// ─────────────────────────────────────────────────────────────

function scoreBudget(n: Neighborhood, budget: QuizAnswers["budget"]): number {
  if (!budget || budget === "unlimited") return 1;
  const caps: Record<string, number> = {
    "under-1500": 1500,
    "1500-2000": 2000,
    "2000-2500": 2500,
    "2500-3500": 3500,
  };
  const cap = caps[budget];
  if (n.medianRent <= cap) return 1;
  const overshoot = (n.medianRent - cap) / cap;
  return clamp01(1 - overshoot * 1.5);
}

function scoreCommute(
  n: Neighborhood,
  hub: QuizAnswers["hub"],
  tolerance: QuizAnswers["commuteTolerance"]
): number {
  if (!hub) return 0.7;
  if (hub === "remote") return 1;
  const toleranceMinutes: Record<string, number> = {
    "15": 15,
    "30": 30,
    "45": 45,
    podcast: 90,
  };
  const maxMinutes = tolerance ? toleranceMinutes[tolerance] : 30;
  const commute = estimateCommuteMinutes(n, hub);
  if (commute <= maxMinutes) return 1;
  const overshoot = (commute - maxMinutes) / maxMinutes;
  return clamp01(1 - overshoot * 1.2);
}

const PRIORITY_ATTR: Record<Priority, (n: Neighborhood) => number> = {
  Restaurants: (n) => n.food,
  Nightlife: (n) => n.nightlife,
  Cafés: (n) => n.cafes,
  Parks: (n) => n.greenSpace,
  "Quiet streets": (n) => n.quiet,
  Dating: (n) => n.dating,
  Community: (n) => (n.quiet + n.food + n.greenSpace) / 3,
  "Subway access": (n) => n.transit,
  "Apartment space": (n) => n.apartmentSpace,
  Walkability: (n) => n.walkability,
  "Culture / art": (n) => n.creativeEnergy,
};

function scoreLifestyle(n: Neighborhood, answers: QuizAnswers): number {
  const { priorities, personality } = answers;

  let priorityScore = 0.6;
  if (priorities.length > 0) {
    const sum = priorities.reduce(
      (acc, p) => acc + PRIORITY_ATTR[p](n) / 10,
      0
    );
    priorityScore = sum / priorities.length;
  }

  let personalityScore = 0.5;
  if (personality.length > 0) {
    const matches = personality.filter((p) =>
      n.personality.includes(p)
    ).length;
    personalityScore = 0.5 + 0.5 * (matches / personality.length);
  }

  return clamp01(priorityScore * 0.7 + personalityScore * 0.3);
}

function scoreVibe(n: Neighborhood, vibeEnergy: number): number {
  const neighborhoodEnergy =
    (n.nightlife * 0.5 + n.creativeEnergy * 0.3 + (10 - n.quiet) * 0.2) * 10;
  const diff = Math.abs(vibeEnergy - neighborhoodEnergy);
  return clamp01(1 - (diff / 100) * 1.3);
}

function scoreApartment(
  n: Neighborhood,
  tradeoff: QuizAnswers["apartmentTradeoff"]
): number {
  if (!tradeoff) return 0.7;
  if (tradeoff === "shoebox") return 1;
  if (tradeoff === "apartment") return n.apartmentSpace / 10;
  return clamp01(0.5 + n.apartmentSpace / 20);
}

const SATURDAY_NIGHTLIFE_TARGET: Record<
  NonNullable<QuizAnswers["saturdayNight"]>,
  number
> = {
  "wine-dinner": 6,
  "dive-bar": 7,
  club: 10,
  "house-party": 6,
  "comedy-live-music": 7,
  "stay-home": 2,
};

function scoreSocial(
  n: Neighborhood,
  saturdayNight: QuizAnswers["saturdayNight"]
): number {
  if (!saturdayNight) return 0.7;
  const target = SATURDAY_NIGHTLIFE_TARGET[saturdayNight];
  const diff = Math.abs(n.nightlife - target);
  return clamp01(1 - (diff / 10) * 1.1);
}

function clamp01(x: number): number {
  return Math.min(1, Math.max(0, x));
}

// ─────────────────────────────────────────────────────────────
// Reasons — human-readable "why you match" bullets
// ─────────────────────────────────────────────────────────────
function generateReasons(n: Neighborhood, answers: QuizAnswers): string[] {
  const reasons: string[] = [];
  const { priorities, saturdayNight, commuteTolerance, hub, vibeEnergy, apartmentTradeoff } =
    answers;

  const strongPriorities = priorities.filter(
    (p) => PRIORITY_ATTR[p](n) >= 7
  );
  if (strongPriorities.length > 0) {
    const list = strongPriorities.slice(0, 2).map((p) => p.toLowerCase());
    reasons.push(`You value ${list.join(" and ")}`);
  }

  if (saturdayNight && saturdayNight !== "club" && n.nightlife >= 5 && n.nightlife < 9) {
    reasons.push("You want social energy without full club chaos");
  } else if (saturdayNight === "club" && n.nightlife >= 8) {
    reasons.push("You want nightlife that doesn't stop at midnight");
  } else if (saturdayNight === "stay-home" && n.quiet >= 6) {
    reasons.push("You want to actually hear yourself think at home");
  }

  if (hub && hub !== "remote" && commuteTolerance) {
    const commute = estimateCommuteMinutes(n, hub);
    if (commute > 20 && (commuteTolerance === "45" || commuteTolerance === "podcast")) {
      reasons.push("You're okay with a slightly longer commute for the right block");
    } else if (commute <= 15) {
      reasons.push("Your commute stays short, not a whole lifestyle");
    }
  }

  if (priorities.includes("Walkability") && n.walkability >= 8) {
    reasons.push("Walkability actually matters to you");
  }

  if (apartmentTradeoff === "shoebox" && n.walkability >= 8) {
    reasons.push("You'd trade square footage for a great block, and this delivers");
  } else if (apartmentTradeoff === "apartment" && n.apartmentSpace >= 7) {
    reasons.push("You actually get real square footage here");
  }

  const neighborhoodEnergy =
    (n.nightlife * 0.5 + n.creativeEnergy * 0.3 + (10 - n.quiet) * 0.2) * 10;
  if (Math.abs(vibeEnergy - neighborhoodEnergy) < 20) {
    reasons.push(
      vibeEnergy > 60
        ? "The energy here matches your main-character pace"
        : "The quieter pace here matches what you're after"
    );
  }

  if (reasons.length === 0) {
    reasons.push("It's a well-rounded fit across the things you told us matter");
  }

  return Array.from(new Set(reasons)).slice(0, 4);
}

// ─────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────
export function computeMatch(
  n: Neighborhood,
  answers: QuizAnswers
): NeighborhoodMatch {
  const budget = scoreBudget(n, answers.budget);
  const commute = scoreCommute(n, answers.hub, answers.commuteTolerance);
  const lifestyle = scoreLifestyle(n, answers);
  const vibe = scoreVibe(n, answers.vibeEnergy);
  const apartment = scoreApartment(n, answers.apartmentTradeoff);
  const social = scoreSocial(n, answers.saturdayNight);

  const total =
    budget * WEIGHTS.budget +
    commute * WEIGHTS.commute +
    lifestyle * WEIGHTS.lifestyle +
    vibe * WEIGHTS.vibe +
    apartment * WEIGHTS.apartment +
    social * WEIGHTS.social;

  const score = Math.round(clamp01(total) * 100);

  return {
    neighborhood: n,
    score,
    reasons: generateReasons(n, answers),
  };
}

export function computeAllMatches(answers: QuizAnswers): NeighborhoodMatch[] {
  return NEIGHBORHOODS.map((n) => computeMatch(n, answers)).sort(
    (a, b) => b.score - a.score
  );
}
