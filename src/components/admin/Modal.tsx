'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Close the dialog around a control, so focus returns to the opener. */
export const closeDialog = (e: { currentTarget: Element }) =>
  e.currentTarget.closest('dialog')?.close();

/** Native <dialog>: focus trap, Esc and focus restore come from the browser. */
export default function Modal({
  className,
  labelledBy,
  onClose,
  children,
}: {
  className: string;
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} className={`dlg ${className}`} aria-labelledby={labelledBy} onClose={onClose}>
      {children}
    </dialog>
  );
}
