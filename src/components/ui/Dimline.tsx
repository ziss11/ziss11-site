/** Drafting dimension line with a label, used as a blueprint caption. */
export default function Dimline({ label }: { label: string }) {
  return (
    <div className='dimline' aria-hidden>
      <i />
      <span>{label}</span>
      <i />
    </div>
  );
}
