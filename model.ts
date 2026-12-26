export interface Card {
  id: string;
  cn: string;
  en: string;
  type: string;
  rarity: string;
  cost: number;
  delta: number;
  base: string;
  plus: string;

}
export interface Relic {
  name: string;
  version: number;
}
export interface Substitution {
  id: string;
  quality: number;
  gap: string;
}
export interface DeckSlot {
  id: string;
  role: string;
  count: number;
  min: number;
  max: number;
  tier: "核心" | "优质" | "替代" | "过渡";
  upgraded: boolean;
  weight: number;
  alternatives: Substitution[];
}
export interface Archetype {
  name: string;
  plan: string;
  slots: DeckSlot[];
  condition: string;
  stages: string[];
  size: number;
  range: [number,number];
  relic: Relic;
  rank: string;
}
export interface PlayerDeck {
  hero: number;
  target: number;
  act: number;
  cards: Record<string, number[]>;
  rewards: string[];
}
export interface Recommendation {
  id: string;
  score: number;
  reason: string;
}
export interface UpgradeAdvice {
  id: string;
  score: number;
  rank: "S" | "A" | "B" | "C";
  tag: string;
  reason: string;
  urgent: boolean;
}
