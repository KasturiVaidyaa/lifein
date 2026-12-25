import DirectorsSection from '../components/DirectorsSection';
import HospitalHighlights from '../components/HospitalHighlights';
import MedicalInfrastructure from '../components/MedicalInfrastructure';
import PatientReviews from '../components/PatientReviews';
import EmergencyMapBand from '../components/EmergencyMapBand';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      {/* About Us Hero Section */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <span className="eyebrow-line mb-3" />
            <h1 className="text-3xl sm:text-[36px] font-extrabold tracking-tight text-ink">
              {t.about.title}
            </h1>
            <h2 className="mt-4 text-base sm:text-lg font-bold text-primary">
              {t.about.subheading}
            </h2>

            <div className="mt-4 space-y-4 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
            </div>

            <blockquote className="mt-6 border-l-[3px] border-accent pl-4 text-sm sm:text-[15px] italic font-bold text-ink">
              {t.about.quote}
            </blockquote>
          </div>
        </div>
      </section>

      <DirectorsSection />
      <HospitalHighlights />
      <MedicalInfrastructure />
      <PatientReviews />
      <EmergencyMapBand />
    </div>
  );
}
