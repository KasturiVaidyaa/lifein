import { useNavigate } from 'react-router-dom';
import CashlessInsurancePanel from '../components/CashlessInsurancePanel';
import EmergencyMapBand from '../components/EmergencyMapBand';
import { useLanguage } from '../context/LanguageContext';

/**
 * Dedicated standalone route for PDF Page 4 — Cashless Insurance & TPA Desk.
 */
export default function InsurancePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="eyebrow-line" />
                <span className="text-[11px] font-bold text-ink-subtle">04</span>
              </div>
              <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
                {t.completeCareTitle}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm md:text-right">
              {t.completeCareSubtitle}
            </p>
          </div>

          <CashlessInsurancePanel onBack={() => navigate('/#complete-care')} />
        </div>
      </section>

      <EmergencyMapBand />
    </div>
  );
}
