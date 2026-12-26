'use client';

import { useState } from 'react';

/** Stops the looping animations (class .still on .site). */
export default function MotionToggle() {
  const [paused, setPaused] = useState(false);

  return (
    <button
      type='button'
      className='btn btn-sm pausebtn'
      onClick={(e) => {
        e.currentTarget.closest('.site')?.classList.toggle('still', !paused);
        setPaused(!paused);
      }}
    >
      {paused ? 'Play motion' : 'Pause motion'}
    </button>
  );
}
