import React from 'react';

// Fill "{name}" placeholders in a translated string.
//   fmt('Submit up to {count} names', { count: 20 })            -> string
//   rich('Receive {n} names', { n: <span className="...">12</span> }) -> ReactNode
// Translators can move placeholders anywhere in the sentence.
export const fmt = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));

// Render **marked** parts of a translated string with a highlight class.
//   emph('Founded in **1998**, we...', 'text-primary-300 font-bold')
export const emph = (text: string, className: string): React.ReactNode => {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1
      ? <span key={i} className={className}>{part}</span>
      : <React.Fragment key={i}>{part}</React.Fragment>
  );
};

export const rich = (template: string, values: Record<string, React.ReactNode>): React.ReactNode => {
  const parts = template.split(/(\{\w+\})/g);
  return parts.map((part, i) => {
    const m = /^\{(\w+)\}$/.exec(part);
    if (m && m[1] in values) return <React.Fragment key={i}>{values[m[1]]}</React.Fragment>;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
};
