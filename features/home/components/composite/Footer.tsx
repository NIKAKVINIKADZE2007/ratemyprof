import Link from 'next/link';

export function Footer() {
  return (
    <footer className='bg-white border-t border-surface-border mt-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          <div>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-8 h-8 rounded-lg bg-brand-crimson flex items-center justify-center'>
                <svg
                  className='w-4 h-4 text-white'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth={2.2}
                >
                  <path d='M22 10v6M2 10l10-5 10 5-10 5z' />
                  <path d='M6 12v5c3 3 9 3 12 0v-5' />
                </svg>
              </div>
              <span className='text-base font-extrabold text-slate-900'>
                ProfRating<span className='text-brand-crimson'>.ge</span>
              </span>
            </div>
            <p className='text-xs text-slate-500 leading-relaxed'>
              A modern Figma-ready UI template for Georgia&apos;s university
              professor rating platform. All professor entries and metrics are
              sample placeholders.
            </p>
          </div>

          <div>
            <h4 className='text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3'>
              Platform
            </h4>
            <ul className='space-y-2 text-sm text-slate-600'>
              <li>
                <Link href='/' className='hover:text-brand-crimson'>
                  Home
                </Link>
              </li>
              <li>
                <Link href='/universities' className='hover:text-brand-crimson'>
                  Universities Directory
                </Link>
              </li>
              <li>
                <Link href='/professors' className='hover:text-brand-crimson'>
                  Find Professors
                </Link>
              </li>
              <li>
                <Link href='/rate' className='hover:text-brand-crimson'>
                  Rate a Professor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3'>
              Guidelines
            </h4>
            <ul className='space-y-2 text-sm text-slate-600'>
              <li>
                <span className='text-slate-500'>Review Guidelines</span>
              </li>
              <li>
                <span className='text-slate-500'>Privacy &amp; Anonymity</span>
              </li>
              <li>
                <span className='text-slate-500'>Terms of Use</span>
              </li>
              <li>
                <span className='text-slate-500'>Contact &amp; Support</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3'>
              Languages
            </h4>
            <p className='text-xs text-slate-500 mb-3'>
              Switch seamlessly between English and Georgian (ქართული).
            </p>
            <div className='inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg'>
              <Link href='/?lang=en' className='hover:text-brand-crimson'>
                EN
              </Link>
              <span className='text-slate-400'>/</span>
              <Link href='/?lang=ka' className='hover:text-brand-crimson'>
                ქართ
              </Link>
            </div>
          </div>
        </div>

        <div className='mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500'>
          <span>
            © 2026 ProfRating.ge — UI Template &amp; Prototype (Sample Data)
          </span>
          <span className='font-semibold text-slate-700'>
            Built for Georgian students
          </span>
        </div>
      </div>
    </footer>
  );
}
