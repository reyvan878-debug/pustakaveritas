import React, { useState } from 'react';
import { ArrowDown, BookOpenCheck, ShieldCheck } from 'lucide-react';
import type { ResearchReport } from '../types/research';

interface ResearchHeroStageProps {
  report: ResearchReport;
  onStartFresh: () => void;
  onLoadPreset: () => void;
  isSearching: boolean;
}

export const ResearchHeroStage: React.FC<ResearchHeroStageProps> = ({
  report,
  onStartFresh,
  onLoadPreset,
  isSearching,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const countA = report.journals.filter((j) => j.label === 'A').length;
  const crossrefCount = report.journals.filter((j) => j.crossrefVerified).length;
  const topScore =
    report.journals.length > 0
      ? Math.max(...report.journals.map((j) => j.score)).toFixed(1)
      : '0.0';

  return (
    <section className="bg-slate-950 text-slate-50 border-b border-slate-800 hero-grid-bg no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 md:pt-14 md:pb-10">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-blue-400 mb-3">
                Observatorium Literatur Akademik · OpenAlex · Crossref · Google Search
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.12] text-balance">
                Riset Skripsi Berbasis Bukti Nyata, Tanpa Halusinasi Sitasi.
              </h1>
              <p className="mt-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-xl">
                Telusuri literatur ilmiah yang dapat diverifikasi langsung melalui tautan DOI,
                audit silang lintas basis data dengan label A/B/C, ukur prioritas kecocokan,
                hingga susun draf kajian pustaka yang jujur terhadap sumber.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowDown className="w-4 h-4" />
                Mulai Riset Topik Anda
              </button>
              <button
                type="button"
                disabled={isSearching}
                onClick={onLoadPreset}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
              >
                <BookOpenCheck className="w-4 h-4 text-blue-400" />
                Muat Studi Kasus AI Kreatif
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-72 lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_research_atelier_1796481859828.jpg"
                  alt="Meja riset arsitektural dengan buku referensi dan sketsa analitis"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-slate-400">
                  <ShieldCheck className="w-8 h-8 text-blue-400 mb-2" />
                  <p className="text-xs font-medium">PustakaVeritas Editorial Workbench</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-[11px] font-mono text-blue-300 mb-1">
                  Laporan Aktif · {report.input.citationStyle}
                </p>
                <p className="text-sm font-medium text-white line-clamp-2 leading-snug">
                  {report.input.thesisTitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Live Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800 border border-slate-800 rounded-xl overflow-hidden">
          <div className="bg-slate-900/90 px-5 py-4">
            <p className="text-xs text-slate-400">Literatur Terindeks</p>
            <p className="mt-1 text-2xl font-display font-semibold text-white font-mono tabular-nums">
              {report.journals.length}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Rentang {report.input.yearRange}
            </p>
          </div>

          <div className="bg-slate-900/90 px-5 py-4">
            <p className="text-xs text-slate-400">Terverifikasi Kuat (A)</p>
            <p className="mt-1 text-2xl font-display font-semibold text-emerald-400 font-mono tabular-nums">
              {countA}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Cocok di 2+ sumber & abstrak
            </p>
          </div>

          <div className="bg-slate-900/90 px-5 py-4">
            <p className="text-xs text-slate-400">Crossref DOI Cocok</p>
            <p className="mt-1 text-2xl font-display font-semibold text-blue-400 font-mono tabular-nums">
              {crossrefCount}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Tautan resmi tervalidasi
            </p>
          </div>

          <div className="bg-slate-900/90 px-5 py-4">
            <p className="text-xs text-slate-400">Skor Kecocokan Tertinggi</p>
            <p className="mt-1 text-2xl font-display font-semibold text-white font-mono tabular-nums">
              {topScore}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Bobot multi-kriteria (0–100)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
