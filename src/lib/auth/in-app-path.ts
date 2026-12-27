// ============================================================
// Is this a path inside the app?
// ============================================================
//
// The one check for a destination that came from outside the page: a
// ?redirectTo, ?next or ?from value, or a path a response sent back.
//
// Comparing the first characters is not enough. A browser drops tabs and
// line breaks from an address, reads "\" as "/", and resolves "." segments
// before it decides where the address points. So the value is resolved the
// way a browser does it, and it passes only when it stays on the same
// origin and its path does not begin with "//".

// Never a real host: only used to see whether the path stays on it.
const BASE = 'https://in-app.invalid'

export function isInAppPath(target: unknown): target is string {
  if (typeof target !== 'string' || !target.startsWith('/')) return false
  // No path in the app has a control character in it.
  if (/\p{Cc}/u.test(target)) return false
  try {
    const url = new URL(target, BASE)
    return url.origin === BASE && !url.pathname.startsWith('//')
  } catch {
    return false
  }
}
