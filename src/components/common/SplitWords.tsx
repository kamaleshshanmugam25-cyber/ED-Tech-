interface SplitWordsProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
}

export function SplitWords({
  text,
  className = '',
  highlightWords = [],
  highlightClassName = 'text-cobalt',
  as: Tag = 'h2',
}: SplitWordsProps) {
  const words = text.split(' ');
  const normalizedHighlights = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Tag data-split-words className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
        const isHighlighted = normalizedHighlights.has(clean);
        return (
          <span key={`${word}-${idx}`} className="mask-word mr-[0.26em] last:mr-0">
            <span className={`js-word inline-block will-change-transform ${isHighlighted ? highlightClassName : ''}`}>
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
