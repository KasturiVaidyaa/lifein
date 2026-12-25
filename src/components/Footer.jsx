import { Link } from 'react-router-dom';
import HospitalLogo from './HospitalLogo';
import { HOSPITAL_INFO } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Address */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block focus:outline-none">
              <HospitalLogo variant="dark" />
            </Link>
            <p className="text-[13px] leading-relaxed text-slate-300 max-w-sm">
              {HOSPITAL_INFO.address}.
            </p>
            {HOSPITAL_INFO.email && (
              <p className="text-[13px] text-slate-300">
                Email:{' '}
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="text-white underline-offset-2 hover:underline"
                >
                  {HOSPITAL_INFO.email}
                </a>
              </p>
            )}
          </div>

          {/* Column 2: Contact & Appointments */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-wide">
              {t.contactAndAppointments}
            </h3>
            <div className="space-y-2.5 text-[13px]">
              <div>
                <p className="text-slate-400 text-xs mb-1">{t.emergencyAndGeneral}</p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-white">
                  {HOSPITAL_INFO.enquiryPhones.map((phone, index) => (
                    <span key={phone} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:${phone}`}
                        className="hover:text-orange-300 transition-colors"
                      >
                        {phone}
                      </a>
                      {index < HOSPITAL_INFO.enquiryPhones.length - 1 && (
                        <span className="text-slate-500">•</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-1">{t.appointmentDesk}:</p>
                <a
                  href={`tel:${HOSPITAL_INFO.appointmentDesk}`}
                  className="font-semibold text-white hover:text-orange-300 transition-colors"
                >
                  {HOSPITAL_INFO.appointmentDesk}
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-wide">{t.quickLinks}</h3>
            <ul className="space-y-1.5 text-[13px] text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t.aboutUs}
                </Link>
              </li>
              <li>
                <Link to="/#facilities" className="hover:text-white transition-colors">
                  Medical Facilities
                </Link>
              </li>
              <li>
                <Link to="/#departments" className="hover:text-white transition-colors">
                  Departments
                </Link>
              </li>
              <li>
                <Link to="/insurance" className="hover:text-white transition-colors">
                  Cashless Insurance
                </Link>
              </li>
              <li>
                <Link to="/reels" className="hover:text-white transition-colors">
                  Hospital Reels
                </Link>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[12px] text-slate-300">
              <a
                href={HOSPITAL_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={HOSPITAL_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={HOSPITAL_INFO.socialLinks.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>{HOSPITAL_INFO.copyright}</p>
          <p>{HOSPITAL_INFO.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
