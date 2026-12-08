'use client';
import { useActionState } from 'react';
import { login } from '@/app/admin/actions';
export default function LoginForm({ warn }) {
  const [st, act, pending] = useActionState(login, null);
  return (<form action={act} className="panel" style={{ maxWidth: 380, margin: '60px auto' }}>
    <h1 style={{ fontSize: '1.6rem' }}>Admin sign in</h1>
    {warn && <p className="err">Default password in use. Set the ADMIN_PASSWORD environment variable before going live.</p>}
    <label htmlFor="pw">Password</label><input id="pw" type="password" name="password" autoFocus required style={{ width: '100%' }} />
    {st?.error && <p className="err">{st.error}</p>}
    <p><button className="btn" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button></p></form>);
}
