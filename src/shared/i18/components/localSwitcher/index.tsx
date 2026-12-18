'use client';
import { useLocale } from 'next-intl';
import LocaleSwitcherSelect from '../LocalSwitcherSelect';

const LocaleSwitcher = () => {
  const locale = useLocale();
  return (
    <div className='flex cursor-pointer items-center'>
      <LocaleSwitcherSelect defaultValue={locale}></LocaleSwitcherSelect>
    </div>
  );
};

export default LocaleSwitcher;
