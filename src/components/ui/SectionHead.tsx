/** Numbered section heading; the number matches the nav. */
export default function SectionHead({
  num,
  title,
  description,
}: {
  num: string;
  title: string;
  description?: string;
}) {
  return (
    <header className='head' data-reveal>
      <div className='head-row'>
        <span className='head-num' aria-hidden>
          {num}
        </span>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </header>
  );
}
