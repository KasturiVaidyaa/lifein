import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Calendar, Menu, X, Phone } from 'lucide-react';
import HospitalLogo from './HospitalLogo';
import { HOSPITAL_INFO } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { useAppointment } from '../context/AppointmentContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { openAppointmentModal } = useAppointment();
  const location = useLocation();

  const isAboutActive =
    location.pathname.startsWith('/about') || location.pathname.startsWith('/reels');

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-surface-border">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo -> Home */}
        <Link
          to="/"
          onClick={closeMenu}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          aria-label={t.nav.logoHomeAria}
        >
          <HospitalLogo variant="light" />
        </Link>

        {/* Desktop Center Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label={t.nav.mainNavAria}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `relative py-2 text-sm font-semibold transition-colors ${
                isActive ? 'text-primary' : 'text-ink-muted hover:text-ink'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {t.nav.home}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-primary" />
                )}
              </>
            )}
          </NavLink>

          <Link
            to="/about"
            className={`relative py-2 text-sm font-semibold transition-colors ${
              isAboutActive ? 'text-primary' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t.nav.aboutUs}
            {isAboutActive && (
              <span className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-primary" />
            )}
          </Link>
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => openAppointmentModal('')}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Calendar className="h-4 w-4" />
            <span>{t.nav.bookAppointment}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-surface-border p-2 text-ink hover:bg-surface-tint transition"
          aria-expanded={mobileMenuOpen}
          aria-label={t.nav.toggleMenuAria}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-border bg-white shadow-card">
          <nav className="flex flex-col px-4 py-4 space-y-1" aria-label={t.nav.mobileNavAria}>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  isActive ? 'bg-primary-light text-primary' : 'text-ink-muted hover:bg-slate-50'
                }`
              }
            >
              {t.nav.home}
            </NavLink>
            <Link
              to="/about"
              onClick={closeMenu}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                isAboutActive ? 'bg-primary-light text-primary' : 'text-ink-muted hover:bg-slate-50'
              }`}
            >
              {t.nav.aboutUs}
            </Link>
            <Link
              to="/#facilities"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-slate-50 transition"
            >
              {t.nav.medicalFacilities}
            </Link>
            <Link
              to="/#departments"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-slate-50 transition"
            >
              {t.nav.departments}
            </Link>
            <Link
              to="/insurance"
              onClick={closeMenu}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                location.pathname === '/insurance'
                  ? 'bg-primary-light text-primary'
                  : 'text-ink-muted hover:bg-slate-50'
              }`}
            >
              {t.nav.cashlessInsuranceTpa}
            </Link>
            <Link
              to="/reels"
              onClick={closeMenu}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                location.pathname === '/reels'
                  ? 'bg-primary-light text-primary'
                  : 'text-ink-muted hover:bg-slate-50'
              }`}
            >
              {t.nav.instagramReels}
            </Link>

            <div className="pt-3 mt-2 border-t border-surface-border flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openAppointmentModal('');
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition"
              >
                <Calendar className="h-4 w-4" />
                <span>{t.nav.bookAppointment}</span>
              </button>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition"
              >
                <Phone className="h-4 w-4" />
                <span>
                  {t.nav.emergencyPrefix} {HOSPITAL_INFO.emergencyHelpline}
                </span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
