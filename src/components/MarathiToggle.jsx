import { useLanguage } from '../context/LanguageContext';

export default function MarathiToggle() {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={lang === 'en' ? 'Switch interface labels to Marathi' : 'Switch interface labels to English'}
      title={lang === 'en' ? 'मराठी मध्ये पहा' : 'Switch to English'}
      className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-lg ring-2 ring-white transition hover:bg-primary-dark hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
    >
      {lang === 'en' ? 'मराठी' : 'EN'}
    </button>
  );
}
