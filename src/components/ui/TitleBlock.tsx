import Dimline from './Dimline';

/** The title block of the drawing sheet: who, what, and the sheet revision. */
export default function TitleBlock() {
  const now = new Date();
  const cells = [
    ['Drawn by', 'Abdul Azis'],
    ['Title', 'Software Engineer'],
    ['Stack', 'Any stack'],
    ['Focus', 'Any problem'],
    ['Sheet', '01'],
    ['Scale', '1:1'],
    ['Rev.', `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}`],
  ];

  return (
    <figure className='tb' aria-label='Title block'>
      <Dimline label='FIG. 01-A / Title block' />
      <dl className='plot'>
        {cells.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
