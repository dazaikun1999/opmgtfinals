import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders lightweight inline emphasis (**bold**, *italic*, `flow/code`)
 * without ever using dangerouslySetInnerHTML.
 */
export function RichText({ text, className }: RichTextProps) {
  const tokens: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={key++} className="font-semibold text-[#171717] dark:text-[#F9FAFB]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <span
          key={key++}
          className="font-mono text-[0.92em] px-1.5 py-0.5 rounded bg-black/[0.045] dark:bg-white/[0.08] text-[#292724] dark:text-[#E5E7EB]"
        >
          {token.slice(1, -1)}
        </span>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return <span className={className}>{tokens}</span>;
}
