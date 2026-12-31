/** Visual treatment per project card; content comes from ./projects. */
export const cardMeta: Record<string, { span: 3 | 4 | 5 | 6 | 7 | 12; glyph: string; gradient: string; featured?: boolean }> = {
  valueye: { span: 7, glyph: "ValuEye", gradient: "linear-gradient(135deg,#0b0b0f,#1c1c24,#2b2b38)", featured: true },
  verity: { span: 5, glyph: "Verity", gradient: "linear-gradient(135deg,#1a1f4d,#3b1f5e,#6d28d9)", featured: true },
  pulse: { span: 6, glyph: "Pulse", gradient: "linear-gradient(135deg,#1a1f4d,#1b4a6b,#0e5a52)", featured: true },
  harbor: { span: 6, glyph: "Harbor", gradient: "linear-gradient(135deg,#0b3a5e,#1273b8)", featured: true },
  "sales-platform": { span: 4, glyph: "Stores", gradient: "linear-gradient(135deg,#14452f,#1f7a4d)" },
  "tos-risk-analyzer": { span: 4, glyph: "ToS", gradient: "linear-gradient(135deg,#5e3a1f,#b47a3b)" },
  "job-outreach": { span: 4, glyph: "Outreach", gradient: "linear-gradient(135deg,#2a2f3f,#4b5570)" },
  "sign-language-recognition": { span: 6, glyph: "ASL", gradient: "linear-gradient(135deg,#5e1f2e,#b43b5e)" },
  "academic-management": { span: 6, glyph: "AMS", gradient: "linear-gradient(135deg,#1f3a5e,#2d5f8f)" },
};
