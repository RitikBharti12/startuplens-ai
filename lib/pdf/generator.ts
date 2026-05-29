import jsPDF from 'jspdf';
import { ValidationReport } from '@/types';
import { recommendationLabel } from '@/lib/utils/formatters';

function addPageBreakIfNeeded(doc: jsPDF, y: number) {
  if (y <= 270) return y;
  doc.addPage();
  return 20;
}

export function generateStartupReport(report: ValidationReport): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const addSection = (title: string) => {
    y = addPageBreakIfNeeded(doc, y + 10);
    doc.setFillColor(79, 142, 247);
    doc.rect(margin, y, contentWidth, 0.5, 'F');
    y += 7;
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 30, 50);
    doc.text(title, margin, y);
    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 90);
  };

  const addText = (text: string, indent = 0) => {
    y = addPageBreakIfNeeded(doc, y);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    doc.text(lines, margin + indent, y);
    y += lines.length * 5 + 2;
  };

  const addScore = (label: string, score: number) => {
    y = addPageBreakIfNeeded(doc, y);
    doc.setFontSize(10);
    doc.text(`${label}: ${score}/100`, margin + 4, y);
    doc.setFillColor(230, 230, 245);
    doc.rect(margin + 80, y - 3.5, 80, 5, 'F');
    doc.setFillColor(79, 142, 247);
    doc.rect(margin + 80, y - 3.5, (score / 100) * 80, 5, 'F');
    y += 8;
  };

  doc.setFillColor(10, 10, 15);
  doc.rect(0, 0, pageWidth, 80, 'F');
  doc.setTextColor(240, 240, 245);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('StartupLens AI', margin, 35);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(136, 136, 160);
  doc.text('Startup Validation Report', margin, 45);
  doc.setFontSize(18);
  doc.setTextColor(240, 240, 245);
  doc.text(report.startup?.name ?? 'Startup Analysis', margin, 62);
  y = 95;

  addSection('Validation Scores');
  addScore('Market Score', report.market_score);
  addScore('Competition Score', report.competition_score);
  addScore('Revenue Score', report.revenue_score);
  addScore('Risk Score', report.risk_score);
  addScore('Success Probability', report.success_probability);

  addSection('AI Recommendation');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(recommendationLabel(report.recommendation).toUpperCase(), margin, y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  addText(report.recommendation_reason);

  addSection('Market Analysis');
  addText(report.market_analysis.demand_summary);
  addText(`Industry Growth: ${report.market_analysis.industry_growth}`);
  addText(`Market Saturation: ${report.market_analysis.saturation_level}`);
  report.market_analysis.trend_insights.forEach((item) => addText(`- ${item}`, 4));

  addSection('SWOT Analysis');
  const swotSections = [
    ['Strengths', report.swot_analysis.strengths],
    ['Weaknesses', report.swot_analysis.weaknesses],
    ['Opportunities', report.swot_analysis.opportunities],
    ['Threats', report.swot_analysis.threats],
  ] as const;
  swotSections.forEach(([title, items]) => {
    doc.setFont('helvetica', 'bold');
    addText(title);
    doc.setFont('helvetica', 'normal');
    items.forEach((item) => addText(`- ${item}`, 4));
  });

  addSection('Competitor Analysis');
  report.competitors.forEach((competitor) => {
    doc.setFont('helvetica', 'bold');
    addText(competitor.name);
    doc.setFont('helvetica', 'normal');
    addText(`Pricing: ${competitor.pricing_model}`);
    addText(`Strengths: ${competitor.strengths.join(', ')}`);
    addText(`Weaknesses: ${competitor.weaknesses.join(', ')}`);
    y += 2;
  });

  addSection('Revenue Analysis');
  addText(`Monthly Revenue Estimate: ${report.revenue_analysis.monthly_estimate}`);
  addText(`Profitability Timeline: ${report.revenue_analysis.profitability_timeline}`);
  report.revenue_analysis.strategies.forEach((strategy) => addText(`- ${strategy}`, 4));

  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(136, 136, 160);
    doc.text(`StartupLens AI - Confidential Report - Page ${page} of ${totalPages}`, pageWidth / 2, 290, {
      align: 'center',
    });
  }

  return doc;
}
