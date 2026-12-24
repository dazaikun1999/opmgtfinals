import React from 'react';
import type { FormulaExpression, MathNode } from '../types/study';

interface MathFormulaProps {
  expression: FormulaExpression;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function renderNode(node: MathNode, key: number): React.ReactNode {
  if (typeof node === 'string') {
    return (
      <span key={key} className="whitespace-nowrap">
        {node}
      </span>
    );
  }

  switch (node.type) {
    case 'text':
      return (
        <span
          key={key}
          className={`whitespace-nowrap font-sans tracking-[-0.01em] ${
            node.bold ? 'font-bold text-[#171717] dark:text-white' : 'font-normal'
          }`}
        >
          {node.value}
        </span>
      );

    case 'var':
      return (
        <i key={key} className="font-math italic font-medium px-[0.06em]">
          {node.name}
        </i>
      );

    case 'op':
      return (
        <span key={key} className="px-[0.26em] font-math not-italic">
          {node.symbol}
        </span>
      );

    case 'arrow':
      return (
        <span key={key} className="px-[0.38em] font-sans text-[0.95em] opacity-80">
          →
        </span>
      );

    case 'sub':
      return (
        <span key={key} className="inline-flex items-baseline whitespace-nowrap">
          {typeof node.base === 'string' ? (
            <i className="font-math italic font-medium">{node.base}</i>
          ) : (
            renderNode(node.base, key * 100 + 1)
          )}
          <sub className="text-[0.68em] leading-none font-sans not-italic ml-[0.06em] relative top-[0.24em]">
            {node.sub}
          </sub>
        </span>
      );

    case 'sup':
      return (
        <span key={key} className="inline-flex items-baseline whitespace-nowrap">
          {typeof node.base === 'string' ? (
            <i className="font-math italic font-medium">{node.base}</i>
          ) : (
            renderNode(node.base, key * 100 + 1)
          )}
          <sup className="text-[0.68em] leading-none font-sans not-italic ml-[0.06em] relative -top-[0.36em]">
            {node.sup}
          </sup>
        </span>
      );

    case 'subsup':
      return (
        <span key={key} className="inline-flex items-center whitespace-nowrap">
          {typeof node.base === 'string' ? (
            <i className="font-math italic font-medium">{node.base}</i>
          ) : (
            renderNode(node.base, key * 100 + 1)
          )}
          <span className="inline-flex flex-col leading-none ml-[0.08em] text-[0.64em] font-sans not-italic">
            <span className="pb-[0.12em]">{node.sup}</span>
            <span>{node.sub}</span>
          </span>
        </span>
      );

    case 'frac':
      return (
        <span
          key={key}
          className="inline-flex flex-col items-center justify-center align-middle mx-[0.18em] leading-[1.2]"
        >
          <span className="px-[0.28em] pb-[0.14em] border-b-[1.4px] border-current inline-flex items-center justify-center gap-[0.05em] text-[0.9em] whitespace-nowrap w-full">
            {node.num.map((child, idx) => renderNode(child, key * 100 + idx))}
          </span>
          <span className="px-[0.28em] pt-[0.14em] inline-flex items-center justify-center gap-[0.05em] text-[0.9em] whitespace-nowrap w-full">
            {node.den.map((child, idx) => renderNode(child, key * 100 + 50 + idx))}
          </span>
        </span>
      );

    case 'sqrt':
      return (
        <span
          key={key}
          className="inline-flex items-stretch align-middle mx-[0.14em]"
          aria-label="square root"
        >
          <span
            className="inline-flex items-end pr-[1px] select-none"
            style={{ width: '0.62em' }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 12 28"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              fill="none"
            >
              <path
                d="M1 16 L4.2 14.5 L6.8 26.5 L12 1"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>
          <span className="border-t-[1.4px] border-current pt-[0.18em] pb-[0.08em] pl-[0.14em] pr-[0.22em] inline-flex items-center">
            {node.content.map((child, idx) => renderNode(child, key * 100 + idx))}
          </span>
        </span>
      );

    case 'paren':
      return (
        <span
          key={key}
          className={`inline-flex items-center align-middle mx-[0.06em] ${
            node.tall ? 'leading-[1]' : ''
          }`}
        >
          <span
            className={`font-math select-none ${
              node.tall ? 'text-[2.1em] font-light leading-none -mt-[0.06em]' : ''
            }`}
            aria-hidden="true"
          >
            (
          </span>
          <span className="inline-flex items-center px-[0.06em]">
            {node.content.map((child, idx) => renderNode(child, key * 100 + idx))}
          </span>
          <span
            className={`font-math select-none ${
              node.tall ? 'text-[2.1em] font-light leading-none -mt-[0.06em]' : ''
            }`}
            aria-hidden="true"
          >
            )
          </span>
        </span>
      );

    case 'sum':
      return (
        <span key={key} className="inline-flex items-center align-middle mx-[0.12em]">
          <span className="inline-flex flex-col items-center leading-none mr-[0.18em]">
            <span className="font-math text-[1.45em] leading-[0.95]">∑</span>
            {node.sub && (
              <span className="text-[0.6em] font-sans tracking-tight mt-[0.06em]">
                {node.sub}
              </span>
            )}
          </span>
          {node.content && node.content.map((child, idx) => renderNode(child, key * 100 + idx))}
        </span>
      );
  }
}

export function MathFormula({ expression, size = 'md', className = '' }: MathFormulaProps) {
  const sizeClass =
    size === 'sm'
      ? 'text-[0.875rem]'
      : size === 'lg'
        ? 'text-[1.125rem] sm:text-[1.2rem]'
        : 'text-[0.98rem] sm:text-[1.04rem]';

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-y-2 font-math text-[#171717] dark:text-[#F3F4F6] tabular-nums leading-normal ${sizeClass} ${className}`}
    >
      {expression.map((node, idx) => renderNode(node, idx + 1))}
    </span>
  );
}
