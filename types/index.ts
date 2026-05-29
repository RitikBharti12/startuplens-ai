export interface StartupIdea {
  id?: string;
  user_id?: string;
  name: string;
  tagline: string;
  description: string;
  industry: string;
  category: string;
  problem: string;
  unique_value_proposition: string;
  target_audience: string;
  customer_type: string;
  location: string;
  estimated_budget: string;
  revenue_model: string;
  pricing_strategy: string;
  stage: string;
  competitors: string;
  notes: string;
  created_at?: string;
}

export interface MarketAnalysis {
  demand_score: number;
  demand_summary: string;
  industry_growth: string;
  saturation_level: 'low' | 'medium' | 'high';
  trend_insights: string[];
}

export interface Competitor {
  name: string;
  strengths: string[];
  weaknesses: string[];
  pricing_model: string;
  market_share: string;
}

export interface CustomerPersona {
  name: string;
  age_range: string;
  occupation: string;
  pain_points: string[];
  goals: string[];
  income_level: string;
  tech_usage: string;
  buying_behavior: string;
}

export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface RevenueAnalysis {
  suggested_models: string[];
  strategies: string[];
  monthly_estimate: string;
  subscription_opportunities: string[];
  profitability_timeline: string;
}

export interface RiskAnalysis {
  risk_score: number;
  technical_risks: string[];
  market_risks: string[];
  financial_risks: string[];
  scaling_risks: string[];
  operational_risks: string[];
}

export interface ImprovementSuggestions {
  feature_suggestions: string[];
  audience_targeting: string[];
  positioning: string[];
  pricing_improvements: string[];
  market_expansion: string[];
}

export interface ValidationReport {
  id?: string;
  startup_id?: string;
  user_id?: string;
  market_score: number;
  competition_score: number;
  risk_score: number;
  revenue_score: number;
  success_probability: number;
  scalability_score: number;
  investor_attractiveness: number;
  innovation_score: number;
  execution_complexity: number;
  recommendation: 'build_now' | 'improve_first' | 'not_recommended';
  recommendation_reason: string;
  market_analysis: MarketAnalysis;
  swot_analysis: SwotAnalysis;
  competitors: Competitor[];
  personas: CustomerPersona[];
  revenue_analysis: RevenueAnalysis;
  risk_analysis: RiskAnalysis;
  improvement_suggestions: ImprovementSuggestions;
  startup?: StartupIdea;
  created_at?: string;
}

export interface Profile {
  id: string;
  name: string | null;
  email: string;
  avatar_url: string | null;
  plan: 'free' | 'pro' | 'startup';
  validations_used: number;
  created_at: string;
}

export interface FormStep {
  step: number;
  title: string;
  description: string;
}

export type RecommendationType = 'build_now' | 'improve_first' | 'not_recommended';
