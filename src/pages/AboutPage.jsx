import DirectorsSection from '../components/DirectorsSection';
import HospitalHighlights from '../components/HospitalHighlights';
import MedicalInfrastructure from '../components/MedicalInfrastructure';
import PatientReviews from '../components/PatientReviews';
import EmergencyMapBand from '../components/EmergencyMapBand';
import { useLanguage } from '../context/LanguageContext';

/**
 * About Us Page (PDF Pages 5 & 6)
 * Features the three real Directors' photographs and the Hospital Highlights
 * Instagram Reels section between Directors and Medical Infrastructure.
 */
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
              {t.aboutTitle}
            </h1>
            <h2 className="mt-4 text-base sm:text-lg font-bold text-primary">
              {t.aboutSubheading}
            </h2>

            <div className="mt-4 space-y-4 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
              <p>
                Lifein Multi Speciality Hospital is committed to bringing quality, comprehensive,
                and affordable healthcare closer to the community. With modern medical facilities,
                dedicated healthcare professionals, and a compassionate approach, we strive to
                provide reliable medical care in a safe and comfortable environment. Our focus is
                on patient well-being, clinical excellence, and making quality treatment accessible
                to everyone.
              </p>
              <p>
                Making healthcare accessible and affordable is at the heart of our commitment.
                Through government healthcare scheme support and health insurance facilities, we
                aim to reduce financial barriers and help eligible patients and their families
                receive the medical care they need. At Lifein, every patient is treated with care,
                every concern is valued, and every life matters.
              </p>
            </div>

            <blockquote className="mt-6 border-l-[3px] border-accent pl-4 text-sm sm:text-[15px] italic font-bold text-ink">
              &ldquo;Your Health, Our Commitment. Your Life, Our Priority.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Section 01: A Message from Our Directors */}
      <DirectorsSection />

      {/* Hospital Highlights — 6 Official Instagram Reels (between Directors & Medical Infrastructure) */}
      <HospitalHighlights />

      {/* Section 03: Medical Infrastructure */}
      <MedicalInfrastructure />

      {/* Patient Reviews Carousel */}
      <PatientReviews />

      {/* Shared Map Band */}
      <EmergencyMapBand />
    </div>
  );
}
