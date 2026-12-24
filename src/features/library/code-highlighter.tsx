"use client";

import type { ReactNode } from "react";

const KEYWORDS = new Set([
  "import", "from", "export", "const", "let", "var", "function", "return",
  "interface", "type", "as", "default", "if", "else", "true", "false", "null",
  "undefined", "new", "void",
]);

const TSX_TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?(?:ms|px|s|%)?\b)/g;

const CSS_TOKEN_RE =
  /(\/\*[\s\S]*?\*\/|@[a-z-]+|--[a-z0-9-]+|\.[a-zA-Z_-][a-zA-Z0-9_-]*|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:ms|px|s|deg|%)?\b|[a-z-]+(?=\s*:))/g;

function renderTsxLine(line: string, lineIdx: number): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  TSX_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = TSX_TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = "text-foreground/90";

    if (token.startsWith("//") || token.startsWith("/*")) {
      cls = "text-muted-foreground/75 italic";
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) {
      cls = "text-[var(--code-str)]";
    } else if (KEYWORDS.has(token)) {
      cls = "text-[var(--code-kw)]";
    } else if (/^\d/.test(token)) {
      cls = "text-[var(--code-num)]";
    } else if (/^[A-Z]/.test(token)) {
      cls = "text-[var(--code-type)]";
    }

    parts.push(
      <span key={`${lineIdx}-${match.index}`} className={cls}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts;
}

function renderCssLine(line: string, lineIdx: number): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  CSS_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = CSS_TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = "text-foreground/90";

    if (token.startsWith("/*")) {
      cls = "text-muted-foreground/75 italic";
    } else if (token.startsWith("@")) {
      cls = "text-[var(--code-kw)]";
    } else if (token.startsWith(".")) {
      cls = "text-[var(--code-type)]";
    } else if (token.startsWith("--")) {
      cls = "text-[var(--code-var)]";
    } else if (token.startsWith("#") || /^\d/.test(token)) {
      cls = "text-[var(--code-num)]";
    } else {
      cls = "text-[var(--code-str)]";
    }

    parts.push(
      <span key={`${lineIdx}-${match.index}`} className={cls}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts;
}

interface CodeHighlighterProps {
  code: string;
  language: "tsx" | "css";
  showLineNumbers?: boolean;
}

export function CodeHighlighter({
  code,
  language,
  showLineNumbers = false,
}: CodeHighlighterProps) {
  const lines = code.split("\n");
  return (
    <code className="block font-mono text-[12px] leading-[1.68]">
      {lines.map((line, i) => (
        <span key={i} className="flex min-h-[1.68em]">
          {showLineNumbers && (
            <span
              aria-hidden="true"
              className="mr-4 w-7 shrink-0 select-none text-right text-muted-foreground/40 tabular-nums"
            >
              {i + 1}
            </span>
          )}
          <span className="flex-1 whitespace-pre">
            {line.length === 0
              ? " "
              : language === "tsx"
                ? renderTsxLine(line, i)
                : renderCssLine(line, i)}
          </span>
        </span>
      ))}
    </code>
  );
}
