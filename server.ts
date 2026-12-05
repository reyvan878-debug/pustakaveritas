import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type GenerateContentParameters,
  type GenerateContentResponse,
} from '@google/genai';
import type {
  CitationStyle,
  GroundingSource,
  KeywordItem,
  ResearchInput,
  ResearchReport,
  ThesisDraftReport,
} from './src/types/research.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY belum dikonfigurasi pada server. Silakan periksa panel Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return (
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('429') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('ECONNRESET') ||
    raw.includes('ETIMEDOUT')
  );
}

async function generateWithResilience(
  ai: GoogleGenAI,
  params: Omit<GenerateContentParameters, 'model'>,
  preferredModels: string[] = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite']
): Promise<GenerateContentResponse> {
  let lastError: unknown;
  for (const model of preferredModels) {
    const isLite = model === 'gemini-3.1-flash-lite';
    const baseConfig = params.config ? { ...params.config } : undefined;
    if (isLite && baseConfig && 'thinkingConfig' in baseConfig) {
      delete baseConfig.thinkingConfig;
    }

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await ai.models.generateContent({
          ...params,
          model,
          config: baseConfig,
        });
      } catch (err) {
        lastError = err;
        if (!isTransientError(err)) {
          throw err;
        }
        await sleep(700 * (attempt + 1));
      }
    }
  }
  throw lastError;
}

interface AcademicCandidate {
  title: string;
  authors: string;
  year: string;
  journal: string;
  volume?: string;
  issue?: string;
  page?: string;
  doi?: string;
  url: string;
  abstract: string;
  sources: Set<'OpenAlex' | 'Crossref' | 'GoogleSearch'>;
}

function parseYearBounds(yearRange: string): { minYear?: number; maxYear?: number } {
  const matches = yearRange.match(/\b(19|20)\d{2}\b/g);
  if (!matches || matches.length === 0) return {};
  const nums = matches.map(Number).sort((a, b) => a - b);
  return {
    minYear: nums[0],
    maxYear: nums[nums.length - 1],
  };
}

function reconstructOpenAlexAbstract(
  invertedIndex?: Record<string, number[]> | null
): string {
  if (!invertedIndex) return '';
  const words: string[] = [];
  for (const [word, positions] of Object.entries(invertedIndex)) {
    for (const pos of positions) {
      words[pos] = word;
    }
  }
  return words.filter(Boolean).join(' ').trim();
}

function stripXmlTags(input?: string): string {
  if (!input) return '';
  return input
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeDoi(doi?: string | null): string | undefined {
  if (!doi) return undefined;
  return doi
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
    .replace(/[.,;)\]]+$/, '')
    .trim()
    .toLowerCase();
}

async function searchOpenAlex(
  query: string,
  perPage: number,
  bounds: { minYear?: number; maxYear?: number }
): Promise<AcademicCandidate[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const filters: string[] = ['type:article'];
    if (bounds.minYear && bounds.maxYear) {
      filters.push(`publication_year:${bounds.minYear}-${bounds.maxYear}`);
    } else if (bounds.minYear) {
      filters.push(`from_publication_date:${bounds.minYear}-01-01`);
    }
    const url = `https://api.openalex.org/works?search=${encodeURIComponent(
      query
    )}&filter=${encodeURIComponent(
      filters.join(',')
    )}&per-page=${perPage}&select=id,doi,title,publication_year,primary_location,biblio,authorships,abstract_inverted_index`;

    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'PustakaVeritas/1.0 (mailto:research-assistant@example.org)',
      },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      results?: Array<{
        id?: string;
        doi?: string | null;
        title?: string;
        publication_year?: number;
        primary_location?: {
          landing_page_url?: string | null;
          source?: { display_name?: string | null } | null;
        } | null;
        biblio?: { volume?: string; issue?: string; first_page?: string; last_page?: string };
        authorships?: Array<{ author?: { display_name?: string } }>;
        abstract_inverted_index?: Record<string, number[]> | null;
      }>;
    };

    const candidates: AcademicCandidate[] = [];
    for (const item of data.results ?? []) {
      if (!item.title) continue;
      const doi = normalizeDoi(item.doi);
      const landingUrl =
        (doi ? `https://doi.org/${doi}` : undefined) ||
        item.primary_location?.landing_page_url ||
        item.id;
      if (!landingUrl) continue;

      const authors = (item.authorships ?? [])
        .map((a) => a.author?.display_name)
        .filter(Boolean)
        .join(', ');
      const page =
        item.biblio?.first_page && item.biblio?.last_page
          ? `${item.biblio.first_page}–${item.biblio.last_page}`
          : item.biblio?.first_page;

      candidates.push({
        title: item.title.trim(),
        authors: authors || 'tidak ditemukan',
        year: item.publication_year ? String(item.publication_year) : 'tidak ditemukan',
        journal: item.primary_location?.source?.display_name || 'tidak ditemukan',
        volume: item.biblio?.volume,
        issue: item.biblio?.issue,
        page,
        doi,
        url: landingUrl,
        abstract: reconstructOpenAlexAbstract(item.abstract_inverted_index),
        sources: new Set(['OpenAlex']),
      });
    }
    return candidates;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function searchCrossref(
  query: string,
  rows: number,
  bounds: { minYear?: number; maxYear?: number }
): Promise<AcademicCandidate[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const filters: string[] = ['type:journal-article'];
    if (bounds.minYear) filters.push(`from-pub-date:${bounds.minYear}-01-01`);
    if (bounds.maxYear) filters.push(`until-pub-date:${bounds.maxYear}-12-31`);

    const url = `https://api.crossref.org/works?query=${encodeURIComponent(
      query
    )}&filter=${encodeURIComponent(filters.join(','))}&rows=${rows}&select=DOI,title,author,container-title,published,published-print,published-online,volume,issue,page,URL,abstract`;

    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'PustakaVeritas/1.0 (mailto:research-assistant@example.org)',
      },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      message?: {
        items?: Array<{
          DOI?: string;
          title?: string[];
          author?: Array<{ given?: string; family?: string; name?: string }>;
          'container-title'?: string[];
          published?: { 'date-parts'?: number[][] };
          'published-print'?: { 'date-parts'?: number[][] };
          'published-online'?: { 'date-parts'?: number[][] };
          volume?: string;
          issue?: string;
          page?: string;
          URL?: string;
          abstract?: string;
        }>;
      };
    };

    const candidates: AcademicCandidate[] = [];
    for (const msg of data.message?.items ?? []) {
      const title = msg.title?.[0]?.trim();
      if (!title) continue;
      const doi = normalizeDoi(msg.DOI);
      const urlLink = (doi ? `https://doi.org/${doi}` : undefined) || msg.URL;
      if (!urlLink) continue;

      const yearParts =
        msg.published?.['date-parts']?.[0] ??
        msg['published-print']?.['date-parts']?.[0] ??
        msg['published-online']?.['date-parts']?.[0];

      const authors = (msg.author ?? [])
        .map((a) =>
          a.family && a.given
            ? `${a.family}, ${a.given.charAt(0)}.`
            : a.name || a.family || ''
        )
        .filter(Boolean)
        .join(', ');

      candidates.push({
        title,
        authors: authors || 'tidak ditemukan',
        year: yearParts?.[0] ? String(yearParts[0]) : 'tidak ditemukan',
        journal: msg['container-title']?.[0] || 'tidak ditemukan',
        volume: msg.volume,
        issue: msg.issue,
        page: msg.page,
        doi,
        url: urlLink,
        abstract: stripXmlTags(msg.abstract),
        sources: new Set(['Crossref']),
      });
    }
    return candidates;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function verifyDoiWithCrossref(doi: string): Promise<AcademicCandidate | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'PustakaVeritas/1.0 (mailto:research-assistant@example.org)',
      },
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as {
      message?: {
        DOI?: string;
        title?: string[];
        author?: Array<{ given?: string; family?: string; name?: string }>;
        'container-title'?: string[];
        published?: { 'date-parts'?: number[][] };
        'published-print'?: { 'date-parts'?: number[][] };
        'published-online'?: { 'date-parts'?: number[][] };
        volume?: string;
        issue?: string;
        page?: string;
        URL?: string;
        abstract?: string;
      };
    };
    const msg = payload.message;
    const title = msg?.title?.[0]?.trim();
    if (!msg || !title) return null;

    const yearParts =
      msg.published?.['date-parts']?.[0] ??
      msg['published-print']?.['date-parts']?.[0] ??
      msg['published-online']?.['date-parts']?.[0];
    const authors = (msg.author ?? [])
      .map((a) =>
        a.family && a.given
          ? `${a.family}, ${a.given.charAt(0)}.`
          : a.name || a.family || ''
      )
      .filter(Boolean)
      .join(', ');

    const cleanDoi = normalizeDoi(msg.DOI ?? doi);
    return {
      title,
      authors: authors || 'tidak ditemukan',
      year: yearParts?.[0] ? String(yearParts[0]) : 'tidak ditemukan',
      journal: msg['container-title']?.[0] || 'tidak ditemukan',
      volume: msg.volume,
      issue: msg.issue,
      page: msg.page,
      doi: cleanDoi,
      url: cleanDoi ? `https://doi.org/${cleanDoi}` : msg.URL || `https://doi.org/${doi}`,
      abstract: stripXmlTags(msg.abstract),
      sources: new Set(['Crossref']),
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function mergeCandidates(lists: AcademicCandidate[][]): AcademicCandidate[] {
  const byKey = new Map<string, AcademicCandidate>();

  for (const list of lists) {
    for (const item of list) {
      const key =
        item.doi ||
        item.title
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '')
          .slice(0, 64);
      if (!key) continue;

      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, { ...item, sources: new Set(item.sources) });
      } else {
        item.sources.forEach((s) => existing.sources.add(s));
        if (existing.authors === 'tidak ditemukan' && item.authors !== 'tidak ditemukan') {
          existing.authors = item.authors;
        }
        if (existing.journal === 'tidak ditemukan' && item.journal !== 'tidak ditemukan') {
          existing.journal = item.journal;
        }
        if (!existing.volume && item.volume) existing.volume = item.volume;
        if (!existing.issue && item.issue) existing.issue = item.issue;
        if (!existing.page && item.page) existing.page = item.page;
        if ((!existing.abstract || existing.abstract.length < 40) && item.abstract) {
          existing.abstract = item.abstract;
        }
      }
    }
  }

  return Array.from(byKey.values());
}

function extractDoisFromText(text: string): string[] {
  const regex = /10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g;
  const matches = text.match(regex) ?? [];
  const cleaned = matches
    .map((d) => normalizeDoi(d))
    .filter((d): d is string => Boolean(d));
  return Array.from(new Set(cleaned)).slice(0, 14);
}

function extractGroundingSources(response: GenerateContentResponse): GroundingSource[] {
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const seen = new Set<string>();
  const out: GroundingSource[] = [];
  for (const chunk of chunks) {
    const uri = chunk.web?.uri;
    const title = chunk.web?.title || uri;
    if (uri && !seen.has(uri)) {
      seen.add(uri);
      out.push({ uri, title: title ?? uri });
    }
  }
  return out;
}

function getApiErrorPayload(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message:
        'Akses Gemini API ditolak atau API key belum valid. Periksa pengaturan kunci API di panel Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'Kuota permintaan AI sementara sedang padat (429). Silakan tunggu beberapa detik lalu coba ulang.',
    };
  }
  if (raw.includes('503') || raw.includes('UNAVAILABLE')) {
    return {
      status: 503,
      message:
        'Layanan model AI sedang mengalami lonjakan permintaan sementara (503). Silakan coba ulang beberapa saat lagi.',
    };
  }
  return {
    status: 500,
    message: 'Terjadi gangguan sementara saat memproses riset literatur. Silakan coba lagi.',
  };
}

const keywordAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    mainVariables: { type: Type.ARRAY, items: { type: Type.STRING } },
    researchObject: { type: Type.STRING },
    methods: { type: Type.ARRAY, items: { type: Type.STRING } },
    contextOrLocation: { type: Type.STRING },
    keywords: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          language: { type: Type.STRING },
          synonyms: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['term', 'language', 'synonyms'],
      },
    },
    englishSearchQuery: { type: Type.STRING },
    indonesianSearchQuery: { type: Type.STRING },
  },
  required: [
    'mainVariables',
    'researchObject',
    'methods',
    'contextOrLocation',
    'keywords',
    'englishSearchQuery',
    'indonesianSearchQuery',
  ],
};

const researchSchema = {
  type: Type.OBJECT,
  properties: {
    titleAnalysis: {
      type: Type.OBJECT,
      properties: {
        mainVariables: { type: Type.ARRAY, items: { type: Type.STRING } },
        researchObject: { type: Type.STRING },
        methods: { type: Type.ARRAY, items: { type: Type.STRING } },
        contextOrLocation: { type: Type.STRING },
        keywords: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              term: { type: Type.STRING },
              language: { type: Type.STRING },
              synonyms: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['term', 'language', 'synonyms'],
          },
        },
      },
      required: ['mainVariables', 'researchObject', 'methods', 'contextOrLocation', 'keywords'],
    },
    journals: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          label: { type: Type.STRING },
          crossrefVerified: { type: Type.BOOLEAN },
          title: { type: Type.STRING },
          authors: { type: Type.STRING },
          year: { type: Type.STRING },
          journalInfo: { type: Type.STRING },
          doiOrUrl: { type: Type.STRING },
          journalRank: { type: Type.STRING },
          score: { type: Type.NUMBER },
          scoreBreakdown: {
            type: Type.OBJECT,
            properties: {
              relevance: { type: Type.NUMBER },
              verification: { type: Type.NUMBER },
              recency: { type: Type.NUMBER },
              reputation: { type: Type.NUMBER },
              methodFit: { type: Type.NUMBER },
            },
            required: ['relevance', 'verification', 'recency', 'reputation', 'methodFit'],
          },
          scoreReason: { type: Type.STRING },
          summary: {
            type: Type.OBJECT,
            properties: {
              researchGoal: { type: Type.STRING },
              methodAndData: { type: Type.STRING },
              mainFindings: { type: Type.STRING },
              recommendedChapters: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['researchGoal', 'methodAndData', 'mainFindings', 'recommendedChapters'],
          },
          citations: {
            type: Type.OBJECT,
            properties: {
              apa7: { type: Type.STRING },
              ieee: { type: Type.STRING },
              harvard: { type: Type.STRING },
              chicago: { type: Type.STRING },
            },
            required: ['apa7', 'ieee', 'harvard', 'chicago'],
          },
          uncertaintyNote: { type: Type.STRING },
        },
        required: [
          'id',
          'label',
          'crossrefVerified',
          'title',
          'authors',
          'year',
          'journalInfo',
          'doiOrUrl',
          'journalRank',
          'score',
          'scoreBreakdown',
          'scoreReason',
          'summary',
          'citations',
        ],
      },
    },
    researchGaps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          howToFill: { type: Type.STRING },
        },
        required: ['title', 'description', 'howToFill'],
      },
    },
    honestyNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['titleAnalysis', 'journals', 'researchGaps', 'honestyNotes'],
};

function fallbackTitleAnalysis(input: ResearchInput): {
  mainVariables: string[];
  researchObject: string;
  methods: string[];
  contextOrLocation: string;
  keywords: KeywordItem[];
  englishSearchQuery: string;
  indonesianSearchQuery: string;
} {
  const words = input.thesisTitle
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3);
  const query = words.slice(0, 6).join(' ');
  return {
    mainVariables: [input.thesisTitle],
    researchObject: input.field || 'Sesuai topik skripsi',
    methods: ['Studi literatur / survei / eksperimen'],
    contextOrLocation: 'Konteks nasional dan internasional',
    keywords: [
      { term: query, language: 'ID', synonyms: [input.field] },
      { term: `${query} journal`, language: 'EN', synonyms: ['systematic review', 'empirical study'] },
    ],
    englishSearchQuery: query,
    indonesianSearchQuery: query,
  };
}

function buildFallbackReport(
  input: ResearchInput,
  analysis: ReturnType<typeof fallbackTitleAnalysis>,
  candidates: AcademicCandidate[],
  groundingSources: GroundingSource[],
  note: string
): ResearchReport {
  const selected = candidates.slice(0, input.targetCount);
  const journals = selected.map((c, idx) => {
    const hasAbstract = Boolean(c.abstract && c.abstract.length > 40);
    const label: 'A' | 'B' | 'C' =
      c.sources.size >= 2 && hasAbstract ? 'A' : hasAbstract ? 'B' : 'C';
    const verScore = label === 'A' ? 100 : label === 'B' ? 75 : 40;
    const yearNum = Number(c.year) || 2022;
    const recency = Math.min(100, Math.max(50, 100 - (2026 - yearNum) * 10));
    const relevance = 80;
    const reputation = 55;
    const methodFit = 75;
    const score =
      Math.round(
        (0.4 * relevance +
          0.25 * verScore +
          0.15 * recency +
          0.1 * reputation +
          0.1 * methodFit) *
          10
      ) / 10;

    const volIssue = [
      c.volume ? `Vol. ${c.volume}` : '',
      c.issue ? `No. ${c.issue}` : '',
      c.page ? `hal. ${c.page}` : '',
    ]
      .filter(Boolean)
      .join(', ');

    const journalInfo = volIssue ? `${c.journal}, ${volIssue}` : c.journal;
    const apa = `${c.authors} (${c.year}). ${c.title}. ${journalInfo}. ${c.url}`;

    return {
      id: `item-${idx + 1}`,
      label,
      crossrefVerified: c.sources.has('Crossref'),
      title: c.title,
      authors: c.authors,
      year: c.year,
      journalInfo,
      doiOrUrl: c.url,
      journalRank: 'tidak ditemukan (cek manual di SJR/SINTA)',
      score,
      scoreBreakdown: {
        relevance,
        verification: verScore,
        recency,
        reputation,
        methodFit,
      },
      scoreReason: `Terverifikasi langsung melalui ${Array.from(c.sources).join(' & ')}.`,
      summary: {
        researchGoal: 'Lihat abstrak terindeks di bawah untuk tujuan spesifik penelitian.',
        methodAndData: 'Periksa naskah lengkap melalui tautan DOI untuk rincian metode.',
        mainFindings:
          c.abstract && c.abstract.length > 10
            ? c.abstract.slice(0, 380) + (c.abstract.length > 380 ? '...' : '')
            : 'Abstrak tidak tersedia di indeks terbuka; silakan buka tautan DOI.',
        recommendedChapters: ['Tinjauan Pustaka'],
      },
      citations: {
        apa7: apa,
        ieee: `${c.authors}, "${c.title}," ${journalInfo}, ${c.year}. [Online]. Available: ${c.url}`,
        harvard: `${c.authors} (${c.year}) "${c.title}", ${journalInfo}. Available at: ${c.url}`,
        chicago: `${c.authors}. ${c.year}. "${c.title}." ${journalInfo}. ${c.url}`,
      },
      uncertaintyNote:
        label === 'C'
          ? 'Abstrak atau metadata di indeks terbuka belum lengkap; wajib buka DOI asli.'
          : undefined,
    };
  });

  return {
    input,
    generatedAt: new Date().toISOString(),
    titleAnalysis: {
      mainVariables: analysis.mainVariables,
      researchObject: analysis.researchObject,
      methods: analysis.methods,
      contextOrLocation: analysis.contextOrLocation,
      keywords: analysis.keywords,
    },
    journals: journals.sort((a, b) => b.score - a.score),
    researchGaps: [
      {
        title: 'Sintesis Lanjutan Diperlukan',
        description:
          'Layanan peringkasan AI sedang mengalami keterbatasan kuota sementara sehingga analisis celah penelitian otomatis ditunda.',
        howToFill:
          'Gunakan daftar jurnal terverifikasi OpenAlex & Crossref di atas, lalu tekan tombol Cari Ulang atau Susun Draf saat kuota model pulih.',
      },
    ],
    honestyNotes: [
      note,
      'Peringkat kuartil Scopus/SINTA perlu dicek manual pada portal SJR atau SINTA karena metadata OpenAlex/Crossref tidak selalu memuat peringkat akreditasi.',
    ],
    groundingSources,
  };
}

async function runMultiDatabaseSearch(
  ai: GoogleGenAI,
  input: ResearchInput,
  extraInstruction?: string
): Promise<{
  analysis: ReturnType<typeof fallbackTitleAnalysis>;
  candidates: AcademicCandidate[];
  groundingSources: GroundingSource[];
  groundedNotes: string;
  googleSearchNote?: string;
}> {
  // Step 1: Extract structured bilingual keywords via Gemini (with fallback)
  let analysis = fallbackTitleAnalysis(input);
  try {
    const kwRes = await generateWithResilience(ai, {
      contents: `Pecah judul skripsi ini menjadi variabel utama, objek penelitian, metode relevan, konteks, serta 8-10 kata kunci akademik (ID & EN + sinonim), serta 1 query pencarian bahasa Inggris dan 1 query bahasa Indonesia untuk OpenAlex/Crossref.
Judul: ${input.thesisTitle}
Bidang: ${input.field}
Fokus: ${input.focusPrompt || '-'}
${extraInstruction ? `Instruksi tambahan: ${extraInstruction}` : ''}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: keywordAnalysisSchema,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });
    const parsed = JSON.parse((kwRes.text ?? '{}').trim());
    if (parsed.englishSearchQuery) {
      analysis = parsed;
    }
  } catch {
    // Keep clean tokenized fallback analysis if model is momentarily overloaded
  }

  const bounds = parseYearBounds(input.yearRange);
  const perSource = Math.min(12, Math.max(6, input.targetCount));

  // Step 2: Query OpenAlex + Crossref (free, reliable, exact DOIs/abstracts) AND Google Search Grounding in parallel
  const openAlexPromiseEn =
    input.language === 'Indonesia'
      ? Promise.resolve([])
      : searchOpenAlex(analysis.englishSearchQuery, perSource, bounds);
  const openAlexPromiseId =
    input.language === 'Inggris'
      ? Promise.resolve([])
      : searchOpenAlex(analysis.indonesianSearchQuery, perSource, bounds);
  const crossrefPromiseEn =
    input.language === 'Indonesia'
      ? Promise.resolve([])
      : searchCrossref(analysis.englishSearchQuery, perSource, bounds);
  const crossrefPromiseId =
    input.language === 'Inggris'
      ? Promise.resolve([])
      : searchCrossref(analysis.indonesianSearchQuery, perSource, bounds);

  let groundedNotes = '';
  let groundingSources: GroundingSource[] = [];
  let googleSearchCandidates: AcademicCandidate[] = [];
  let googleSearchNote: string | undefined;

  const googleSearchPromise = (async () => {
    try {
      const searchPrompt = `Cari artikel jurnal ilmiah nyata dan terverifikasi (Google Scholar, SINTA, Garuda, ScienceDirect, Springer, Taylor & Francis, MDPI, PNAS, IEEE) untuk:
Judul: ${input.thesisTitle}
Query ID: ${analysis.indonesianSearchQuery}
Query EN: ${analysis.englishSearchQuery}
Bahasa: ${input.language}
Tahun: ${input.yearRange}
${extraInstruction ? `Instruksi: ${extraInstruction}` : ''}
Sertakan judul lengkap, penulis, tahun, nama jurnal, vol/no/hal, DOI (https://doi.org/...), peringkat Scopus/SINTA jika diketahui, dan ringkasan abstrak.`;

      const gRes = await generateWithResilience(ai, {
        contents: searchPrompt,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
      groundedNotes = gRes.text ?? '';
      groundingSources = extractGroundingSources(gRes);

      const dois = extractDoisFromText(groundedNotes);
      const verifiedFromDois = await Promise.all(dois.map((d) => verifyDoiWithCrossref(d)));
      googleSearchCandidates = verifiedFromDois
        .filter((x): x is AcademicCandidate => x !== null)
        .map((c) => {
          c.sources.add('GoogleSearch');
          return c;
        });
    } catch {
      googleSearchNote =
        'Google Search Grounding sementara melewati batas permintaan atau sibuk; daftar referensi tetap diambil langsung dari database OpenAlex & Crossref.';
    }
  })();

  const [oaEn, oaId, crEn, crId] = await Promise.all([
    openAlexPromiseEn,
    openAlexPromiseId,
    crossrefPromiseEn,
    crossrefPromiseId,
    googleSearchPromise,
  ]);

  // Cross-verify OpenAlex DOIs that weren't in Crossref batch yet so Label A checks 2 sources!
  const rawMerged = mergeCandidates([googleSearchCandidates, oaEn, oaId, crEn, crId]);
  const singleSourceWithDoi = rawMerged
    .filter((c) => c.doi && c.sources.size === 1 && !c.sources.has('Crossref'))
    .slice(0, 10);

  if (singleSourceWithDoi.length > 0) {
    const crossChecked = await Promise.all(
      singleSourceWithDoi.map((c) => verifyDoiWithCrossref(c.doi!))
    );
    const verifiedList = crossChecked.filter((x): x is AcademicCandidate => x !== null);
    const finalMerged = mergeCandidates([rawMerged, verifiedList]);
    return {
      analysis,
      candidates: finalMerged,
      groundingSources: [
        ...groundingSources,
        ...finalMerged.slice(0, 10).map((c) => ({ title: c.title, uri: c.url })),
      ],
      groundedNotes,
      googleSearchNote,
    };
  }

  return {
    analysis,
    candidates: rawMerged,
    groundingSources: [
      ...groundingSources,
      ...rawMerged.slice(0, 10).map((c) => ({ title: c.title, uri: c.url })),
    ],
    groundedNotes,
    googleSearchNote,
  };
}

async function synthesizeReport(
  ai: GoogleGenAI,
  input: ResearchInput,
  analysis: ReturnType<typeof fallbackTitleAnalysis>,
  candidates: AcademicCandidate[],
  groundingSources: GroundingSource[],
  groundedNotes: string,
  googleSearchNote?: string
): Promise<ResearchReport> {
  if (candidates.length === 0 && !groundedNotes) {
    throw new Error(
      'Tidak ditemukan literatur yang dapat diverifikasi untuk kata kunci tersebut. Coba perluas rentang tahun atau sederhanakan kata kunci.'
    );
  }

  const compactCandidates = candidates.slice(0, Math.max(input.targetCount + 4, 14)).map((c) => ({
    title: c.title,
    authors: c.authors,
    year: c.year,
    journal: c.journal,
    volume: c.volume || 'tidak ditemukan',
    issue: c.issue || 'tidak ditemukan',
    page: c.page || 'tidak ditemukan',
    doi: c.doi || 'tidak ditemukan',
    url: c.url,
    abstract: c.abstract ? c.abstract.slice(0, 900) : 'tidak ditemukan',
    verifiedSources: Array.from(c.sources),
  }));

  try {
    const synthesisPrompt = `Susun laporan riset literatur terstruktur (JSON) HANYA berdasarkan data kandidat terverifikasi OpenAlex, Crossref, dan Google Search di bawah ini.

INPUT PENGGUNA:
- Judul/Topik: ${input.thesisTitle}
- Bidang: ${input.field}
- Bahasa: ${input.language}
- Rentang Tahun: ${input.yearRange}
- Target Jumlah Jurnal Terbaik: ${input.targetCount}
- Gaya Sitasi Utama: ${input.citationStyle}
- Fokus Khusus: ${input.focusPrompt || '-'}

ANALISIS KATA KUNCI AWAL:
${JSON.stringify(analysis)}

KANDIDAT JURNAL TERVERIFIKASI (DARI OPENALEX & CROSSREF):
${JSON.stringify(compactCandidates, null, 2)}

${groundedNotes ? `CATATAN TAMBAHAN GOOGLE SEARCH GROUNDING:\n${groundedNotes.slice(0, 4000)}` : ''}

ATURAN ANTI-HALUSINASI WAJIB:
1. DILARANG mengarang judul, penulis, tahun, volume, halaman, atau DOI baru di luar daftar kandidat/catatan di atas.
2. Pilih maksimal ${input.targetCount} jurnal paling relevan dari kandidat di atas. Jika kandidat relevan lebih sedikit, tampilkan apa adanya.
3. Jika volume/nomor/halaman/peringkat jurnal tidak ditemukan di data, tulis "tidak ditemukan", jangan ditebak.
4. Label verifikasi:
   - "A": verifiedSources berisi >= 2 sumber (mis. ["OpenAlex", "Crossref"] atau ["GoogleSearch", "Crossref"]) DAN memiliki abstrak.
   - "B": verifiedSources berisi 1 sumber resmi dengan DOI/URL valid DAN memiliki abstrak.
   - "C": abstrak "tidak ditemukan" atau data belum lengkap; isi uncertaintyNote secara jelas.
5. crossrefVerified = true jika "Crossref" ada di verifiedSources.
6. Hitung skor (0-100) dengan bobot: 40% relevance, 25% verification (A=100, B=75, C=40), 15% recency, 10% reputation (jika tidak diketahui tulis "tidak ditemukan" dan beri 50), 10% methodFit. Urutkan dari skor tertinggi ke terendah.
7. Pada summary setiap jurnal, rangkum HANYA isi yang benar-benar ada pada abstrak di atas; jika abstrak "tidak ditemukan", tulis bahwa ringkasan perlu dicek di naskah penuh.
8. Buat format sitasi APA 7, IEEE, Harvard, dan Chicago yang akurat untuk tiap jurnal.`;

    const structuredRes = await generateWithResilience(ai, {
      contents: synthesisPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: researchSchema,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const parsed = JSON.parse((structuredRes.text ?? '{}').trim()) as Omit<
      ResearchReport,
      'input' | 'generatedAt' | 'groundingSources'
    >;

    const extraHonesty = googleSearchNote
      ? [googleSearchNote, ...(parsed.honestyNotes ?? [])]
      : parsed.honestyNotes ?? [];

    return {
      input,
      generatedAt: new Date().toISOString(),
      titleAnalysis: parsed.titleAnalysis ?? analysis,
      journals: (parsed.journals ?? []).sort((a, b) => b.score - a.score),
      researchGaps: parsed.researchGaps ?? [],
      honestyNotes: extraHonesty,
      groundingSources,
    };
  } catch {
    return buildFallbackReport(
      input,
      analysis,
      candidates,
      groundingSources,
      googleSearchNote ||
        'Model sintesis AI sedang mengalami antrean padat sementara, sehingga tabel di atas menampilkan hasil langsung dari OpenAlex & Crossref tanpa penyaringan AI tambahan.'
    );
  }
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 12;
const rateLimitStore = new Map<string, number[]>();

function aiRateLimiter(req: Request, res: Response, next: () => void) {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitStore.get(clientIp) ?? []).filter((t) => t > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    res.status(429).json({
      error: `Batas permintaan per pengguna tercapai (maksimal ${RATE_LIMIT_MAX_REQUESTS} permintaan per 15 menit). Silakan coba lagi dalam ${Math.ceil(retryAfterSec / 60)} menit.`,
    });
    return;
  }

  recent.push(now);
  rateLimitStore.set(clientIp, recent);

  if (rateLimitStore.size > 1000) {
    for (const [ip, timestamps] of rateLimitStore.entries()) {
      if (timestamps.every((t) => t <= windowStart)) {
        rateLimitStore.delete(ip);
      }
    }
  }

  next();
}

const app = express();
export default app;

async function startServer() {
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'PustakaVeritas' });
  });

  app.use('/api/research', aiRateLimiter);

  app.post('/api/research/search', async (req: Request, res: Response) => {
    try {
      const body = req.body as Partial<ResearchInput>;
      if (!body.thesisTitle || body.thesisTitle.trim().length < 5) {
        res.status(400).json({ error: 'Judul atau topik skripsi wajib diisi (minimal 5 karakter).' });
        return;
      }

      const input: ResearchInput = {
        thesisTitle: body.thesisTitle.trim(),
        field: (body.field || 'Umum / Lintas Disiplin').trim(),
        language: body.language || 'Keduanya',
        yearRange: (body.yearRange || '2020-2026').trim(),
        targetCount: Math.min(Math.max(Number(body.targetCount) || 10, 3), 15),
        citationStyle: (body.citationStyle || 'APA 7') as CitationStyle,
        focusPrompt: (body.focusPrompt || '').trim(),
      };

      const ai = getGeminiClient();
      const { analysis, candidates, groundingSources, groundedNotes, googleSearchNote } =
        await runMultiDatabaseSearch(ai, input);

      const report = await synthesizeReport(
        ai,
        input,
        analysis,
        candidates,
        groundingSources,
        groundedNotes,
        googleSearchNote
      );
      res.json(report);
    } catch (err) {
      const { status, message } = getApiErrorPayload(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/research/followup', async (req: Request, res: Response) => {
    try {
      const { action, chapter, keywordDirection, report } = req.body as {
        action: 'add_chapter_papers' | 'refine_keywords';
        chapter?: string;
        keywordDirection?: string;
        report: ResearchReport;
      };

      if (!report || !report.input) {
        res.status(400).json({ error: 'Data laporan riset saat ini tidak ditemukan.' });
        return;
      }

      const ai = getGeminiClient();
      const existingTitles = report.journals
        .slice(0, 8)
        .map((j) => j.title)
        .join('; ');
      const extraInstruction =
        action === 'add_chapter_papers'
          ? `Cari 4-5 jurnal TAMBAHAN yang belum ada di daftar (${existingTitles}) dan sangat relevan untuk memperkuat Bab "${chapter || 'Tinjauan Pustaka'}".`
          : `Perluas/persempit pencarian dengan arah kata kunci baru: "${keywordDirection || 'studi empiris dan survei praktisi'}". Cari 4-5 jurnal baru yang belum ada di daftar (${existingTitles}).`;

      const followInput: ResearchInput = {
        ...report.input,
        targetCount: 5,
        focusPrompt:
          action === 'refine_keywords' && keywordDirection
            ? keywordDirection
            : `${report.input.focusPrompt} (Fokus Bab ${chapter || 'Tinjauan Pustaka'})`,
      };

      const { analysis, candidates, groundingSources, groundedNotes, googleSearchNote } =
        await runMultiDatabaseSearch(ai, followInput, extraInstruction);

      const added = await synthesizeReport(
        ai,
        followInput,
        analysis,
        candidates,
        groundingSources,
        groundedNotes,
        googleSearchNote
      );

      res.json({
        addedJournals: added.journals,
        addedKeywords: added.titleAnalysis?.keywords ?? [],
        addedGroundingSources: added.groundingSources ?? [],
        honestyNotes: added.honestyNotes ?? [],
      });
    } catch (err) {
      const { status, message } = getApiErrorPayload(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/research/draft', async (req: Request, res: Response) => {
    try {
      const { report, focusRequirements } = req.body as {
        report: ResearchReport;
        focusRequirements?: string;
      };

      if (!report || !report.journals || report.journals.length === 0) {
        res.status(400).json({
          error: 'Minimal harus ada 1 jurnal terverifikasi untuk menyusun draf.',
        });
        return;
      }

      const eligible = report.journals.filter((j) => j.label === 'A' || j.label === 'B');
      const referencePool = eligible.length > 0 ? eligible : report.journals;

      const ai = getGeminiClient();
      const draftSchema = {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                subtitle: { type: Type.STRING },
                content: { type: Type.STRING },
                citedRefs: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['id', 'title', 'subtitle', 'content', 'citedRefs'],
            },
          },
          disclaimer: { type: Type.STRING },
        },
        required: ['topic', 'sections', 'disclaimer'],
      };

      const prompt = `Susun draf analisis akademik komprehensif dalam Bahasa Indonesia baku untuk skripsi berikut, STRICTLY hanya mengutip dan merujuk jurnal terverifikasi yang disediakan di bawah ini.

TOPIK SKRIPSI: ${report.input.thesisTitle}
FOKUS ANALISIS YANG DIMINTA: ${focusRequirements || report.input.focusPrompt || 'Analisis menyeluruh berdasarkan temuan literatur terverifikasi'}

DAFTAR REFERENSI TERVERIFIKASI (HANYA BOLEH MENGUTIP DARI DAFTAR INI):
${JSON.stringify(
  referencePool.map((j) => ({
    authors: j.authors,
    year: j.year,
    title: j.title,
    journalInfo: j.journalInfo,
    doiOrUrl: j.doiOrUrl,
    label: j.label,
    summary: j.summary,
  })),
  null,
  2
)}

ATURAN ANTI-HALUSINASI PENULISAN DRAF:
1. DILARANG mengarang sitasi baru, angka statistik, persentase, atau temuan eksperimen yang tidak tertulis pada ringkasan jurnal di atas.
2. Jika fokus yang diminta mencakup aspek yang belum ada buktinya di daftar jurnal di atas, nyatakan secara jujur bahwa aspek tersebut perlu dilengkapi studi tambahan.
3. Buat 5–6 bagian terstruktur yang runtut dengan gaya sitasi in-text ${report.input.citationStyle}, dan cantumkan daftar sitasi yang dipakai di citedRefs.`;

      const draftRes = await generateWithResilience(ai, {
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: draftSchema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const parsed = JSON.parse((draftRes.text ?? '{}').trim()) as Omit<
        ThesisDraftReport,
        'generatedAt'
      >;

      res.json({
        ...parsed,
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      const { status, message } = getApiErrorPayload(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.VERCEL) return;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PustakaVeritas server listening on http://localhost:${PORT}`);
  });
}

startServer();
