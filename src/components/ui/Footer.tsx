export default function Footer() {
  const now = new Date();
  return (
    <footer className='foot'>
      <div className='wrap foot-in'>
        <div>
          <span>© {now.getFullYear()} Abdul Azis</span>
          <span className='status'>
            <i aria-hidden />
            Operational status: Normal
          </span>
        </div>
        <span className='rev'>
          <span>
            REV. {now.getFullYear()}.{String(now.getMonth() + 1).padStart(2, '0')}
          </span>
          <span>FIG. 12</span>
        </span>
      </div>
    </footer>
  );
}
