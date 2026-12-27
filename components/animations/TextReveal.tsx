/** Masked line-by-line heading entrance in pure CSS, so it never waits for JavaScript. */
export function TextReveal({ lines }: { lines: React.ReactNode[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="mask">
          <span style={{ animationDelay: `${i * 90}ms` }}>{line}</span>
        </span>
      ))}
    </>
  );
}
