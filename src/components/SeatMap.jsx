// Pengganti bar progres: denah 100 kursi bioskop, satu kursi = 1% target.
const ROWS = [16, 18, 20, 22, 24];
const STEP = 20;

const seats = ROWS.flatMap((count, row) =>
  Array.from({ length: count }, (_, i) => {
    const offset = i - (count - 1) / 2;
    return {
      x: 250 + offset * STEP - 7.5,
      // Baris sedikit melengkung menghadap layar
      y: 44 + row * 23 - offset * offset * 0.09,
    };
  })
);

// Urutan terisi diacak tapi selalu sama, supaya server dan browser cocok
const order = seats
  .map((_, i) => ({ i, k: (i * 7919 + 13) % 101 }))
  .sort((a, b) => a.k - b.k)
  .map((s) => s.i);

export default function SeatMap({ percent, showMine = false, className = "" }) {
  const filled = new Set(order.slice(0, Math.min(100, percent)));
  const mine = showMine ? order[Math.min(99, percent)] : -1;
  return (
    <svg
      viewBox="0 0 500 158"
      role="img"
      aria-label={`Denah 100 kursi bioskop, ${Math.min(100, percent)} sudah terisi. Satu kursi sama dengan 1% target dana.`}
      className={`block h-auto w-full ${className}`}
    >
      <path d="M90 16 Q250 2 410 16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      {seats.map((s, i) => (
        <path
          key={i}
          transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`}
          d="M0 15V5a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z"
          fill={i === mine ? "#fff" : filled.has(i) ? "#ff5151" : "#444"}
          className={i === mine ? "my-seat" : undefined}
        />
      ))}
    </svg>
  );
}
