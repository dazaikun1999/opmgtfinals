import React, { useState } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { ALL_EXAM_TABLES, ALL_FORMULAS, CHAPTERS, getChapter } from '../data';
import type { ChapterId, ContentBlock, TableBlockData } from '../types/study';

interface PrintExportModalProps {
  open: boolean;
  currentChapterId: ChapterId;
  onClose: () => void;
}

type ExportScope = 'current' | 'all' | 'tables' | 'formulas';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function mdToHtml(text: string): string {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderTableHtml(table: TableBlockData): string {
  const head = table.headers.map((h) => `<th>${esc(h)}</th>`).join('');
  const body = table.rows
    .map(
      (r) =>
        `<tr>${r
          .map((c) => `<td>${mdToHtml(typeof c === 'string' ? c : c.text)}</td>`)
          .join('')}</tr>`
    )
    .join('');
  return `<div class="table-wrap"><h4>${esc(table.title)}</h4><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderBlockHtml(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return `<p>${block.lead ? `<strong>${esc(block.lead)}</strong> ` : ''}${mdToHtml(block.text)}</p>`;
    case 'subheading':
      return `<h3>${esc(block.text)}</h3>`;
    case 'definition':
      return `<div class="def"><p><strong>${esc(block.term)}</strong> ${mdToHtml(block.text)}</p>${
        block.items
          ? `<ul>${block.items.map((i) => `<li>${i.lead ? `<strong>${esc(i.lead)}</strong> ` : ''}${mdToHtml(i.text)}</li>`).join('')}</ul>`
          : ''
      }</div>`;
    case 'list': {
      const tag = block.style === 'numbered' ? 'ol' : 'ul';
      const items = block.items
        .map(
          (i) =>
            `<li>${i.lead ? `<strong>${esc(i.lead)}</strong> ` : ''}${mdToHtml(i.text)}${
              i.example ? `<div class="inline-ex"><strong>Example:</strong> ${mdToHtml(i.example)}</div>` : ''
            }${
              i.subItems
                ? `<ul>${i.subItems.map((s) => `<li>${s.lead ? `<strong>${esc(s.lead)}</strong> ` : ''}${mdToHtml(s.text)}</li>`).join('')}</ul>`
                : ''
            }</li>`
        )
        .join('');
      return `<${tag}>${items}</${tag}>`;
    }
    case 'example':
      return `<div class="example"><p><strong>${esc(block.label ?? 'Example')}:</strong> ${mdToHtml(block.text)}</p>${
        block.items
          ? `<ul>${block.items.map((i) => `<li>${i.lead ? `<strong>${esc(i.lead)}</strong> ` : ''}${mdToHtml(i.text)}</li>`).join('')}</ul>`
          : ''
      }</div>`;
    case 'callout':
      return `<div class="callout">${block.title ? `<h4>${esc(block.title)}</h4>` : ''}<p>${mdToHtml(block.text)}</p>${
        block.items
          ? `<ul>${block.items.map((i) => `<li>${i.lead ? `<strong>${esc(i.lead)}</strong> ` : ''}${mdToHtml(i.text)}</li>`).join('')}</ul>`
          : ''
      }</div>`;
    case 'table':
      return renderTableHtml(block.table);
    case 'formulaBlock':
      return `<div class="formula-box">${block.title ? `<div class="f-title">${esc(block.title)}</div>` : ''}<div class="f-eq">${esc(block.plainText ?? '')}</div></div>`;
    case 'workedExample':
      return `<div class="worked"><h4>${esc(block.example.title)}</h4><p>${mdToHtml(block.example.setup)}</p>${
        block.example.inputs
          ? `<ul>${block.example.inputs.map((inp) => `<li>${mdToHtml(inp)}</li>`).join('')}</ul>`
          : ''
      }${
        block.example.table ? renderTableHtml(block.example.table) : ''
      }${
        block.example.decision
          ? `<div class="decision"><strong>Decision:</strong> ${esc(block.example.decision.answer)}<br/>${mdToHtml(block.example.decision.why)}</div>`
          : ''
      }</div>`;
    case 'divider':
      return '<hr/>';
  }
}

function buildPrintHtml(scope: ExportScope, currentChapterId: ChapterId): string {
  const titleMap: Record<ExportScope, string> = {
    current: `${getChapter(currentChapterId).title} — Study Guide`,
    all: 'Operations Management — Complete Study Guide',
    tables: 'Operations Management — Exam Tables Hub',
    formulas: 'Operations Management — Master Formula Cheat Sheet',
  };

  let body = '';

  if (scope === 'formulas') {
    body = `<h1>Master Formula Cheat Sheet</h1>
    <p class="subtitle">Operations Management · Clean Printable Reference</p>
    <table><thead><tr><th>Chapter</th><th>Concept</th><th>Formula</th><th>Variable Key</th></tr></thead><tbody>
    ${ALL_FORMULAS.map(
      (f) =>
        `<tr><td>${esc(f.chapterShortTitle)}</td><td><strong>${esc(f.concept)}</strong></td><td class="eq">${f.htmlFormula}</td><td>${esc(f.variableKey)}</td></tr>`
    ).join('')}
    </tbody></table>`;
  } else if (scope === 'tables') {
    body = `<h1>Exam Tables Reference</h1>
    <p class="subtitle">Operations Management · All Comparison Matrices &amp; Charts</p>
    ${ALL_EXAM_TABLES.map(
      (item) => `<p class="kicker">Chapter ${item.chapterNumber} · ${esc(item.chapterLabel)}</p>${renderTableHtml(item.table)}`
    ).join('')}`;
  } else {
    const list = scope === 'current' ? [getChapter(currentChapterId)] : CHAPTERS;
    body = list
      .map(
        (ch) => `<section class="chapter">
        <h1>Chapter ${ch.number}: ${esc(ch.title)}</h1>
        <p class="subtitle">${esc(ch.subtitle)}</p>
        ${
          ch.isStub
            ? `<p>${esc(ch.stubNote ?? '')}</p>`
            : ch.sections
                .map(
                  (s) =>
                    `<div class="sec">${s.numberLabel ? `<div class="kicker">${esc(s.numberLabel)}</div>` : ''}<h2>${esc(s.title)}</h2>${s.blocks.map(renderBlockHtml).join('')}</div>`
                )
                .join('') +
              (ch.formulas.length
                ? `<h2>Master Formula Sheet</h2><table><thead><tr><th>Concept</th><th>Formula</th><th>Variable Key</th></tr></thead><tbody>${ch.formulas
                    .map(
                      (f) =>
                        `<tr><td><strong>${esc(f.concept)}</strong></td><td class="eq">${f.htmlFormula}</td><td>${esc(f.variableKey)}</td></tr>`
                    )
                    .join('')}</tbody></table>`
                : '') +
              (ch.takeaways.length
                ? `<div class="takeaways"><h2>Summary &amp; Key Takeaways</h2><ul>${ch.takeaways
                    .map((t) => `<li>${mdToHtml(t)}</li>`)
                    .join('')}</ul></div>`
                : '')
        }
      </section>`
      )
      .join('<div class="page-break"></div>');
  }

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${esc(titleMap[scope])}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #171717; line-height: 1.55; max-width: 820px; margin: 0 auto; padding: 32px 24px; }
  h1 { font-size: 26px; margin: 0 0 4px; }
  h2 { font-size: 19px; margin: 24px 0 10px; border-bottom: 1px solid #e5e5e5; padding-bottom: 4px; }
  h3 { font-size: 15px; margin: 16px 0 6px; }
  h4 { font-size: 14px; margin: 0 0 6px; }
  .subtitle { color: #52504c; margin: 0 0 18px; font-size: 14px; }
  .kicker { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: #666; margin-top: 14px; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 18px; font-size: 13px; }
  th, td { border: 1px solid #d4d4d4; padding: 7px 10px; text-align: left; vertical-align: top; }
  th { background: #f4f2ee; font-weight: 700; }
  .def, .example, .callout, .worked, .takeaways, .formula-box { background: #faf8f5; border: 1px solid #e4e0d8; border-radius: 8px; padding: 12px 14px; margin: 12px 0; }
  .eq { font-family: Cambria, Georgia, serif; font-size: 15px; white-space: nowrap; }
  .frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 4px; }
  .frac .num { border-bottom: 1.2px solid #111; padding: 0 4px 1px; }
  .frac .den { padding: 1px 4px 0; }
  .decision { margin-top: 10px; padding: 8px 10px; background: #fef2e2; border-radius: 6px; }
  .inline-ex { margin-top: 4px; font-size: 12.5px; color: #444; }
  .page-break { page-break-after: always; }
  @media print { body { padding: 0; } }
</style>
</head>
<body>${body}</body>
</html>`;
}

export function PrintExportModal({ open, currentChapterId, onClose }: PrintExportModalProps) {
  const [scope, setScope] = useState<ExportScope>('current');

  if (!open) return null;

  const currentChapter = getChapter(currentChapterId);

  const handleDownload = () => {
    const html = buildPrintHtml(scope, currentChapterId);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `operations-management-${scope}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const options: { id: ExportScope; title: string; desc: string }[] = [
    {
      id: 'current',
      title: `Current Chapter (${currentChapter.tabLabel})`,
      desc: 'Full notes, tables, worked examples, Master Formula Sheet, and takeaways.',
    },
    {
      id: 'all',
      title: 'All 4 Chapters',
      desc: 'Complete printable study packet across the entire Operations Management guide.',
    },
    {
      id: 'tables',
      title: 'Exam Tables Only',
      desc: 'Every comparison matrix, pros/cons breakdown, and feasibility table.',
    },
    {
      id: 'formulas',
      title: 'Master Formula Cheat Sheet Only',
      desc: 'Compact stacked-fraction formula sheet with variable keys for quick exam prep.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] bg-[#FAF8F5] dark:bg-[#161920] border border-black/[0.08] dark:border-white/[0.1] p-6 sm:p-7 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="print-modal-title" className="text-xl font-bold text-[#171717] dark:text-white">
              Print &amp; Export
            </h2>
            <p className="mt-1 text-sm text-[#52504C] dark:text-[#A1A7B3]">
              Choose what to export as a clean print-ready HTML file you can open and save as PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#171717] dark:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {options.map((opt) => {
            const active = scope === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScope(opt.id)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-white border-[#171717] dark:bg-[#1E222B] dark:border-[#F3F4F6]'
                    : 'bg-white/60 border-black/[0.07] hover:bg-white dark:bg-[#111419] dark:border-white/[0.08]'
                }`}
              >
                <div className="text-sm font-bold text-[#171717] dark:text-white">{opt.title}</div>
                <div className="mt-0.5 text-xs text-[#6B675F] dark:text-[#9CA3AF]">{opt.desc}</div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-4 py-2.5 text-sm font-semibold text-[#171717] dark:text-white cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Print Current Page</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] dark:bg-[#F3F4F6] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#101216] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download Print-Ready HTML (Save as PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
