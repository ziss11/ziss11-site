'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { AlertCircle, Check, ExternalLink, FileText, LoaderCircle, Upload } from 'lucide-react';
import { saveResumeAction } from '@/app/admin/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type='submit' disabled={pending} className='btn btn-solid'>
      {pending ? (
        <LoaderCircle size={16} className='spin' aria-hidden />
      ) : (
        <Upload size={16} aria-hidden />
      )}
      {pending ? 'Uploading…' : 'Upload resume'}
    </button>
  );
}

export default function ResumeUploader({ hasCustom }: { hasCustom: boolean }) {
  const [state, formAction] = useActionState(saveResumeAction, null);

  return (
    <form action={formAction} className='form-card'>
      <div className='file-now'>
        <span>
          <FileText size={18} aria-hidden />
          <span>
            Active file: <b>{hasCustom ? 'uploaded resume' : 'resume.pdf (default)'}</b>
          </span>
        </span>
        <a href='/resume.pdf' target='_blank' rel='noopener noreferrer' className='btn btn-sm'>
          View
          <ExternalLink size={14} aria-hidden />
        </a>
      </div>

      <div className='field'>
        <label htmlFor='resume'>PDF file</label>
        <input
          id='resume'
          type='file'
          name='resume'
          accept='application/pdf'
          required
          className='input'
        />
      </div>

      {state?.ok && (
        <p className='note' role='status'>
          <Check size={16} aria-hidden />
          Resume saved
        </p>
      )}
      {state && !state.ok && (
        <p className='note error' role='alert'>
          <AlertCircle size={16} aria-hidden />
          {state.error}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
