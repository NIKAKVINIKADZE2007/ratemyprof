'use client';
import { Locale, routing, usePathname, useRouter } from '../../routing';
import { useParams } from 'next/navigation';

type Props = {
  defaultValue: string;
};

const LocaleSwitcherSelect = ({ defaultValue }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  function changeLanguage(locale: Locale) {
    router.replace(
      // @ts-expect-error: Ensures known params and pathname combination
      { pathname, params },
      { locale },
    );
  }

  return (
    <div className='flex gap-2 rounded-md bg-gray-100 px-3 py-1'>
      {routing.locales.map((locale) => (
        <button
          key={locale}
          onClick={() => changeLanguage(locale)}
          className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
            locale === defaultValue
              ? 'bg-gray-800 text-white'
              : 'bg-white text-gray-800 hover:bg-gray-200'
          }`}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default LocaleSwitcherSelect;
