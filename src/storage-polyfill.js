// The app was originally built for Claude's artifact preview, which provides a
// built-in `window.storage` key-value API. That API does not exist in a normal
// browser, so this polyfill recreates it using localStorage.
//
// IMPORTANT LIMITATION: "shared" storage (used for the demo leaderboard and
// family-sharing code) is only shared *within the same browser* here (e.g.
// across tabs on one device). It will NOT sync between two different people's
// devices — that requires a real backend (Firebase, Supabase, your own API,
// etc.). Personal storage (points, streaks, quests, sound setting) works
// correctly per-device since it's just using the browser's own localStorage.

function keyFor(key, shared) {
  return `bloopy:${shared ? "shared" : "personal"}:${key}`;
}

async function get(key, shared = false) {
  const raw = localStorage.getItem(keyFor(key, shared));
  if (raw === null) {
    throw new Error(`Key not found: ${key}`);
  }
  return { key, value: raw, shared: !!shared };
}

async function set(key, value, shared = false) {
  localStorage.setItem(keyFor(key, shared), value);
  return { key, value, shared: !!shared };
}

async function del(key, shared = false) {
  localStorage.removeItem(keyFor(key, shared));
  return { key, deleted: true, shared: !!shared };
}

async function list(prefix = "", shared = false) {
  const base = `bloopy:${shared ? "shared" : "personal"}:`;
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const fullKey = localStorage.key(i);
    if (fullKey && fullKey.startsWith(base)) {
      const shortKey = fullKey.slice(base.length);
      if (!prefix || shortKey.startsWith(prefix)) keys.push(shortKey);
    }
  }
  return { keys, prefix, shared: !!shared };
}

if (typeof window !== "undefined" && !window.storage) {
  window.storage = { get, set, delete: del, list };
}
