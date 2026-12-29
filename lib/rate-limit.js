// Basic limit held in memory: each server instance counts on its own and forgets on restart.
// For several instances, move the counter to a shared store.
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map();

export function allow(key, now = Date.now()) {
  if (hits.size > 5000) for (const [k, times] of hits) if (now - times.at(-1) > WINDOW) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return false;
  hits.set(key, [...recent, now]);
  return true;
}
