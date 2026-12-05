import React, { useState } from 'react';
import { AlertCircle, Download, Printer } from 'lucide-react';
import { CREATIVE_AI_PRESET_DRAFT, CREATIVE_AI_PRESET_REPORT } from './data/creativeAiPreset';
import { ResearchHeroStage } from './components/ResearchHeroStage';
import { ResearchInputPanel } from './components/ResearchInputPanel';
import { JournalTableSection } from './components/JournalTableSection';
import { CitationsAndGapsSection } from './components/CitationsAndGapsSection';
import { ThesisDraftStudio } from './components/ThesisDraftStudio';
import type {
  CitationStyle,
  ResearchInput,
  ResearchReport,
  ThesisDraftReport,
  VerifiedJournal,
} from './types/research';

export default function App() {
  const [report, setReport] = useState<ResearchReport>(CREATIVE_AI_PRESET_REPORT);
  const [input, setInput] = useState<ResearchInput>(CREATIVE_AI_PRESET_REPORT.input);
  const [draft, setDraft] = useState<ThesisDraftReport | null>(CREATIVE_AI_PRESET_DRAFT);
  const [activeCitationStyle, setActiveCitationStyle] = useState<CitationStyle>('APA 7');

  const [isSearching, setIsSearching] = useState(false);
  const [isFollowUpLoading, setIsFollowUpLoading] = useState(false);
  const [isDraftLoading, setIsDraftLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSearching(true);

    try {
      const response = await fetch('/api/research/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Gagal mencari literatur terverifikasi.');
      }

      const nextReport = data as ResearchReport;
      setReport(nextReport);
      setActiveCitationStyle(nextReport.input.citationStyle);
      setDraft(null);
      document.getElementById('tabel-jurnal')?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Terjadi kesalahan jaringan.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleLoadPreset = () => {
    setErrorMessage(null);
    setInput(CREATIVE_AI_PRESET_REPORT.input);
    setReport(CREATIVE_AI_PRESET_REPORT);
    setDraft(CREATIVE_AI_PRESET_DRAFT);
    setActiveCitationStyle('APA 7');
    document.getElementById('tabel-jurnal')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFollowUp = async (
    action: 'add_chapter_papers' | 'refine_keywords',
    payload: { chapter?: string; keywordDirection?: string }
  ) => {
    setErrorMessage(null);
    setIsFollowUpLoading(true);
    try {
      const response = await fetch('/api/research/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          ...payload,
          report,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Gagal mencari referensi tambahan.');
      }

      const addedJournals = (data.addedJournals ?? []) as VerifiedJournal[];
      const existingDois = new Set(report.journals.map((j) => j.doiOrUrl.toLowerCase()));
      const uniqueNew = addedJournals
        .filter((j) => !existingDois.has(j.doiOrUrl.toLowerCase()))
        .map((j, idx) => ({ ...j, id: `added-${Date.now()}-${idx}` }));

      setReport((prev) => ({
        ...prev,
        journals: [...prev.journals, ...uniqueNew].sort((a, b) => b.score - a.score),
        titleAnalysis: {
          ...prev.titleAnalysis,
          keywords: [
            ...prev.titleAnalysis.keywords,
            ...(data.addedKeywords ?? []),
          ].slice(0, 14),
        },
        groundingSources: [
          ...prev.groundingSources,
          ...(data.addedGroundingSources ?? []),
        ],
        honestyNotes: Array.from(
          new Set([...prev.honestyNotes, ...(data.honestyNotes ?? [])])
        ),
      }));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal memuat jurnal tambahan.');
    } finally {
      setIsFollowUpLoading(false);
    }
  };

  const handleGenerateDraft = async (customFocus: string) => {
    setErrorMessage(null);
    setIsDraftLoading(true);
    try {
      const response = await fetch('/api/research/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report,
          focusRequirements: customFocus,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Gagal menyusun draf kajian.');
      }
      setDraft(data as ThesisDraftReport);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal menyusun draf kajian.');
    } finally {
      setIsDraftLoading(false);
    }
  };

  const handleExportMarkdown = () => {
    const lines: string[] = [
      `# Laporan Literatur Skripsi — ${report.input.thesisTitle}`,
      `Bidang: ${report.input.field} · Bahasa: ${report.input.language} · Tahun: ${report.input.yearRange} · Gaya Sitasi: ${activeCitationStyle}`,
      '',
      '## Bagian 1 — Analisis Judul & Kata Kunci',
      `- Variabel Utama: ${report.titleAnalysis.mainVariables.join('; ')}`,
      `- Objek Penelitian: ${report.titleAnalysis.researchObject}`,
      `- Metode Relevan: ${report.titleAnalysis.methods.join('; ')}`,
      `- Konteks: ${report.titleAnalysis.contextOrLocation}`,
      '',
      '## Bagian 2 — Tabel Jurnal Terverifikasi',
      '| No | Label | Judul | Penulis | Tahun | Jurnal | DOI/URL | Peringkat | Skor |',
      '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
      ...report.journals.map(
        (j, i) =>
          `| ${i + 1} | ${j.label} | ${j.title} | ${j.authors} | ${j.year} | ${j.journalInfo} | ${j.doiOrUrl} | ${j.journalRank} | ${j.score.toFixed(1)} |`
      ),
      '',
      `## Bagian 4 — Daftar Pustaka (${activeCitationStyle}, Label A & B)`,
      ...report.journals
        .filter((j) => j.label === 'A' || j.label === 'B')
        .map((j) => {
          if (activeCitationStyle === 'IEEE') return `- ${j.citations.ieee}`;
          if (activeCitationStyle === 'Harvard') return `- ${j.citations.harvard}`;
          if (activeCitationStyle === 'Chicago') return `- ${j.citations.chicago}`;
          return `- ${j.citations.apa7}`;
        }),
      '',
      '## Bagian 5 — Celah Penelitian',
      ...report.researchGaps.map(
        (g, i) => `${i + 1}. **${g.title}**: ${g.description} (Kontribusi: ${g.howToFill})`
      ),
      '',
      '## Bagian 6 — Catatan Kejujuran',
      ...report.honestyNotes.map((n, i) => `${i + 1}. ${n}`),
    ];

    if (draft) {
      lines.push(
        '',
        '## Draf Kajian Terfokus',
        ...draft.sections.map((s) => `### ${s.title}\n${s.content}`)
      );
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pustakaveritas-riset-skripsi.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollToInput = () => {
    document.getElementById('input-riset')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top Bar Contract: 3 zones, single row, crisp dark/light bridge */}
      <header className="sticky top-0 z-30 bg-slate-950/95 backdrop-blur border-b border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            PustakaVeritas
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#input-riset"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Input Riset
            </a>
            <a
              href="#tabel-jurnal"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tabel Jurnal
            </a>
            <a
              href="#sitasi-dan-gap"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sitasi & Gap
            </a>
            <a
              href="#draf-kajian"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Draf Kajian
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={scrollToInput}
              className="px-4 py-2 text-xs font-semibold text-slate-950 bg-white hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Riset Baru
            </button>
          </div>
        </div>
      </header>

      <div id="top" />

      <ResearchHeroStage
        report={report}
        onStartFresh={scrollToInput}
        onLoadPreset={handleLoadPreset}
        isSearching={isSearching}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {errorMessage && (
          <div
            role="alert"
            className="flex items-start justify-between gap-4 p-4 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-900"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Pemberitahuan Sistem Riset</p>
                <p className="mt-0.5 text-rose-800">{errorMessage}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="text-xs font-medium text-rose-700 hover:underline shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        <ResearchInputPanel
          input={input}
          onChange={setInput}
          onSubmit={handleSearchSubmit}
          isLoading={isSearching}
        />

        {/* Workspace utility bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1 no-print">
          <div className="text-xs text-slate-600 min-w-0">
            <span className="font-semibold text-slate-900">Laporan Aktif: </span>
            <span className="truncate">{report.input.thesisTitle}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Ekspor Markdown
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak / PDF
            </button>
          </div>
        </div>

        <JournalTableSection
          report={report}
          activeCitationStyle={activeCitationStyle}
          isLoading={isSearching}
        />

        <CitationsAndGapsSection
          report={report}
          activeCitationStyle={activeCitationStyle}
          onChangeCitationStyle={setActiveCitationStyle}
          onFollowUpChapter={(chapter) =>
            handleFollowUp('add_chapter_papers', { chapter })
          }
          onFollowUpKeywords={(keywordDirection) =>
            handleFollowUp('refine_keywords', { keywordDirection })
          }
          isFollowUpLoading={isFollowUpLoading}
        />

        <ThesisDraftStudio
          draft={draft}
          onGenerateDraft={handleGenerateDraft}
          isDraftLoading={isDraftLoading}
          defaultFocus={report.input.focusPrompt}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 mt-12 no-print">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            PustakaVeritas · Asisten Riset Skripsi Berbasis OpenAlex, Crossref, & Google Search
          </span>
          <span>
            Seluruh sitasi wajib diperiksa kembali pada naskah lengkap sebelum pengajuan skripsi.
          </span>
        </div>
      </footer>
    </div>
  );
}
