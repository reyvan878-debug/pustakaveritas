import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, PlusCircle, SlidersHorizontal } from 'lucide-react';
import type { CitationStyle, ResearchReport } from '../types/research';

interface CitationsAndGapsSectionProps {
  report: ResearchReport;
  activeCitationStyle: CitationStyle;
  onChangeCitationStyle: (style: CitationStyle) => void;
  onFollowUpChapter: (chapter: string) => void;
  onFollowUpKeywords: (direction: string) => void;
  isFollowUpLoading: boolean;
}

const STYLES: CitationStyle[] = ['APA 7', 'IEEE', 'Harvard', 'Chicago'];
const CHAPTERS = ['Latar Belakang', 'Tinjauan Pustaka', 'Metode', 'Pembahasan'];

export const CitationsAndGapsSection: React.FC<CitationsAndGapsSectionProps> = ({
  report,
  activeCitationStyle,
  onChangeCitationStyle,
  onFollowUpChapter,
  onFollowUpKeywords,
  isFollowUpLoading,
}) => {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<string>('Tinjauan Pustaka');
  const [keywordDirection, setKeywordDirection] = useState<string>('');
  const [collabImgFailed, setCollabImgFailed] = useState(false);

  const eligibleJournals = useMemo(
    () => report.journals.filter((j) => j.label === 'A' || j.label === 'B'),
    [report.journals]
  );

  const formatCitation = (
    citations: { apa7: string; ieee: string; harvard: string; chicago: string },
    style: CitationStyle
  ) => {
    switch (style) {
      case 'IEEE':
        return citations.ieee;
      case 'Harvard':
        return citations.harvard;
      case 'Chicago':
        return citations.chicago;
      case 'APA 7':
      default:
        return citations.apa7;
    }
  };

  const sortedCitations = useMemo(() => {
    return eligibleJournals
      .map((j) => ({
        id: j.id,
        label: j.label,
        text: formatCitation(j.citations, activeCitationStyle),
      }))
      .sort((a, b) =>
        activeCitationStyle === 'IEEE' ? 0 : a.text.localeCompare(b.text)
      );
  }, [eligibleJournals, activeCitationStyle]);

  const handleCopyAll = async () => {
    const joined = sortedCitations
      .map((item, idx) =>
        activeCitationStyle === 'IEEE' ? `[${idx + 1}] ${item.text}` : item.text
      )
      .join('\n\n');
    await navigator.clipboard.writeText(joined);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  const handleCopyOne = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div id="sitasi-dan-gap" className="space-y-8">
      {/* Bagian 4: Daftar Pustaka Siap Salin */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold text-blue-700 mb-1">Bagian 4</p>
            <h2 className="text-xl font-semibold text-slate-900">
              Daftar Pustaka Siap Salin (Khusus Label A & B)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Menampilkan {sortedCitations.length} referensi terverifikasi. Referensi Label C
              disaring otomatis hingga diverifikasi manual.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => onChangeCitationStyle(style)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeCitationStyle === style
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopyAll}
              disabled={sortedCitations.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              {copiedAll ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Salin Semua ({activeCitationStyle})
                </>
              )}
            </button>
          </div>
        </div>

        {sortedCitations.length === 0 ? (
          <p className="py-8 text-sm text-slate-500 text-center">
            Belum ada jurnal berlabel A atau B pada hasil saat ini.
          </p>
        ) : (
          <ol className="mt-5 divide-y divide-slate-100">
            {sortedCitations.map((item, idx) => (
              <li
                key={item.id}
                className="py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70 px-2 rounded-lg transition-colors"
              >
                <p className="text-sm text-slate-800 leading-relaxed pl-6 -indent-6">
                  {activeCitationStyle === 'IEEE' && (
                    <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">
                      [{idx + 1}]
                    </span>
                  )}
                  {item.text}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyOne(item.id, item.text)}
                  title="Salin sitasi"
                  className="p-1.5 text-slate-400 hover:text-slate-900 rounded-md transition-colors shrink-0"
                >
                  {copiedId === item.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Bagian 5 & 6: Research Gap & Catatan Kejujuran */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs flex flex-col">
          <div className="pb-4 border-b border-slate-200">
            <p className="text-xs font-semibold text-blue-700 mb-1">Bagian 5</p>
            <h2 className="text-xl font-semibold text-slate-900">
              Peta Celah Penelitian (Research Gap)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Peluang kebaruan ilmiah yang dapat diisi oleh skripsi Anda.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5">
            {report.researchGaps.map((gap, idx) => (
              <div
                key={idx}
                className="p-5 bg-slate-50 border border-slate-200/80 rounded-xl"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">{gap.title}</h3>
                </div>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {gap.description}
                </p>
                <p className="mt-2.5 text-xs text-blue-900 bg-blue-50/80 border border-blue-100 rounded-lg px-3 py-2 leading-relaxed">
                  <span className="font-semibold">Kontribusi Skripsi Anda: </span>
                  {gap.howToFill}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-slate-200">
              <p className="text-xs font-semibold text-blue-700 mb-1">Bagian 6</p>
              <h2 className="text-xl font-semibold text-slate-900">
                Catatan Kejujuran & Sumber
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Transparansi keterbatasan data yang wajib diverifikasi manual.
              </p>
            </div>

            <ul className="mt-5 space-y-3 text-sm text-slate-700 leading-relaxed">
              {report.honestyNotes.map((note, idx) => (
                <li key={idx} className="pb-3 border-b border-slate-100 last:border-b-0">
                  <span className="font-mono text-xs text-slate-400 mr-2">
                    0{idx + 1}.
                  </span>
                  {note}
                </li>
              ))}
            </ul>
          </div>

          {report.groundingSources.length > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-500 mb-2.5">
                Tautan Sumber Penelusuran Langsung
              </p>
              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                {report.groundingSources.map((src, idx) => (
                  <a
                    key={idx}
                    href={src.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-xs text-blue-700 hover:underline py-1"
                  >
                    <span className="truncate">{src.title}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Langkah Lanjutan dengan Visual Editorial */}
      <section className="bg-slate-950 text-slate-50 border border-slate-800 rounded-xl overflow-hidden shadow-xs no-print">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-4 relative min-h-[220px] bg-slate-900">
            {!collabImgFailed ? (
              <img
                src="/src/assets/images/creative_ai_collaboration_1796481859674.jpg"
                alt="Ilustrasi kolaborasi manusia dan kecerdasan buatan pada studio gelap"
                referrerPolicy="no-referrer"
                onError={() => setCollabImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-slate-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6">
              <p className="text-xs font-medium text-blue-400">Ekspansi Literatur</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                Perluas Cakupan Referensi
              </h3>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                Tambahkan jurnal spesifik per bab skripsi atau arahkan ulang kata kunci
                pencarian secara langsung.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <p className="text-xs font-semibold text-slate-200">
                (a) Cari Jurnal Tambahan untuk Bab Tertentu
              </p>
              <p className="text-xs text-slate-400">
                Hasil baru akan digabung dan diurutkan otomatis ke tabel di atas.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <select
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(e.target.value)}
                  aria-label="Pilih bab untuk jurnal tambahan"
                  className="w-full px-3 py-2 text-xs text-slate-100 bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {CHAPTERS.map((ch) => (
                    <option key={ch} value={ch}>
                      Bab {ch}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={isFollowUpLoading}
                  onClick={() => onFollowUpChapter(selectedChapter)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  {isFollowUpLoading ? 'Mencari...' : 'Tambah Referensi Bab'}
                </button>
              </div>
            </div>

            <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
              <p className="text-xs font-semibold text-slate-200">
                (b) Perluas / Persempit Kata Kunci
              </p>
              <p className="text-xs text-slate-400">
                Arahkan pencarian ke metode, industri, atau sub-variabel lebih spesifik.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <input
                  type="text"
                  value={keywordDirection}
                  onChange={(e) => setKeywordDirection(e.target.value)}
                  placeholder="mis. fokus studi kasus agensi desain di Indonesia"
                  className="w-full px-3 py-2 text-xs text-slate-100 bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  disabled={isFollowUpLoading || keywordDirection.trim().length < 3}
                  onClick={() => onFollowUpKeywords(keywordDirection)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {isFollowUpLoading ? 'Memproses...' : 'Jalankan Kata Kunci Baru'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
