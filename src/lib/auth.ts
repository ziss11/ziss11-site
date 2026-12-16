export const SESSION_COOKIE = 'admin_session';

// Sengaja tanpa nilai cadangan: kalau salah satu env kosong, admin terkunci.
export function verifyPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !process.env.ADMIN_SESSION_SECRET) return false;
  return password === expected;
}

/** Token sesi = HMAC-SHA256(secret, 'admin'). Edge-compatible (Web Crypto). */
export async function expectedToken(): Promise<string | null> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || !process.env.ADMIN_PASSWORD) return null;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('admin'));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function isValidSession(cookie: string | undefined): Promise<boolean> {
  const token = await expectedToken();
  return token !== null && cookie === token;
}
