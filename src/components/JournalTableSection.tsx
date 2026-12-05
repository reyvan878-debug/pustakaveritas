import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  LayoutList,
  Search,
  Table2,
} from 'lucide-react';
import type {
  CitationStyle,
  ResearchReport,
  VerificationLabel,
  VerifiedJournal,
} from '../types/research';

interface JournalTableSectionProps {
  report: ResearchReport;
  activeCitationStyle: CitationStyle;
  isLoading: boolean;
}

const LABEL_META: Record<
  VerificationLabel,
  { short: string; badgeText: string; colorClass: string; barClass: string }
> = {
  A: {
    short: 'A · Terverifikasi Kuat',
    badgeText: 'Label A',
    colorClass: 'text-emerald-700',
    barClass: 'bg-emerald-600',
  },
  B: {
    short: 'B · Terverifikasi',
    badgeText: 'Label B',
    colorClass: 'text-amber-700',
    barClass: 'bg-amber-500',
  },
  C: {
    short: 'C · Cek Manual',
    badgeText: 'Label C',
    colorClass: 'text-rose-700',
    barClass: 'bg-rose-500',
  },
};

export const JournalTableSection: React.FC<JournalTableSectionProps> = ({
  report,
  activeCitationStyle,
  isLoading,
}) => {
  const [viewMode, setViewMode] = useState<'split' | 'table'>('split');
  const [labelFilter, setLabelFilter] = useState<'ALL' | VerificationLabel>('ALL');
  const [chapterFilter, setChapterFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string | null>(
    report.journals[0]?.id ?? null
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    report.journals[0]?.id ?? null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [opticsImgFailed, setOpticsImgFailed] = useState(false);

  const filteredJournals = useMemo(() => {
    return report.journals.filter((j) => {
      if (labelFilter !== 'ALL' && j.label !== labelFilter) return false;
      if (
        chapterFilter !== 'ALL' &&
        !j.summary.recommendedChapters.some((ch) =>
          ch.toLowerCase().includes(chapterFilter.toLowerCase())
        )
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${j.title} ${j.authors} ${j.journalInfo} ${j.summary.mainFindings}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [report.journals, labelFilter, chapterFilter, searchQuery]);

  useEffect(() => {
    if (
      filteredJournals.length > 0 &&
      !filteredJournals.some((j) => j.id === selectedId)
    ) {
      setSelectedId(filteredJournals[0].id);
    }
  }, [filteredJournals, selectedId]);

  const activeJournal = useMemo(
    () =>
      filteredJournals.find((j) => j.id === selectedId) ??
      filteredJournals[0] ??
      null,
    [filteredJournals, selectedId]
  );

  const counts = useMemo(() => {
    return {
      A: report.journals.filter((j) => j.label === 'A').length,
      B: report.journals.filter((j) => j.label === 'B').length,
      C: report.journals.filter((j) => j.label === 'C').length,
    };
  }, [report.journals]);

  const chapterDistribution = useMemo(() => {
    const chapters = ['Latar Belakang', 'Tinjauan Pustaka', 'Metode', 'Pembahasan'];
    return chapters.map((ch) => ({
      name: ch,
      count: report.journals.filter((j) =>
        j.summary.recommendedChapters.some((r) =>
          r.toLowerCase().includes(ch.toLowerCase())
        )
      ).length,
    }));
  }, [report.journals]);

  const getCitationText = (journal: VerifiedJournal) => {
    switch (activeCitationStyle) {
      case 'IEEE':
        return journal.citations.ieee;
      case 'Harvard':
        return journal.citations.harvard;
      case 'Chicago':
        return journal.citations.chicago;
      case 'APA 7':
      default:
        return journal.citations.apa7;
    }
  };

  const handleCopyCitation = async (journal: VerifiedJournal) => {
    await navigator.clipboard.writeText(getCitationText(journal));
    setCopiedId(journal.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="space-y-8">
      {/* Bagian 1: Analisis Judul dan Matriks Kata Kunci */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold text-blue-700 mb-1">Bagian 1</p>
            <h2 className="text-xl font-semibold text-slate-900">
              Analisis Judul & Peta Kata Kunci Pencarian
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {report.titleAnalysis.keywords.length} kata kunci (ID & EN)
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-2">
              Variabel & Topik Utama
            </p>
            <ul className="space-y-1.5 text-sm text-slate-800">
              {report.titleAnalysis.mainVariables.map((v, idx) => (
                <li key={idx} className="leading-snug">
                  <span className="font-mono text-xs text-slate-400 mr-1.5">
                    0{idx + 1}.
                  </span>
                  {v}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-2">
              Objek Penelitian
            </p>
            <p className="text-sm text-slate-800 leading-relaxed">
              {report.titleAnalysis.researchObject}
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-2">
              Metode Relevan
            </p>
            <ul className="space-y-1.5 text-sm text-slate-800">
              {report.titleAnalysis.methods.map((m, idx) => (
                <li key={idx} className="leading-snug">
                  · {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-2">
              Konteks / Lokasi
            </p>
            <p className="text-sm text-slate-800 leading-relaxed">
              {report.titleAnalysis.contextOrLocation}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200">
          <p className="text-xs font-semibold text-slate-500 mb-3">
            Kata Kunci & Sinonim Lintas Basis Data
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            {report.titleAnalysis.keywords.map((kw, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-2 border-b border-slate-100 text-sm"
              >
                <span className="font-medium text-slate-900">
                  <span className="font-mono text-[11px] text-blue-700 mr-2">
                    [{kw.language}]
                  </span>
                  {kw.term}
                </span>
                <span className="text-xs text-slate-500">
                  {kw.synonyms.join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peta Visual Skor & Cakupan Bab */}
      {!isLoading && report.journals.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch no-print">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                <h3 className="text-base font-semibold text-slate-900">
                  Peringkat Skor Prioritas Literatur
                </h3>
                <span className="text-xs text-slate-500">
                  Klik batang untuk membuka rincian jurnal
                </span>
              </div>
              <div className="mt-4 space-y-2.5">
                {report.journals.slice(0, 8).map((j, idx) => {
                  const meta = LABEL_META[j.label] ?? LABEL_META.C;
                  const isCurrent = activeJournal?.id === j.id;
                  return (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(j.id);
                        setExpandedId(j.id);
                        setViewMode('split');
                      }}
                      className={`w-full text-left group rounded-lg px-2.5 py-1.5 transition-colors ${
                        isCurrent ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 text-xs mb-1">
                        <span className="truncate font-medium text-slate-800">
                          <span className="font-mono text-slate-400 mr-1.5 tabular-nums">
                            {idx + 1}.
                          </span>
                          {j.authors.split(',')[0]} ({j.year}) — {j.title}
                        </span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                          {j.score.toFixed(1)}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${meta.barClass}`}
                          style={{ width: `${Math.min(100, Math.max(10, j.score))}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
            <div className="relative h-36 bg-slate-900 overflow-hidden">
              {!opticsImgFailed ? (
                <img
                  src="/src/assets/images/archive_verification_optics_1796481859735.jpg"
                  alt="Lensa verifikasi optik di atas kertas arsip akademik"
                  referrerPolicy="no-referrer"
                  onError={() => setOpticsImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-slate-900" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4">
                <p className="text-xs font-semibold text-white">
                  Cakupan Bab Skripsi & Standar Verifikasi
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Bobot: Relevansi 40% · Verifikasi 25% · Kebaruan 15% · Reputasi 10% · Metode 10%
                </p>
              </div>
            </div>

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-center">
              {chapterDistribution.map((ch) => {
                const pct =
                  report.journals.length > 0
                    ? Math.round((ch.count / report.journals.length) * 100)
                    : 0;
                return (
                  <div key={ch.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700">Bab {ch.name}</span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {ch.count} jurnal ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-700 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Bagian 2 & 3: Eksplorasi & Tabel Jurnal */}
      <section
        id="tabel-jurnal"
        className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs"
      >
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold text-blue-700 mb-1">
              Bagian 2 & 3
            </p>
            <h2 className="text-xl font-semibold text-slate-900">
              Tabel Jurnal Terverifikasi & Ringkasan Temuan
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
              <span>Total: {report.journals.length} jurnal</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-medium">Label A: {counts.A}</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-700 font-medium">Label B: {counts.B}</span>
              <span aria-hidden="true">·</span>
              <span className="text-rose-700 font-medium">Label C: {counts.C}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Saring judul atau penulis..."
                aria-label="Saring jurnal"
                className="pl-8 pr-3 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['ALL', 'A', 'B', 'C'] as const).map((lbl) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setLabelFilter(lbl)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    labelFilter === lbl
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lbl === 'ALL' ? 'Semua' : `Label ${lbl}`}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter bab skripsi"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="px-2.5 py-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="ALL">Semua Bab</option>
              <option value="Latar Belakang">Bab Latar Belakang</option>
              <option value="Tinjauan Pustaka">Bab Tinjauan Pustaka</option>
              <option value="Metode">Bab Metode</option>
              <option value="Pembahasan">Bab Pembahasan</option>
            </select>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'split'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                Eksplorasi
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                Tabel
              </button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-6 space-y-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-14 bg-slate-100 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredJournals.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              Tidak ada jurnal yang cocok dengan penyaringan saat ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setLabelFilter('ALL');
                setChapterFilter('ALL');
                setSearchQuery('');
              }}
              className="mt-3 px-3.5 py-1.5 text-xs font-medium text-blue-700 hover:underline"
            >
              Atur ulang filter
            </button>
          </div>
        ) : viewMode === 'split' ? (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Master List */}
            <div className="lg:col-span-5 divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden max-h-[680px] overflow-y-auto">
              {filteredJournals.map((j, idx) => {
                const meta = LABEL_META[j.label] ?? LABEL_META.C;
                const isSelected = activeJournal?.id === j.id;
                return (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => setSelectedId(j.id)}
                    className={`w-full text-left p-4 transition-colors ${
                      isSelected ? 'bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className={`font-semibold ${meta.colorClass}`}>
                        {meta.short}
                      </span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        Skor {j.score.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                      <span className="font-mono text-xs text-slate-400 mr-1.5">
                        {idx + 1}.
                      </span>
                      {j.title}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 truncate">
                      {j.authors} · {j.year} · {j.journalRank}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detail Inspector */}
            {activeJournal && (
              <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2">
                      <span
                        className={`font-semibold ${
                          (LABEL_META[activeJournal.label] ?? LABEL_META.C).colorClass
                        }`}
                      >
                        {(LABEL_META[activeJournal.label] ?? LABEL_META.C).short}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{activeJournal.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeJournal.journalRank}</span>
                      {activeJournal.crossrefVerified && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-700 font-medium">Crossref DOI Valid</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                      {activeJournal.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700">{activeJournal.authors}</p>
                    <p className="mt-1 text-xs text-slate-500">{activeJournal.journalInfo}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(activeJournal)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedId === activeJournal.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Salin {activeCitationStyle}
                        </>
                      )}
                    </button>

                    {activeJournal.doiOrUrl &&
                      activeJournal.doiOrUrl !== 'tidak ditemukan' && (
                        <a
                          href={activeJournal.doiOrUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          Buka Sumber
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">
                      Masalah & Tujuan Penelitian
                    </p>
                    <p className="text-slate-800 leading-relaxed">
                      {activeJournal.summary.researchGoal}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">
                      Metode & Data
                    </p>
                    <p className="text-slate-800 leading-relaxed">
                      {activeJournal.summary.methodAndData}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">
                      Temuan Utama (Berdasarkan Abstrak)
                    </p>
                    <p className="text-slate-800 leading-relaxed">
                      {activeJournal.summary.mainFindings}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-0.5">
                      Rekomendasi Penempatan Bab
                    </p>
                    <p className="text-slate-800 font-medium">
                      {activeJournal.summary.recommendedChapters.join(' · ')}
                    </p>
                  </div>
                </div>

                {activeJournal.uncertaintyNote && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
                    <span className="font-semibold">Catatan Verifikasi Manual: </span>
                    {activeJournal.uncertaintyNote}
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-slate-900">
                      Rincian Skor Prioritas
                    </span>
                    <span className="font-mono font-semibold text-blue-700 tabular-nums">
                      Total {activeJournal.score.toFixed(1)} / 100
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                    {[
                      { label: 'Relevansi (40%)', val: activeJournal.scoreBreakdown.relevance },
                      { label: 'Verifikasi (25%)', val: activeJournal.scoreBreakdown.verification },
                      { label: 'Kebaruan (15%)', val: activeJournal.scoreBreakdown.recency },
                      { label: 'Reputasi (10%)', val: activeJournal.scoreBreakdown.reputation },
                      { label: 'Metode (10%)', val: activeJournal.scoreBreakdown.methodFit },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-white border border-slate-200 rounded-lg p-2.5"
                      >
                        <p className="text-[11px] text-slate-500 truncate">{metric.label}</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                          {metric.val}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    {activeJournal.scoreReason}
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 pr-3 w-10">No</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Verifikasi</th>
                  <th className="py-3 pr-4 min-w-[260px]">Judul & Penulis</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Tahun</th>
                  <th className="py-3 pr-4 min-w-[160px]">Jurnal (Vol/No/Hal)</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Peringkat</th>
                  <th className="py-3 pr-4 text-right whitespace-nowrap">Skor</th>
                  <th className="py-3 text-right whitespace-nowrap">Tautan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredJournals.map((journal, idx) => {
                  const meta = LABEL_META[journal.label] ?? LABEL_META.C;
                  const isExpanded = expandedId === journal.id;
                  return (
                    <React.Fragment key={journal.id}>
                      <tr
                        onClick={() =>
                          setExpandedId(isExpanded ? null : journal.id)
                        }
                        className="hover:bg-slate-50 transition-colors cursor-pointer align-top"
                      >
                        <td className="py-3.5 pr-3 font-mono text-xs text-slate-500 tabular-nums">
                          <div className="inline-flex items-center gap-1">
                            {isExpanded ? (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            )}
                            {idx + 1}
                          </div>
                        </td>
                        <td className="py-3.5 pr-4 whitespace-nowrap">
                          <div className={`text-xs font-semibold ${meta.colorClass}`}>
                            {meta.short}
                          </div>
                          {journal.crossrefVerified && (
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              Crossref DOI cocok
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 pr-4">
                          <div className="font-medium text-slate-900 leading-snug">
                            {journal.title}
                          </div>
                          <div className="text-xs text-slate-600 mt-1">
                            {journal.authors}
                          </div>
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                          {journal.year}
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-slate-700 leading-snug">
                          {journal.journalInfo}
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-slate-700 whitespace-nowrap">
                          {journal.journalRank}
                        </td>
                        <td className="py-3.5 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          {journal.score.toFixed(1)}
                        </td>
                        <td
                          className="py-3.5 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {journal.doiOrUrl &&
                          journal.doiOrUrl !== 'tidak ditemukan' ? (
                            <a
                              href={journal.doiOrUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline"
                            >
                              Verifikasi
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-xs text-slate-400">
                              tidak ditemukan
                            </span>
                          )}
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-slate-50">
                          <td colSpan={8} className="px-6 py-4 border-b border-slate-200">
                            <div className="space-y-2 text-xs text-slate-800">
                              <p>
                                <span className="font-semibold">Masalah & Tujuan: </span>
                                {journal.summary.researchGoal}
                              </p>
                              <p>
                                <span className="font-semibold">Metode & Data: </span>
                                {journal.summary.methodAndData}
                              </p>
                              <p>
                                <span className="font-semibold">Temuan Utama: </span>
                                {journal.summary.mainFindings}
                              </p>
                              <p>
                                <span className="font-semibold">Cocok untuk Bab: </span>
                                {journal.summary.recommendedChapters.join(' · ')}
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
