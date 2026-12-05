import React, { useEffect, useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import type { ThesisDraftReport } from '../types/research';

interface ThesisDraftStudioProps {
  draft: ThesisDraftReport | null;
  onGenerateDraft: (customFocus: string) => void;
  isDraftLoading: boolean;
  defaultFocus: string;
}

export const ThesisDraftStudio: React.FC<ThesisDraftStudioProps> = ({
  draft,
  onGenerateDraft,
  isDraftLoading,
  defaultFocus,
}) => {
  const [customFocus, setCustomFocus] = useState(defaultFocus);
  const [copiedFull, setCopiedFull] = useState(false);
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(
    draft?.sections[0]?.id ?? null
  );

  useEffect(() => {
    setCustomFocus(defaultFocus);
  }, [defaultFocus]);

  useEffect(() => {
    if (draft?.sections.length) {
      setActiveSectionId(draft.sections[0].id);
    }
  }, [draft]);

  const handleCopyFullDraft = async () => {
    if (!draft) return;
    const text = [
      `# ${draft.topic}`,
      '',
      ...draft.sections.map(
        (s) =>
          `## ${s.title}\n${s.subtitle}\n\n${s.content}\n\nRujukan terkait: ${s.citedRefs.join(', ')}`
      ),
      '',
      `Catatan: ${draft.disclaimer}`,
    ].join('\n\n');
    await navigator.clipboard.writeText(text);
    setCopiedFull(true);
    setTimeout(() => setCopiedFull(false), 1800);
  };

  const handleCopySection = async (
    id: string,
    title: string,
    content: string,
    refs: string[]
  ) => {
    await navigator.clipboard.writeText(
      `${title}\n\n${content}\n\nRujukan: ${refs.join(', ')}`
    );
    setCopiedSectionId(id);
    setTimeout(() => setCopiedSectionId(null), 1500);
  };

  return (
    <section
      id="draf-kajian"
      className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-blue-700 mb-1">
            Studio Penulisan Akademik
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
            Draf Kajian & Analisis Terfokus
          </h2>
          <p className="mt-1 text-xs text-slate-500 max-w-2xl">
            Disusun hanya dari temuan abstrak jurnal Label A dan B pada tabel di atas, tanpa
            mengarang angka atau referensi tambahan.
          </p>
        </div>

        {draft && (
          <button
            type="button"
            onClick={handleCopyFullDraft}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {copiedFull ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Draf Tersalin
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Salin Draf Lengkap
              </>
            )}
          </button>
        )}
      </div>

      <div className="mt-5 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 no-print">
        <label
          htmlFor="draft-focus-input"
          className="block text-xs font-semibold text-slate-800"
        >
          Instruksi Fokus Penulisan Draf
        </label>
        <div className="flex flex-col lg:flex-row gap-3">
          <textarea
            id="draft-focus-input"
            rows={2}
            value={customFocus}
            onChange={(e) => setCustomFocus(e.target.value)}
            placeholder="Tentukan fokus analisis yang ingin disusun dari jurnal terverifikasi..."
            className="flex-1 px-3.5 py-2 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
          />
          <button
            type="button"
            disabled={isDraftLoading}
            onClick={() => onGenerateDraft(customFocus)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-stretch disabled:opacity-50"
          >
            <FileText className="w-4 h-4" />
            {isDraftLoading ? 'Menyusun Draf...' : 'Susun / Perbarui Draf dari Jurnal'}
          </button>
        </div>
      </div>

      {isDraftLoading ? (
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 bg-slate-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : !draft ? (
        <div className="py-12 text-center">
          <p className="text-sm text-slate-600">
            Klik tombol di atas untuk menyusun draf kajian pustaka terstruktur dari jurnal yang
            telah terverifikasi.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Outline Navigation */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 bg-slate-50 border border-slate-200 rounded-xl p-5 no-print">
            <p className="text-xs font-semibold text-slate-500 mb-3">
              Struktur Bagian Draf ({draft.sections.length})
            </p>
            <nav className="space-y-1.5">
              {draft.sections.map((section) => {
                const isActive = activeSectionId === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setActiveSectionId(section.id)}
                    className={`block px-3 py-2 rounded-lg text-xs transition-colors ${
                      isActive
                        ? 'bg-white text-blue-700 font-semibold shadow-xs border border-slate-200'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="line-clamp-2 leading-snug">{section.title}</span>
                    <span className="block mt-0.5 text-[11px] font-mono text-slate-400">
                      {section.citedRefs.length} rujukan
                    </span>
                  </a>
                );
              })}
            </nav>
            <div className="mt-5 pt-4 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
              {draft.disclaimer}
            </div>
          </aside>

          {/* Right Editorial Reading Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="pb-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                {draft.topic}
              </h3>
            </div>

            <div className="space-y-8">
              {draft.sections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 pb-7 border-b border-slate-100 last:border-b-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-base font-semibold text-slate-900">
                        {section.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 mb-3">
                        {section.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopySection(
                          section.id,
                          section.title,
                          section.content,
                          section.citedRefs
                        )
                      }
                      title="Salin bagian ini"
                      className="p-1.5 text-slate-400 hover:text-slate-900 rounded-md transition-colors shrink-0 no-print"
                    >
                      {copiedSectionId === section.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="text-[15px] leading-7 text-slate-800 whitespace-pre-line max-w-[70ch]">
                    {section.content}
                  </div>

                  {section.citedRefs.length > 0 && (
                    <p className="mt-3 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">
                        Rujukan terverifikasi:{' '}
                      </span>
                      {section.citedRefs.join(' · ')}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
