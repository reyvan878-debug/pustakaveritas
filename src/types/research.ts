export type VerificationLabel = 'A' | 'B' | 'C';

export type CitationStyle = 'APA 7' | 'IEEE' | 'Harvard' | 'Chicago';

export type LanguageScope = 'Indonesia' | 'Inggris' | 'Keduanya';

export interface ResearchInput {
  thesisTitle: string;
  field: string;
  language: LanguageScope;
  yearRange: string;
  targetCount: number;
  citationStyle: CitationStyle;
  focusPrompt: string;
}

export interface KeywordItem {
  term: string;
  language: 'ID' | 'EN';
  synonyms: string[];
}

export interface TitleAnalysis {
  mainVariables: string[];
  researchObject: string;
  methods: string[];
  contextOrLocation: string;
  keywords: KeywordItem[];
}

export interface JournalSummary {
  researchGoal: string;
  methodAndData: string;
  mainFindings: string;
  recommendedChapters: string[];
}

export interface JournalCitations {
  apa7: string;
  ieee: string;
  harvard: string;
  chicago: string;
}

export interface VerifiedJournal {
  id: string;
  label: VerificationLabel;
  crossrefVerified: boolean;
  title: string;
  authors: string;
  year: string;
  journalInfo: string;
  doiOrUrl: string;
  journalRank: string;
  score: number;
  scoreBreakdown: {
    relevance: number;
    verification: number;
    recency: number;
    reputation: number;
    methodFit: number;
  };
  scoreReason: string;
  summary: JournalSummary;
  citations: JournalCitations;
  uncertaintyNote?: string;
}

export interface ResearchGap {
  title: string;
  description: string;
  howToFill: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ResearchReport {
  input: ResearchInput;
  generatedAt: string;
  titleAnalysis: TitleAnalysis;
  journals: VerifiedJournal[];
  researchGaps: ResearchGap[];
  honestyNotes: string[];
  groundingSources: GroundingSource[];
}

export interface DraftSection {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  citedRefs: string[];
}

export interface ThesisDraftReport {
  topic: string;
  generatedAt: string;
  sections: DraftSection[];
  disclaimer: string;
}
