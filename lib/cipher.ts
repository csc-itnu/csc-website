/** Caesar shift, letters only. A negative key undoes a positive one. */
export const shift = (text: string, key: number) =>
  text.replace(/[a-z]/gi, (letter) => {
    const base = letter <= "Z" ? 65 : 97;
    return String.fromCharCode(
      ((((letter.charCodeAt(0) - base + key) % 26) + 26) % 26) + base,
    );
  });

const PHRASES = [
  "Together we are strong",
  "Never reuse a password",
  "Check the link before you click",
  "Lock your screen when you leave",
  "Turn on two factor login",
  "Trust nothing and verify everything",
  "Update today not tomorrow",
  "Back up before you need it",
  "If it is urgent slow down",
  "Read the source",
  "Think like an attacker",
  "Keep asking why",
] as const;

const DAY = 86_400_000;
// Midnight in India, where the club is.
const IST = 5.5 * 3_600_000;

/** "YYYY-MM-DD" in India for a timestamp. */
export const dayKey = (now: number) =>
  new Date(now + IST).toISOString().slice(0, 10);

/** The puzzle for a day: a phrase and a key from 1 to 25. */
export const puzzleFor = (day: string) => {
  const index = Math.floor(Date.parse(`${day}T00:00:00Z`) / DAY);
  const plain = PHRASES[index % PHRASES.length] ?? PHRASES[0];
  const key = ((index * 7) % 25) + 1;
  return { cipher: shift(plain, key), key, plain };
};

/** The last `count` days ending on `day`, oldest first. */
export const lastDays = (day: string, count: number) => {
  const end = Date.parse(`${day}T00:00:00Z`);
  return Array.from({ length: count }, (_, i) =>
    new Date(end - (count - 1 - i) * DAY).toISOString().slice(0, 10),
  );
};
