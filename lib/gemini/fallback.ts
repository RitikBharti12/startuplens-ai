import { StartupIdea, ValidationReport } from '@/types';

export function getFallbackAnalysis(
  idea: StartupIdea,
): Omit<ValidationReport, 'id' | 'startup_id' | 'user_id' | 'created_at'> {
  return {
    market_score: 74,
    competition_score: 62,
    risk_score: 38,
    revenue_score: 71,
    success_probability: 68,
    scalability_score: 80,
    investor_attractiveness: 72,
    innovation_score: 77,
    execution_complexity: 55,
    recommendation: 'build_now',
    recommendation_reason: `${idea.name || 'This startup'} addresses a credible market gap with a clear value proposition. The timing is favorable, and the target audience shows practical willingness to pay. Proceed with a lean MVP that validates the highest-risk customer and pricing assumptions before scaling.`,
    market_analysis: {
      demand_score: 74,
      demand_summary: `The ${idea.industry || 'selected'} sector is seeing sustained growth as teams look for faster, more automated workflows. ${idea.name || 'This concept'} targets an underserved segment with clear pain points and measurable demand signals. Demand is strongest where the product can prove ROI within the first month of use.`,
      industry_growth: '18-24% CAGR through 2027',
      saturation_level: 'medium',
      trend_insights: [
        'AI-first products are capturing more user attention than traditional workflow software.',
        'SMB buyers remain underserved by complex enterprise platforms.',
        'Automation and no-code adoption directly support the category.',
        'Subscription fatigue means the pricing story must be outcome-based.',
      ],
    },
    swot_analysis: {
      strengths: [
        'Clear differentiated value proposition against existing manual workflows.',
        'AI-powered automation can reduce customer effort substantially.',
        'Low marginal cost per additional user supports competitive pricing.',
        'The product can communicate ROI in concrete time savings.',
      ],
      weaknesses: [
        'Brand awareness starts at zero, so early acquisition will require focus.',
        'AI dependency creates cost variability as usage grows.',
        'Feature parity with incumbents may take several release cycles.',
      ],
      opportunities: [
        'Accelerator and community partnerships can create concentrated demand.',
        'Integration marketplaces can provide efficient distribution.',
        'Educational content around validation can become a durable acquisition channel.',
        'International startup markets may have lower competition and CAC.',
      ],
      threats: [
        'Established AI platforms could add adjacent features quickly.',
        'Market education may delay early revenue conversion.',
        'Data privacy expectations may add compliance work for larger customers.',
      ],
    },
    competitors: [
      {
        name: 'Lean Canvas',
        strengths: ['Established brand', 'Large user base', 'Simple workflow'],
        weaknesses: ['Manual analysis', 'Limited live market intelligence', 'Less modern collaboration'],
        pricing_model: 'Freemium with paid plans near $19/month',
        market_share: 'Legacy leader with broad awareness among founders',
      },
      {
        name: 'IdeaCheck.io',
        strengths: ['Fast AI scoring', 'Clear validation output'],
        weaknesses: ['Limited report depth', 'Few export options', 'Shallow competitor context'],
        pricing_model: 'Flat subscription around $29/month',
        market_share: 'Niche AI validation product with early traction',
      },
      {
        name: 'Strategyzer',
        strengths: ['Strong frameworks', 'Enterprise credibility'],
        weaknesses: ['Expensive', 'Not AI-native', 'High learning curve'],
        pricing_model: 'Annual and enterprise plans',
        market_share: 'Strong with enterprise innovation teams',
      },
    ],
    personas: [
      {
        name: 'Startup Aarav',
        age_range: '22-28',
        occupation: 'Student founder',
        pain_points: ['No consultant budget', 'Market research feels complex', 'Needs investor-ready material quickly'],
        goals: ['Validate before demo day', 'Build confidence in the concept'],
        income_level: '$0-40k pre-revenue',
        tech_usage: 'High, frequent AI tool user',
        buying_behavior: 'Starts free and upgrades for polished exports and deeper reports.',
      },
      {
        name: 'Indie Hacker Riya',
        age_range: '28-38',
        occupation: 'Freelancer and solo founder',
        pain_points: ['Limited research time', 'Needs a fast go/no-go signal', 'Wants evidence for co-founders'],
        goals: ['Launch a profitable SaaS in 90 days', 'Avoid building an unwanted product'],
        income_level: '$50k-120k',
        tech_usage: 'Expert builder and automation user',
        buying_behavior: 'Pays when the tool clearly saves time and improves launch confidence.',
      },
    ],
    revenue_analysis: {
      suggested_models: ['Freemium plus validation credits', 'Monthly SaaS tiers', 'Team plans for accelerators'],
      strategies: [
        'Offer three free validations to drive qualified signups.',
        'Use a $29/month Pro plan for active indie founders.',
        'Sell cohort access to accelerators and startup studios.',
      ],
      monthly_estimate: '$2,000-8,000 MRR within 12 months with focused content marketing',
      subscription_opportunities: ['Annual plan with 20% discount', 'Team seats for incubator cohorts'],
      profitability_timeline: 'Break-even is plausible around 200 paying users with lean operations.',
    },
    risk_analysis: {
      risk_score: 38,
      technical_risks: ['AI API rate limits or cost spikes', 'Output quality consistency needs monitoring'],
      market_risks: ['Founders may not know validation tools exist', 'AI startup tools are becoming crowded'],
      financial_risks: ['Paid acquisition could exceed LTV early', 'Free tier usage must be managed carefully'],
      scaling_risks: ['AI costs scale with usage', 'Support demand rises when users need report interpretation'],
      operational_risks: ['Small-team execution bandwidth', 'Compliance work before enterprise sales'],
    },
    improvement_suggestions: {
      feature_suggestions: ['Add trend signal integrations', 'Include community sentiment analysis', 'Generate pitch deck summaries'],
      audience_targeting: ['Start with hackathon and accelerator communities', 'Build partnerships with founder education programs'],
      positioning: ['Frame the product as an AI research partner', 'Lead with time savings and launch confidence'],
      pricing_improvements: ['Use flexible validation credits', 'Offer a one-time report purchase to reduce friction'],
      market_expansion: ['Target Southeast Asian startup ecosystems', 'Sell institutional plans to university programs'],
    },
  };
}
