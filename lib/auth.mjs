import crypto from 'node:crypto';
import { cookies } from 'next/headers';
const secret = () => process.env.SESSION_SECRET || 'dev-secret-change-me';
export const adminPassword = () => process.env.ADMIN_PASSWORD || 'admin123';
export const usingDefaultPassword = () => !process.env.ADMIN_PASSWORD;
const sign = (v) => crypto.createHmac('sha256', secret()).update(v).digest('hex');
export async function setSession() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  (await cookies()).set('adm', `${exp}.${sign(exp)}`, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 43200, secure: process.env.NODE_ENV === 'production' && process.env.INSECURE_COOKIES !== '1' });
}
export async function clearSession() { (await cookies()).delete('adm'); }
export async function isAdmin() {
  const v = (await cookies()).get('adm')?.value; if (!v) return false;
  const [exp, sig] = v.split('.');
  if (!sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export function checkPassword(p) {
  if (process.env.VERCEL && !process.env.ADMIN_PASSWORD) return false;
  const a = crypto.createHash('sha256').update(String(p)).digest(), b = crypto.createHash('sha256').update(adminPassword()).digest();
  return crypto.timingSafeEqual(a, b);
}
