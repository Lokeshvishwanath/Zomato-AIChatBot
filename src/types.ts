export interface DishSuggestion {
  name: string;
  description: string;
  whyItFits: string;
  vegNonVeg: "VEG" | "NON-VEG" | string;
  priceRange: string;
  tasteProfile: string[];
  cookingTime: string;
}

export interface AltDish {
  name: string;
  description: string;
  type: "VEG" | "NON-VEG" | string;
}

export interface RestaurantSuggestion {
  name: string;
  rating: number;
  deliveryTime: string;
  popularFor: string;
  costForTwo: string;
}

export interface AIResponse {
  moodAnalysis: string;
  empathyMessage: string;
  signatureDish: DishSuggestion;
  alternatives: AltDish[];
  restaurants: RestaurantSuggestion[];
  isMock?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  suggestion?: AIResponse;
}

export interface StrategicTopic {
  title: string;
  summary: string;
  details: string[];
  rationale: string;
  iconName: string;
}

export interface KPIIndicator {
  name: string;
  measureType: string;
  targetMetric: string;
  benchmarks: string;
  trackingMethod: string;
  impactLevel: "High" | "Medium" | "Core";
  description: string;
}

export interface Milestone {
  weekRange: string;
  phase: string;
  deliverables: string[];
  staffingFocus: string;
}
