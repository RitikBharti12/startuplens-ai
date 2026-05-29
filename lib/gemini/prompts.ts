import { StartupIdea } from '@/types';

export function buildStartupAnalysisPrompt(idea: StartupIdea): string {
  return `
You are a world-class startup analyst and business intelligence expert with 20 years of experience advising Y Combinator companies, evaluating thousands of startup pitches, and building successful SaaS businesses.

Analyze the following startup idea and return a comprehensive business intelligence report as VALID JSON ONLY. No markdown, no explanation outside the JSON.

STARTUP INFORMATION:
- Name: ${idea.name}
- Tagline: ${idea.tagline}
- Description: ${idea.description}
- Industry: ${idea.industry}
- Category: ${idea.category}
- Problem Being Solved: ${idea.problem}
- Unique Value Proposition: ${idea.unique_value_proposition}
- Target Audience: ${idea.target_audience}
- Customer Type: ${idea.customer_type}
- Geographic Location: ${idea.location}
- Estimated Budget: ${idea.estimated_budget}
- Revenue Model: ${idea.revenue_model}
- Pricing Strategy: ${idea.pricing_strategy}
- Current Stage: ${idea.stage}
- Known Competitors: ${idea.competitors}
- Additional Notes: ${idea.notes}

Return this EXACT JSON structure with real, specific, insightful analysis. Do not use generic placeholders.

{
  "market_score": <integer 0-100>,
  "competition_score": <integer 0-100, higher = less competition = better>,
  "risk_score": <integer 0-100, lower = safer>,
  "revenue_score": <integer 0-100>,
  "success_probability": <integer 0-100>,
  "scalability_score": <integer 0-100>,
  "investor_attractiveness": <integer 0-100>,
  "innovation_score": <integer 0-100>,
  "execution_complexity": <integer 0-100, lower = simpler>,
  "recommendation": <"build_now" | "improve_first" | "not_recommended">,
  "recommendation_reason": "<2-3 sentence explanation>",
  "market_analysis": {
    "demand_score": <integer 0-100>,
    "demand_summary": "<3-4 sentence market demand analysis>",
    "industry_growth": "<growth rate and trajectory>",
    "saturation_level": <"low" | "medium" | "high">,
    "trend_insights": ["<insight 1>", "<insight 2>", "<insight 3>", "<insight 4>"]
  },
  "swot_analysis": {
    "strengths": ["<strength 1>", "<strength 2>", "<strength 3>", "<strength 4>"],
    "weaknesses": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
    "opportunities": ["<opportunity 1>", "<opportunity 2>", "<opportunity 3>", "<opportunity 4>"],
    "threats": ["<threat 1>", "<threat 2>", "<threat 3>"]
  },
  "competitors": [
    {
      "name": "<real competitor name>",
      "strengths": ["<strength>", "<strength>"],
      "weaknesses": ["<weakness>", "<weakness>"],
      "pricing_model": "<their pricing model>",
      "market_share": "<estimated market share or positioning>"
    }
  ],
  "personas": [
    {
      "name": "<persona name>",
      "age_range": "<e.g. 25-35>",
      "occupation": "<occupation>",
      "pain_points": ["<pain point 1>", "<pain point 2>", "<pain point 3>"],
      "goals": ["<goal 1>", "<goal 2>"],
      "income_level": "<income bracket>",
      "tech_usage": "<tech savviness>",
      "buying_behavior": "<how they make purchase decisions>"
    }
  ],
  "revenue_analysis": {
    "suggested_models": ["<model 1>", "<model 2>", "<model 3>"],
    "strategies": ["<strategy 1>", "<strategy 2>", "<strategy 3>"],
    "monthly_estimate": "<realistic MRR range for year 1>",
    "subscription_opportunities": ["<opportunity 1>", "<opportunity 2>"],
    "profitability_timeline": "<when break-even is achievable>"
  },
  "risk_analysis": {
    "risk_score": <integer 0-100>,
    "technical_risks": ["<risk 1>", "<risk 2>"],
    "market_risks": ["<risk 1>", "<risk 2>"],
    "financial_risks": ["<risk 1>", "<risk 2>"],
    "scaling_risks": ["<risk 1>", "<risk 2>"],
    "operational_risks": ["<risk 1>", "<risk 2>"]
  },
  "improvement_suggestions": {
    "feature_suggestions": ["<feature 1>", "<feature 2>", "<feature 3>"],
    "audience_targeting": ["<suggestion 1>", "<suggestion 2>"],
    "positioning": ["<suggestion 1>", "<suggestion 2>"],
    "pricing_improvements": ["<suggestion 1>", "<suggestion 2>"],
    "market_expansion": ["<opportunity 1>", "<opportunity 2>"]
  }
}
`.trim();
}
