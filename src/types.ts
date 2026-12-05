export type ClassificationType = 'SPAM' | 'LEGITIMATE';
export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface DetectionIndicator {
  type: 'suspicious' | 'warning' | 'info' | 'positive';
  label: string;
  description: string;
  weight?: number;
}

export interface DetectedKeyword {
  word: string;
  tfidfScore: number;
  category: 'spam' | 'legitimate' | 'neutral';
}

export interface EmailStats {
  characterCount: number;
  wordCount: number;
  linkCount: number;
  uppercaseRatio: number;
  suspiciousPhraseCount: number;
  hasUnknownSender: boolean;
}

export interface PredictionResult {
  id: string;
  prediction: ClassificationType;
  confidence: number; // e.g. 96.8
  riskLevel: RiskLevel;
  subject: string;
  body: string;
  senderEmail?: string;
  timestamp: string;
  stats: EmailStats;
  indicators: DetectionIndicator[];
  keywords: DetectedKeyword[];
  explanation: string;
  reasons: string[];
}

export interface PredictionHistoryItem {
  id: string;
  subject: string;
  senderEmail?: string;
  bodySnippet: string;
  prediction: ClassificationType;
  confidence: number;
  riskLevel: RiskLevel;
  timestamp: string;
  characterCount: number;
  wordCount: number;
  indicatorsCount: number;
}

export interface AnalyticsSummary {
  totalAnalyzed: number;
  spamDetected: number;
  legitimateEmails: number;
  spamRate: number; // Percentage
  avgConfidence: number; // Percentage
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  activityOverTime: { date: string; spam: number; legitimate: number }[];
  confidenceDistribution: { range: string; count: number }[];
  topSpamKeywords: { word: string; count: number }[];
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  totalTrainingSamples: number;
  vocabularySize: number;
  confusionMatrix: {
    truePositive: number;
    falsePositive: number;
    trueNegative: number;
    falseNegative: number;
  };
  topSpamFeatures: { feature: string; weight: number }[];
  topHamFeatures: { feature: string; weight: number }[];
}

export interface SampleEmail {
  id: string;
  title: string;
  category: 'Spam / Phishing' | 'Urgent Scam' | 'Legitimate Work' | 'Newsletter' | 'Transactional';
  subject: string;
  senderEmail: string;
  body: string;
  expectedResult: ClassificationType;
}
