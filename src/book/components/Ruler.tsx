export function Ruler({ rows }: { rows: number }) {
  return (
    <ol className="ruler" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <li key={i} data-heavy={(i + 1) % 12 === 0 || i === 0 ? "" : undefined}>
          {String(i + 1).padStart(3, "0")}
        </li>
      ))}
    </ol>
  );
}
