// Signal lines running across the blueprint grid. Fixed values so server and
// client render the same markup: [position %, seconds, delay, vertical].
const LINES: [number, number, number, boolean?][] = [
  [3, 9, 1], [11, 12, 6], [19, 8, 3], [27, 11, 9], [36, 10, 5], [44, 13, 2],
  [53, 9, 7], [61, 12, 4], [70, 8, 6], [78, 11, 1], [86, 10, 8], [95, 13, 3],
  [8, 18, 4, true], [31, 22, 11, true], [67, 20, 2, true], [92, 24, 9, true],
];

export default function Trace() {
  return (
    <div className='trace' aria-hidden>
      {LINES.map(([at, seconds, delay, vertical]) => (
        <i
          key={`${at}-${seconds}`}
          className={vertical ? 'v' : undefined}
          style={{
            [vertical ? 'left' : 'top']: `${at}%`,
            animationDuration: `${seconds}s`,
            animationDelay: `-${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
