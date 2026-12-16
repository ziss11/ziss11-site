// Abstract drawings for featured projects without screenshots. Deliberately
// schematic: no real or imitated product UI (some clients are government).
import type { PlateKind } from '@/data/project-media';

const LAYERS = [
  { label: 'UI layer', detail: 'Components / Views' },
  { label: 'State management', detail: 'Store / Hooks / Providers' },
  { label: 'Domain layer', detail: 'Use Cases / Business Logic' },
  { label: 'Data layer', detail: 'Repositories / APIs / DB' },
];

function Art({ children }: { children: React.ReactNode }) {
  return (
    <svg className='art' viewBox='0 0 400 260' aria-hidden preserveAspectRatio='xMidYMid meet'>
      {children}
    </svg>
  );
}

export default function ProjectPlate({ kind }: { kind: PlateKind }) {
  if (kind === 'layers') {
    return (
      <ol className='layers' aria-label='Layered architecture'>
        {LAYERS.map((l, i) => (
          <li key={l.label} style={{ '--i': i } as React.CSSProperties}>
            <span>{l.label}</span>
            <span>{l.detail}</span>
          </li>
        ))}
      </ol>
    );
  }

  if (kind === 'sync') {
    return (
      <Art>
        {/* browser */}
        <rect className='f' x='16' y='30' width='250' height='180' rx='6' />
        <path className='l' d='M16 54H266' />
        {[30, 42, 54].map((x) => (
          <circle key={x} className='b' cx={x} cy='42' r='3.5' />
        ))}
        <rect className='b' x='32' y='70' width='50' height='124' rx='3' />
        <rect className='b' x='96' y='70' width='154' height='46' rx='3' />
        <path className='a flow' d='M100 176 C130 130 150 196 180 160 S225 140 246 134' />
        {/* phone */}
        <rect className='f' x='292' y='56' width='92' height='178' rx='14' />
        <path className='l' d='M322 68H354' />
        {[84, 118, 152, 186].map((y) => (
          <rect key={y} className='b' x='304' y={y} width='68' height='24' rx='3' />
        ))}
        <path className='a flow' d='M266 120 H292' />
      </Art>
    );
  }

  if (kind === 'gateway') {
    return (
      <Art>
        {[0, 1, 2].map((i) => (
          <circle key={i} className='a ping' cx='200' cy='130' r='46' />
        ))}
        <circle className='l' cx='200' cy='130' r='112' strokeDasharray='3 6' />
        <g className='sweep'>
          <path className='a' d='M200 130 V18' opacity='0.6' />
        </g>
        <path className='l flow' d='M50 50 L200 130 L350 50 M50 210 L200 130 L350 210' />
        {[[50, 50], [350, 50], [50, 210], [350, 210]].map(([x, y]) => (
          <rect key={`${x}-${y}`} className='f' x={x - 18} y={y - 14} width='36' height='28' rx='4' />
        ))}
        <path className='f' d='M200 92 L232 104 V132 C232 152 218 164 200 172 C182 164 168 152 168 132 V104 Z' />
        <circle className='d' cx='200' cy='130' r='6' />
      </Art>
    );
  }

  if (kind === 'feed') {
    return (
      <Art>
        <defs>
          <clipPath id='feed-clip'>
            <rect x='132' y='30' width='136' height='210' rx='6' />
          </clipPath>
        </defs>
        <rect className='f' x='120' y='10' width='160' height='246' rx='20' />
        <path className='l' d='M176 22H224' />
        <g clipPath='url(#feed-clip)'>
          {/* two identical stacks so the loop is seamless */}
          <g className='feed'>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} transform={`translate(0 ${34 + i * 90})`}>
                <rect className='b' x='136' y='0' width='128' height='48' rx='4' />
                <rect className={i % 3 === 0 ? 'd' : 'b'} x='136' y='56' width='36' height='6' rx='3' />
                <rect className='b' x='136' y='68' width='104' height='6' rx='3' />
              </g>
            ))}
          </g>
        </g>
        <path className='l' d='M40 90H104 M40 130H92 M40 170H104 M296 90H360 M308 130H360 M296 170H360' />
      </Art>
    );
  }

  return (
    <Art>
      <rect className='f' x='60' y='40' width='280' height='180' rx='6' />
      <path className='l' d='M60 40L340 220 M340 40L60 220' />
    </Art>
  );
}
