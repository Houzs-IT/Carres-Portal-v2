/* Carres only: one date look on the Sales Orders page (owner 2026-12-09, as the
   SO-Round1 blueprint): "28 Nov, Sat", the ", Sat" in a lighter grey. A plain YYYY-MM-DD is read as that calendar day; a full
   timestamp is read in Malaysia time. Blank in, blank out (no dash). Screen only: Export
   keeps the column's own date value. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** { day: "12 Oct", weekday: "Mon" }, or null when there is no readable date. */
export function carresDateParts(v: string | null | undefined): { day: string; weekday: string } | null {
  if (!v) return null;
  const s = String(v).trim();
  let y: number, m: number, d: number;
  const plain = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (plain) {
    y = Number(plain[1]); m = Number(plain[2]) - 1; d = Number(plain[3]);
  } else {
    const t = new Date(s);
    if (Number.isNaN(t.getTime())) return null;
    const kl = new Date(t.getTime() + 8 * 60 * 60 * 1000); // Malaysia is UTC+8 all year
    y = kl.getUTCFullYear(); m = kl.getUTCMonth(); d = kl.getUTCDate();
  }
  const day = new Date(Date.UTC(y, m, d));
  if (Number.isNaN(day.getTime())) return null;
  const thisYear = new Date(Date.now() + 8 * 60 * 60 * 1000).getUTCFullYear(); // another year shows its year
  return { day: `${d} ${MONTHS[m]}${y === thisYear ? "" : ` ${y}`}`, weekday: DAYS[day.getUTCDay()] };
}

/** "28 Nov, Sat" as plain text, for places that only take a string. */
export function carresDateText(v: string | null | undefined): string {
  const p = carresDateParts(v);
  return p ? `${p.day}, ${p.weekday}` : "";
}

/** "28 Nov" in the cell's own colour, then ", Sat" in a lighter grey. */
export function CarresDate({ value }: { value: string | null | undefined }) {
  const p = carresDateParts(value);
  if (!p) return null;
  return (
    <span className="whitespace-nowrap">
      {p.day}<span className="text-ink-muted">, {p.weekday}</span>
    </span>
  );
}
