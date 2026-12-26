import type { Metadata } from 'next';
import Link from 'next/link';
import Dimline from '@/components/ui/Dimline';
import Trace from '@/components/ui/Trace';
import './not-found.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className='nf'>
      <Trace />
      <div className='nf-in'>
        <Dimline label='FIG. 404 / Sheet not found' />
        <div className='nf-sheet plot'>
          <p className='nf-code'>404</p>
          <h1>This sheet is not in the set.</h1>
          <p>The page you asked for does not exist or has moved.</p>
          <Link href='/' className='btn btn-solid'>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
