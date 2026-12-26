'use client';

import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, Eye, EyeOff, LoaderCircle } from 'lucide-react';
import Dimline from '@/components/ui/Dimline';
import Trace from '@/components/ui/Trace';
import { login } from '../actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type='submit' disabled={pending} className='btn btn-solid'>
      {pending && <LoaderCircle size={16} className='spin' aria-hidden />}
      {pending ? 'Signing in…' : 'Sign in'}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useActionState(login, null);
  const [show, setShow] = useState(false);

  return (
    <main className='login'>
      <Trace />

      <Link href='/' className='back'>
        <ArrowLeft size={15} aria-hidden />
        Back to site
      </Link>

      <Dimline label='FIG. A-00 / Sign in' />

      <div className='sheet plot'>
        <div className='sheet-title'>
          Admin Console
          <span className='fig'>Content management</span>
        </div>

        <form action={formAction} className='sheet-body'>
          <div>
            <h1>Welcome back.</h1>
            <p className='login-sub'>Sign in to manage your portfolio content.</p>
          </div>

          <div className='field'>
            <label htmlFor='password'>Password</label>
            <div className='password'>
              <input
                id='password'
                type={show ? 'text' : 'password'}
                name='password'
                autoFocus
                required
                autoComplete='current-password'
                className='input'
                aria-describedby={state?.error ? 'login-error' : undefined}
              />
              <button
                type='button'
                className='icon-btn'
                aria-label={show ? 'Hide password' : 'Show password'}
                aria-pressed={show}
                onClick={() => setShow((v) => !v)}
              >
                {show ? <EyeOff size={17} aria-hidden /> : <Eye size={17} aria-hidden />}
              </button>
            </div>
          </div>

          {state?.error && (
            <p id='login-error' className='note error' role='alert'>
              <AlertCircle size={16} aria-hidden />
              {state.error}
            </p>
          )}

          <SubmitButton />
        </form>
      </div>
    </main>
  );
}
