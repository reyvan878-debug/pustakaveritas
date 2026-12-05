import React, { useEffect, useState } from 'react';
import { Minus, Plus, RotateCcw, Search } from 'lucide-react';
import type { CitationStyle, LanguageScope, ResearchInput } from '../types/research';

interface ResearchInputPanelProps {
  input: ResearchInput;
  onChange: (next: ResearchInput) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const CITATION_STYLES: CitationStyle[] = ['APA 7', 'IEEE', 'Harvard', 'Chicago'];
const LANGUAGES: LanguageScope[] = ['Indonesia', 'Inggris', 'Keduanya'];

const QUICK_TEMPLATES: Array<{ label: string; preset: Partial<ResearchInput> }> = [
  {
    label: 'AI & Industri Kreatif',
    preset: {
      thesisTitle:
        'Pengaruh Kecerdasan Buatan Generatif terhadap Efisiensi Kerja, Kreativitas Kolaboratif, Otentisitas Karya, dan Etika Hak Cipta di Industri Kreatif',
      field: 'Desain Komunikasi Visual / Industri Kreatif',
      language: 'Keduanya',
      yearRange: '2023-2026',
      focusPrompt:
        'Otomatisasi tugas rutin, kolaborasi tim desainer, otentisitas karya, studi kasus alat AI (Midjourney vs Adobe Firefly), dan mitigasi hak cipta.',
    },
  },
  {
    label: 'UI/UX & Adopsi Fintech',
    preset: {
      thesisTitle:
        'Pengaruh Kepercayaan Digital, Kemudahan Antarmuka AI, dan Persepsi Risiko terhadap Keputusan Penggunaan Aplikasi Fintech di Indonesia',
      field: 'Sistem Informasi / Manajemen Digital',
      language: 'Keduanya',
      yearRange: '2021-2026',
      focusPrompt: 'Model TAM/UTAUT2, kepuasan pengguna, dan keamanan data finansial.',
    },
  },
  {
    label: 'AI Kesehatan & Diagnostik',
    preset: {
      thesisTitle:
        'Evaluasi Akurasi dan Penerimaan Klinis Sistem Pendukung Keputusan Berbasis Machine Learning untuk Deteksi Dini Penyakit Kronis',
      field: 'Teknik Informatika / Informatika Medis',
      language: 'Inggris',
      yearRange: '2022-2026',
      focusPrompt: 'Explainable AI (XAI), validasi klinis, dan etika privasi pasien.',
    },
  },
  {
    label: 'Pendidikan & Literasi AI',
    preset: {
      thesisTitle:
        'Dampak Penggunaan Asisten Penulisan Berbasis Kecerdasan Buatan terhadap Kemampuan Berpikir Kritis dan Integritas Akademik Mahasiswa',
      field: 'Teknologi Pendidikan',
      language: 'Keduanya',
      yearRange: '2023-2026',
      focusPrompt: 'Integritas akademik, plagiarisme, dan strategi evaluasi pembelajaran.',
    },
  },
];

const PIPELINE_STEPS = [
  '1. Memecah variabel judul & kata kunci dwibahasa',
  '2. Menelusuri indeks OpenAlex & Crossref DOI',
  '3. Menjalankan Google Search Grounding akademik',
  '4. Mengaudit label A/B/C & menghitung skor prioritas',
];

export const ResearchInputPanel: React.FC<ResearchInputPanelProps> = ({
  input,
  onChange,
  onSubmit,
  isLoading,
}) => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setActiveStage(0);
      return;
    }
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev < PIPELINE_STEPS.length - 1 ? prev + 1 : prev));
    }, 3200);
    return () => clearInterval(timer);
  }, [isLoading]);

  return (
    <section
      id="input-riset"
      className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-blue-700 mb-1">
            Konsol Parameter Skripsi
          </p>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-900">
            Konfigurasi Pencarian & Verifikasi Literatur
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-500 mr-1">Contoh topik:</span>
          {QUICK_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              disabled={isLoading}
              onClick={() =>
                onChange({
                  ...input,
                  ...tpl.preset,
                })
              }
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              {tpl.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8">
            <label
              htmlFor="thesis-title"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Judul atau Topik Skripsi
            </label>
            <input
              id="thesis-title"
              type="text"
              required
              value={input.thesisTitle}
              onChange={(e) => onChange({ ...input, thesisTitle: e.target.value })}
              placeholder="Tulis judul lengkap atau topik spesifik penelitian Anda..."
              className="w-full px-4 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
            />
          </div>

          <div className="lg:col-span-4">
            <label
              htmlFor="thesis-field"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Bidang / Jurusan
            </label>
            <input
              id="thesis-field"
              type="text"
              value={input.field}
              onChange={(e) => onChange({ ...input, field: e.target.value })}
              placeholder="mis. Desain Komunikasi Visual / Informatika"
              className="w-full px-4 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4">
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Bahasa Jurnal
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChange({ ...input, language: lang })}
                  className={`py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    input.language === lang
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="year-range"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Rentang Tahun
            </label>
            <input
              id="year-range"
              type="text"
              value={input.yearRange}
              onChange={(e) => onChange({ ...input, yearRange: e.target.value })}
              placeholder="2020-2026"
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>

          <div className="lg:col-span-2">
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Jurnal
            </span>
            <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5">
              <button
                type="button"
                aria-label="Kurangi jumlah jurnal"
                onClick={() =>
                  onChange({
                    ...input,
                    targetCount: Math.max(3, input.targetCount - 1),
                  })
                }
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                {input.targetCount}
              </span>
              <button
                type="button"
                aria-label="Tambah jumlah jurnal"
                onClick={() =>
                  onChange({
                    ...input,
                    targetCount: Math.min(15, input.targetCount + 1),
                  })
                }
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Gaya Sitasi
            </span>
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg">
              {CITATION_STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => onChange({ ...input, citationStyle: style })}
                  className={`py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    input.citationStyle === style
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="focus-prompt"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Fokus Analisis, Variabel Spesifik, atau Konteks Tambahan (Opsional)
          </label>
          <textarea
            id="focus-prompt"
            rows={2}
            value={input.focusPrompt}
            onChange={(e) => onChange({ ...input, focusPrompt: e.target.value })}
            placeholder="Misal: fokus otomatisasi tugas rutin, kreativitas kolaboratif tim, studi kasus alat desain, perbandingan sebelum-sesudah, survei kepuasan, atau etika hak cipta."
            className="w-full px-4 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
          />
        </div>

        {isLoading && (
          <div className="p-4 bg-slate-950 text-slate-100 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="font-semibold text-blue-400">
                Proses Pencarian & Verifikasi Berjalan
              </span>
              <span className="font-mono tabular-nums text-slate-400">
                Tahap {activeStage + 1}/{PIPELINE_STEPS.length}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {PIPELINE_STEPS.map((label, idx) => {
                const state =
                  idx < activeStage
                    ? 'text-emerald-400 border-emerald-800/70 bg-emerald-950/30'
                    : idx === activeStage
                      ? 'text-white border-blue-500 bg-blue-950/50'
                      : 'text-slate-500 border-slate-800 bg-slate-900/50';
                return (
                  <div
                    key={label}
                    className={`px-3 py-2 text-xs rounded-lg border transition-colors ${state}`}
                  >
                    {label}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Aturan anti-halusinasi aktif: setiap referensi harus bertautan DOI/URL nyata; data
            kosong ditulis eksplisit &ldquo;tidak ditemukan&rdquo;.
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={isLoading}
              onClick={() =>
                onChange({
                  thesisTitle: '',
                  field: '',
                  language: 'Keduanya',
                  yearRange: '2020-2026',
                  targetCount: 10,
                  citationStyle: 'APA 7',
                  focusPrompt: '',
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Kosongkan
            </button>

            <button
              type="submit"
              disabled={isLoading || input.thesisTitle.trim().length < 5}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              {isLoading ? 'Menelusuri & Memverifikasi...' : 'Cari & Verifikasi Literatur'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};
