import React, { useMemo } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Printer,
  Sigma,
  Compass,
  ArrowRight,
  Lightbulb,
} from 'lucide-react';
import { CHAPTERS, getChapter } from '../data';
import type {
  BookmarkEntry,
  ChapterId,
  ContentBlock,
  ReaderFontSize,
  RichListItem,
  TableBlockData,
} from '../types/study';
import { RichText } from './RichText';
import { MathFormula } from './MathFormula';

interface StudyReaderProps {
  chapterId: ChapterId;
  isDark: boolean;
  fontSize: ReaderFontSize;
  bookmarks: BookmarkEntry[];
  visitedSections: string[];
  onSelectChapter: (id: ChapterId) => void;
  onToggleBookmark: (entry: Omit<BookmarkEntry, 'savedAt'>) => void;
  onToggleVisited: (sectionId: string) => void;
  onOpenPrint: () => void;
  onOpenFormulaHub: () => void;
  onOpenFrameworks: (id: ChapterId) => void;
}

export function DataTableView({ table }: { table: TableBlockData }) {
  return (
    <div className="my-5 overflow-hidden rounded-2xl bg-white dark:bg-[#161920] border border-black/[0.07] dark:border-white/[0.09]">
      <div className="border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1C2029] px-5 py-3.5">
        <h4 className="text-[0.95rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
          {table.title}
        </h4>
        {table.subtitle && (
          <p className="mt-0.5 text-xs text-[#6B675F] dark:text-[#9CA3AF]">{table.subtitle}</p>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[0.9rem] leading-relaxed">
          <thead>
            <tr className="border-b border-black/[0.08] dark:border-white/[0.09] bg-black/[0.015] dark:bg-white/[0.02]">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 text-xs font-bold tracking-[0.01em] text-[#3D3A35] dark:text-[#D1D5DB] whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-black/[0.05] dark:border-white/[0.06] last:border-b-0 align-top hover:bg-black/[0.012] dark:hover:bg-white/[0.02]"
              >
                {row.map((cell, cIdx) => {
                  const isObj = typeof cell !== 'string';
                  const text = isObj ? cell.text : cell;
                  const highlight = isObj ? cell.highlight : undefined;
                  return (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 tabular-nums ${
                        cIdx === 0
                          ? 'font-semibold text-[#171717] dark:text-[#F3F4F6]'
                          : 'text-[#3D3A35] dark:text-[#CBD5E1]'
                      } ${
                        highlight === 'positive'
                          ? 'text-[#1E5A3E] dark:text-[#86EFAC] font-semibold'
                          : highlight === 'negative'
                            ? 'text-[#8C2626] dark:text-[#FCA5A5] font-semibold'
                            : ''
                      }`}
                    >
                      <RichText text={text} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote && (
        <p className="border-t border-black/[0.05] dark:border-white/[0.07] px-5 py-2.5 text-xs text-[#6B675F] dark:text-[#9CA3AF]">
          {table.footnote}
        </p>
      )}
    </div>
  );
}

function RichList({ style, items }: { style: 'bullet' | 'numbered'; items: RichListItem[] }) {
  const Tag = style === 'numbered' ? 'ol' : 'ul';
  return (
    <Tag
      className={`space-y-2.5 pl-5 ${
        style === 'numbered' ? 'list-decimal' : 'list-disc'
      } marker:text-[#6B675F] dark:marker:text-[#8890A0] text-[#2F2D2A] dark:text-[#D5D9E0]`}
    >
      {items.map((item, idx) => (
        <li key={idx} className="pl-1 space-y-1.5">
          <div>
            {item.lead && (
              <strong className="font-semibold text-[#171717] dark:text-white mr-1.5">
                {item.lead}
              </strong>
            )}
            <RichText text={item.text} />
          </div>
          {item.example && (
            <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#111419] border border-black/[0.05] dark:border-white/[0.07] px-3.5 py-2.5 text-[0.92em] text-[#45433F] dark:text-[#CBD5E1]">
              <span className="font-semibold text-[#171717] dark:text-white mr-1">Example:</span>
              <RichText text={item.example} />
            </div>
          )}
          {item.subItems && item.subItems.length > 0 && (
            <div className="pt-1">
              <RichList style="bullet" items={item.subItems} />
            </div>
          )}
        </li>
      ))}
    </Tag>
  );
}

function renderBlock(block: ContentBlock, idx: number, chapterSoftBg: string) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={idx} className="text-[#2F2D2A] dark:text-[#D5D9E0]">
          {block.lead && (
            <strong className="font-semibold text-[#171717] dark:text-white mr-1.5">
              {block.lead}
            </strong>
          )}
          <RichText text={block.text} />
        </p>
      );

    case 'subheading':
      return (
        <h3
          key={idx}
          className="pt-3 text-[1.16rem] font-bold tracking-[-0.015em] text-[#171717] dark:text-[#F3F4F6]"
        >
          {block.text}
        </h3>
      );

    case 'definition':
      return (
        <div
          key={idx}
          className="rounded-2xl border border-black/[0.07] dark:border-white/[0.09] px-5 py-4 space-y-2.5"
          style={{ backgroundColor: chapterSoftBg }}
        >
          <p className="text-[#171717] dark:text-[#F9FAFB]">
            <strong className="font-bold">{block.term}</strong>{' '}
            <RichText text={block.text} />
          </p>
          {block.items && <RichList style="bullet" items={block.items} />}
        </div>
      );

    case 'list':
      return <RichList key={idx} style={block.style} items={block.items} />;

    case 'example':
      return (
        <div
          key={idx}
          className="rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] border border-black/[0.06] dark:border-white/[0.08] px-5 py-4 space-y-2.5"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#52504C] dark:text-[#B9BFC9]">
            <Lightbulb className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>{block.label ?? 'Example'}</span>
          </div>
          <p className="text-[0.95em] text-[#2F2D2A] dark:text-[#D5D9E0]">
            <RichText text={block.text} />
          </p>
          {block.items && <RichList style="bullet" items={block.items} />}
        </div>
      );

    case 'callout':
      return (
        <div
          key={idx}
          className="rounded-2xl bg-white dark:bg-[#161920] border border-black/[0.07] dark:border-white/[0.09] px-5 py-4 space-y-2.5"
        >
          {block.title && (
            <h4 className="text-[1.02rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
              {block.title}
            </h4>
          )}
          <p className="text-[0.96em] text-[#2F2D2A] dark:text-[#D5D9E0]">
            <RichText text={block.text} />
          </p>
          {block.items && <RichList style="bullet" items={block.items} />}
        </div>
      );

    case 'table':
      return <DataTableView key={idx} table={block.table} />;

    case 'formulaBlock':
      return (
        <div
          key={idx}
          className="rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] border border-black/[0.07] dark:border-white/[0.09] px-5 py-5 space-y-2 overflow-x-auto"
        >
          {(block.title || block.label) && (
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
              {block.title && (
                <span className="font-bold text-[#171717] dark:text-white">{block.title}</span>
              )}
              {block.label && (
                <span className="text-[#6B675F] dark:text-[#9CA3AF]">({block.label})</span>
              )}
            </div>
          )}
          <div className="py-1">
            <MathFormula expression={block.expression} size="lg" />
          </div>
          {block.note && (
            <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF]">{block.note}</p>
          )}
        </div>
      );

    case 'workedExample': {
      const ex = block.example;
      return (
        <div
          key={idx}
          id={ex.id}
          className="rounded-[24px] bg-white dark:bg-[#161920] border border-black/[0.08] dark:border-white/[0.1] p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#6B675F] dark:text-[#9CA3AF]">
              Worked Example
            </div>
            <h4 className="text-[1.08rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
              {ex.title}
            </h4>
          </div>
          <p className="text-[#2F2D2A] dark:text-[#D5D9E0]">
            <RichText text={ex.setup} />
          </p>
          {ex.inputs && (
            <ul className="list-disc pl-5 space-y-1 text-[0.95em] text-[#2F2D2A] dark:text-[#D5D9E0]">
              {ex.inputs.map((inp, i) => (
                <li key={i}>
                  <RichText text={inp} />
                </li>
              ))}
            </ul>
          )}
          {ex.steps && (
            <div className="space-y-4 pt-1">
              {ex.steps.map((step, sIdx) => (
                <div
                  key={sIdx}
                  className="rounded-xl bg-[#FAF8F5] dark:bg-[#111419] px-4 py-3.5 space-y-2 overflow-x-auto"
                >
                  <p className="text-sm font-semibold text-[#171717] dark:text-white">
                    {step.label}
                  </p>
                  {step.formula && <MathFormula expression={step.formula} size="md" />}
                  {step.explanation && (
                    <p className="text-xs text-[#52504C] dark:text-[#A1A7B3]">
                      <RichText text={step.explanation} />
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
          {ex.table && <DataTableView table={ex.table} />}
          {ex.decision && (
            <div
              className="rounded-2xl px-4 py-3.5 space-y-1.5 border border-black/[0.06] dark:border-white/[0.08]"
              style={{ backgroundColor: chapterSoftBg }}
            >
              <p className="text-sm font-bold text-[#171717] dark:text-white">
                Decision: {ex.decision.answer}
              </p>
              <p className="text-sm text-[#2F2D2A] dark:text-[#E5E7EB]">
                <RichText text={ex.decision.why} />
              </p>
            </div>
          )}
        </div>
      );
    }

    case 'divider':
      return <hr key={idx} className="my-2 border-black/[0.07] dark:border-white/[0.08]" />;
  }
}

export function StudyReader({
  chapterId,
  isDark,
  fontSize,
  bookmarks,
  visitedSections,
  onSelectChapter,
  onToggleBookmark,
  onToggleVisited,
  onOpenPrint,
  onOpenFormulaHub,
  onOpenFrameworks,
}: StudyReaderProps) {
  const chapter = getChapter(chapterId);
  const softBg = isDark ? chapter.theme.darkBg : chapter.theme.softBg;

  const bookmarkedSectionIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.kind === 'section').map((b) => b.targetId)),
    [bookmarks]
  );

  const fontSizeClass =
    fontSize === 'sm'
      ? 'reader-size-sm'
      : fontSize === 'lg'
        ? 'reader-size-lg'
        : 'reader-size-md';

  const completedInChapter = chapter.sections.filter((s) =>
    visitedSections.includes(s.id)
  ).length;

  return (
    <article className="fade-in-up space-y-8">
      {/* Chapter Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CHAPTERS.map((ch) => {
          const active = ch.id === chapterId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#171717] text-[#FAF8F5] dark:bg-[#F3F4F6] dark:text-[#101216]'
                  : 'bg-[#F2EDE6] text-[#45433F] hover:bg-[#E7E0D6] hover:text-[#171717] dark:bg-[#181B22] dark:text-[#B9BFC9] dark:hover:text-white'
              }`}
            >
              <span className="tabular-nums opacity-70">Ch {ch.number}</span>
              <span>{ch.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Chapter Hero Banner */}
      <header
        className="rounded-[28px] p-6 sm:p-9 space-y-5 border border-black/[0.05] dark:border-white/[0.08]"
        style={{ backgroundColor: isDark ? chapter.theme.darkBg : chapter.theme.cardBg }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]/75 dark:text-white/75">
            <span>Chapter {chapter.number}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.subtitle}</span>
            {!chapter.isStub && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {completedInChapter}/{chapter.sections.length} sections read
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenPrint}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/85 dark:bg-[#101216]/70 px-3.5 py-1.5 text-xs font-semibold text-[#171717] dark:text-white hover:bg-white cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Export PDF</span>
          </button>
        </div>

        <div className="space-y-2 max-w-3xl">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#171717] dark:text-[#FAF8F5]">
            {chapter.title}
          </h2>
          <p className="text-[0.98rem] leading-relaxed text-[#262422] dark:text-[#E5E7EB]">
            {chapter.summaryIntro}
          </p>
        </div>

        {/* Quick jump chips for sections */}
        {chapter.sections.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {chapter.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-full bg-white/75 dark:bg-black/25 px-3 py-1 text-xs font-semibold text-[#171717] dark:text-[#F3F4F6] hover:bg-white dark:hover:bg-black/40 transition-colors"
              >
                {sec.numberLabel ? `${sec.numberLabel}: ` : ''}
                {sec.title.split('(')[0].trim()}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Stub View for Ch 3 & Ch 4 */}
      {chapter.isStub ? (
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-8 sm:p-10 space-y-5">
          <h3 className="text-xl font-bold text-[#171717] dark:text-white">
            Full verbatim notes coming in Step 2
          </h3>
          <p className="max-w-2xl text-[0.98rem] leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
            {chapter.stubNote}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenFrameworks(chapter.id)}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#F3F4F6] dark:text-[#101216] cursor-pointer"
            >
              <Compass className="h-4 w-4" />
              <span>Open Chapter {chapter.number} Interactive Studio</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('ch1')}
              className="rounded-full bg-[#F2EDE6] px-5 py-2.5 text-sm font-semibold text-[#171717] dark:bg-[#1E222B] dark:text-[#F3F4F6] cursor-pointer"
            >
              Read Chapter 1
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Verbatim Sections */}
          <div className={`space-y-10 max-w-[78ch] ${fontSizeClass}`}>
            {chapter.sections.map((section) => {
              const isSaved = bookmarkedSectionIds.has(section.id);
              const isDone = visitedSections.includes(section.id);

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8 space-y-5 border-b border-black/[0.07] dark:border-white/[0.08] pb-10 last:border-b-0"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      {section.numberLabel && (
                        <div className="text-xs font-semibold text-[#6B675F] dark:text-[#9CA3AF]">
                          {section.numberLabel}
                        </div>
                      )}
                      <h2 className="text-[1.45rem] sm:text-[1.6rem] font-bold tracking-[-0.02em] leading-[1.2] text-[#171717] dark:text-[#F3F4F6]">
                        {section.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleVisited(section.id)}
                        aria-label={isDone ? 'Mark section unread' : 'Mark section read'}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-[#E6FAEF] text-[#1E5A3E] dark:bg-[#1D352B] dark:text-[#86EFAC]'
                            : 'bg-[#F2EDE6] text-[#52504C] hover:text-[#171717] dark:bg-[#1E222B] dark:text-[#A1A7B3] dark:hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{isDone ? 'Read' : 'Mark read'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onToggleBookmark({
                            id: `section:${section.id}`,
                            kind: 'section',
                            chapterId: chapter.id,
                            title: section.title,
                            subtitle: `Ch ${chapter.number} · ${chapter.tabLabel}`,
                            targetId: section.id,
                          })
                        }
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark section'}
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                            : 'bg-[#F2EDE6] text-[#52504C] hover:text-[#171717] dark:bg-[#1E222B] dark:text-[#A1A7B3] dark:hover:text-white'
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Bookmark className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {section.blocks.map((block, bIdx) =>
                      renderBlock(block, bIdx, isDark ? 'rgba(255,255,255,0.035)' : chapter.theme.softBg)
                    )}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Chapter Master Formula Sheet */}
          {chapter.formulas.length > 0 && (
            <section
              id={`${chapter.id}-formulas`}
              className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.07] dark:border-white/[0.09] overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#1C2029] px-6 py-4">
                <div>
                  <h2 className="text-[1.2rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
                    Master Formula Sheet ({chapter.formulas.length} Formulas)
                  </h2>
                  <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF]">
                    Clean typographic equations ready for exam review and PDF export
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenFormulaHub}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] dark:bg-[#F3F4F6] px-4 py-2 text-xs font-semibold text-white dark:text-[#101216] cursor-pointer"
                >
                  <Sigma className="h-3.5 w-3.5" />
                  <span>Open in Formula Hub</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/[0.08] dark:border-white/[0.09] text-xs font-bold text-[#3D3A35] dark:text-[#D1D5DB]">
                      <th className="px-5 py-3">Concept</th>
                      <th className="px-5 py-3">Formula</th>
                      <th className="px-5 py-3">Variable Key</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chapter.formulas.map((f) => (
                      <tr
                        key={f.id}
                        className="border-b border-black/[0.05] dark:border-white/[0.06] last:border-b-0 align-middle"
                      >
                        <td className="px-5 py-4 font-semibold text-[#171717] dark:text-[#F3F4F6] whitespace-nowrap">
                          {f.concept}
                        </td>
                        <td className="px-5 py-4 overflow-x-auto">
                          <MathFormula expression={f.expression} size="sm" />
                        </td>
                        <td className="px-5 py-4 text-[#52504C] dark:text-[#B0B6C2] text-[0.86rem]">
                          {f.variableKey}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Summary & Key Takeaways */}
          {chapter.takeaways.length > 0 && (
            <section
              className="rounded-[26px] border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-8 space-y-4 max-w-[78ch]"
              style={{ backgroundColor: softBg }}
            >
              <h2 className="text-[1.25rem] font-bold text-[#171717] dark:text-[#F9FAFB]">
                Summary &amp; Key Takeaways
              </h2>
              <ul className="list-disc pl-5 space-y-2.5 text-[#2F2D2A] dark:text-[#E5E7EB] leading-relaxed">
                {chapter.takeaways.map((t, i) => (
                  <li key={i}>
                    <RichText text={t} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </article>
  );
}
