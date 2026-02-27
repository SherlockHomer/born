interface SearchHighlightProps {
  text: string;
  indices: Array<[number, number]>;
}

export default function SearchHighlight({
  text,
  indices,
}: SearchHighlightProps) {
  if (!indices || indices.length === 0) {
    return <>{text}</>;
  }

  const result: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const [start, end] of indices) {
    if (start > lastIndex) {
      result.push(
        <span key={`text-${lastIndex}`}>{text.slice(lastIndex, start)}</span>
      );
    }
    result.push(
      <mark
        key={`highlight-${start}`}
        className="bg-pink-200 text-pink-800 rounded px-0.5"
      >
        {text.slice(start, end + 1)}
      </mark>
    );
    lastIndex = end + 1;
  }

  if (lastIndex < text.length) {
    result.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex)}</span>);
  }

  return <>{result}</>;
}
