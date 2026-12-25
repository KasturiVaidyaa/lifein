import { useLanguage } from '../context/LanguageContext';

export default function MarathiToggle() {
  const { toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.toggle.ariaLabel}
      title={t.toggle.title}
      className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-lg ring-2 ring-white transition hover:bg-primary-dark hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
    >
      {t.toggle.buttonText}
    </button>
  );
}
