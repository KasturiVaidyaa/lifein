import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Phone,
  Sparkles,
  ScanLine,
  Waves,
  Droplet,
  PlusCircle,
  Stethoscope,
  Bone,
  HeartPulse,
  Brain,
  Ambulance,
  Droplets,
  Scissors,
  Activity,
  FlaskConical,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  HERO_QUICK_LINKS,
  FACILITIES,
  DEPARTMENTS,
  GOVT_SCHEMES,
} from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { useAppointment } from '../context/AppointmentContext';
import CashlessInsurancePanel from '../components/CashlessInsurancePanel';
import EmergencyMapBand from '../components/EmergencyMapBand';

function FacilityIcon({ name, accent }) {
  const colorClass =
    accent === 'orange' ? 'text-accent' : accent === 'navy' ? 'text-navy' : 'text-primary';
  const cls = `h-5 w-5 ${colorClass}`;

  switch (name) {
    case 'monitor':
      return <Activity className={cls} />;
    case 'emergency':
      return <Sparkles className={cls} />;
    case 'xray':
      return <ScanLine className={cls} />;
    case 'waves':
      return <Waves className={cls} />;
    case 'droplet':
      return <Droplet className={cls} />;
    case 'plus':
    default:
      return <PlusCircle className={cls} />;
  }
}

function DepartmentIcon({ name }) {
  const cls = 'h-4 w-4 text-white shrink-0';
  switch (name) {
    case 'stethoscope':
      return <Stethoscope className={cls} />;
    case 'bone':
      return <Bone className={cls} />;
    case 'heart':
      return <HeartPulse className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'ambulance':
      return <Ambulance className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'scissors':
      return <Scissors className={cls} />;
    case 'scan':
      return <ScanLine className={cls} />;
    case 'activity':
      return <Activity className={cls} />;
    case 'flask':
    default:
      return <FlaskConical className={cls} />;
  }
}

const HEADER_BG = {
  blue: 'bg-primary',
  orange: 'bg-accent',
  navy: 'bg-navy',
};

const FACILITY_TOP_BAR = {
  blue: 'bg-primary',
  orange: 'bg-accent',
  navy: 'bg-navy',
};

export default function HomePage() {
  const { t } = useLanguage();
  const { openAppointmentModal } = useAppointment();
  const [showInsuranceDetails, setShowInsuranceDetails] = useState(false);

  return (
    <div className="bg-white">
      {/* ======================= HERO SECTION ======================= */}
      <section className="relative overflow-hidden bg-white border-b border-surface-border">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[68%] lg:w-[62%]">
          <img
            src="/images/hero-doctor.jpg"
            alt={t.hero.doctorImageAlt}
            className="h-full w-full object-cover object-right md:object-center opacity-25 md:opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10 md:via-white/60 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-3">
              {t.hero.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.18] text-ink">
              {t.hero.titleStart}{' '}
              <span className="text-primary">{t.hero.titleBlue}</span>{' '}
              <span className="text-accent">{t.hero.titleOrange}</span>
            </h1>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-md">
              {t.hero.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openAppointmentModal('')}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark"
              >
                <Calendar className="h-4 w-4" />
                <span>{t.hero.bookAppointment}</span>
              </button>

              <Link
                to="/#departments"
                className="inline-flex items-center gap-2 rounded-full border border-accent bg-white/90 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-accent-peach"
              >
                <span>{t.hero.exploreDepartments}</span>
                <ArrowDown className="h-4 w-4 text-accent" />
              </Link>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 44"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-9 text-slate-200/80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 28 H560 L578 28 L590 10 L604 38 L616 18 L628 28 H1440"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </section>

      {/* ======================= QUICK ACTION PILL STRIP ======================= */}
      <div className="bg-white border-b border-surface-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {HERO_QUICK_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-white px-4 py-2 text-xs font-semibold text-ink shadow-soft transition hover:border-primary hover:text-primary"
              >
                <span>{t.hero.quickLinks[item.to] || item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
              </Link>
            ))}

            <button
              type="button"
              onClick={() => openAppointmentModal('')}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-accent-hover"
            >
              <span>{t.hero.bookVisit}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ======================= 24x7 EMERGENCY BANNER ======================= */}
      <section id="emergency" className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {t.emergency.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-blue-100">{t.emergency.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="text-left md:text-right">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-100">
                {t.emergency.helpline}
              </span>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-white hover:text-orange-200 transition-colors"
              >
                {HOSPITAL_INFO.emergencyHelpline}
              </a>
            </div>
            <a
              href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-hover"
            >
              <Phone className="h-4 w-4" />
              <span>{t.emergency.callNow}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ======================= SECTION 01: FACILITIES ======================= */}
      <section id="facilities" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="eyebrow-line" />
                <span className="text-[11px] font-bold text-ink-subtle">01</span>
              </div>
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
                {t.facilities.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm md:text-right">
              {t.facilities.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-surface-border">
            {FACILITIES.map((facility, idx) => (
              <div
                key={facility.id}
                className={`relative pt-5 pb-4 px-3 sm:px-4 border-b lg:border-b-0 border-surface-border ${
                  idx > 0 ? 'lg:border-l' : ''
                } ${idx % 2 === 1 ? 'border-l sm:border-l-0' : ''} ${
                  idx % 3 !== 0 ? 'sm:border-l' : ''
                }`}
              >
                <span
                  className={`absolute top-0 left-3 sm:left-4 h-[3px] w-10 rounded-full ${
                    FACILITY_TOP_BAR[facility.accent]
                  }`}
                />
                <div className="mb-3">
                  <FacilityIcon name={facility.icon} accent={facility.accent} />
                </div>
                <h3
                  className={`text-xs sm:text-[13px] font-bold leading-snug ${
                    facility.isPlaceholder ? 'text-ink-muted' : 'text-ink'
                  }`}
                >
                  {t.facilities.items[facility.id] || facility.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= SECTION 02: DEPARTMENTS ======================= */}
      <section id="departments" className="bg-surface-tint py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="eyebrow-line" />
                <span className="text-[11px] font-bold text-ink-subtle">02</span>
              </div>
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
                {t.departments.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm md:text-right">
              {t.departments.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEPARTMENTS.map((dept) => {
              const localized = t.departments.items[dept.slug] || {};
              const name = localized.name || dept.name;
              const subtitle = localized.subtitle || dept.subtitle;
              const credentials = localized.credentials || dept.credentials;
              const description = localized.description || dept.description;

              return (
                <article
                  key={dept.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-surface-border shadow-soft transition hover:shadow-card"
                >
                  <div
                    className={`flex items-center gap-2.5 px-5 py-3 text-white ${
                      HEADER_BG[dept.headerColor]
                    }`}
                  >
                    <DepartmentIcon name={dept.icon} />
                    <h3 className="text-xs font-bold uppercase tracking-wider">{name}</h3>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h4 className="text-[15px] font-bold text-primary">{subtitle}</h4>
                    <p className="mt-1 text-[11px] font-medium text-ink-subtle">{credentials}</p>
                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-ink-muted flex-1">
                      {description}
                    </p>

                    <div className="mt-5 pt-3 border-t border-surface-border/70 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-ink-subtle">{dept.number}</span>
                      <Link
                        to={`/departments/${dept.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark transition group-hover:translate-x-0.5"
                      >
                        <span>{t.departments.explore}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================= SECTION 03: GOVT. HEALTH SCHEMES ======================= */}
      <section id="schemes" className="bg-accent-peach py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-accent-peachBorder border-t-4 border-t-accent p-6 sm:p-9 shadow-card">
            <div className="flex items-center gap-2 text-xs font-bold text-ink-subtle mb-2">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <span>03</span>
            </div>

            <h2 className="text-xl sm:text-[26px] font-extrabold tracking-tight text-ink leading-snug">
              {t.schemes.titlePrefix}{' '}
              <span className="block sm:inline text-accent underline decoration-accent/40 decoration-2 underline-offset-4">
                {t.schemes.titleAccent}
              </span>
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-ink-muted leading-relaxed max-w-2xl">
              {t.schemes.subtitle}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GOVT_SCHEMES.map((scheme) => {
                const isBlue = scheme.theme === 'blue';
                return (
                  <div
                    key={scheme.id}
                    className={`flex items-start gap-3.5 rounded-xl border p-4 sm:p-5 ${
                      isBlue
                        ? 'bg-primary-light/60 border-blue-200'
                        : 'bg-accent-peach/65 border-accent-peachBorder'
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white ${
                        isBlue ? 'bg-primary' : 'bg-accent'
                      }`}
                    >
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-ink">{scheme.code}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {t.schemes.items[scheme.id] || scheme.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ======================= SECTION 04: COMPLETE CARE ======================= */}
      <section id="complete-care" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="eyebrow-line" />
                <span className="text-[11px] font-bold text-ink-subtle">04</span>
              </div>
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
                {t.completeCare.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm md:text-right">
              {t.completeCare.subtitle}
            </p>
          </div>

          {showInsuranceDetails ? (
            <CashlessInsurancePanel onBack={() => setShowInsuranceDetails(false)} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 01: Cashless Insurance Support */}
              <article className="flex flex-col rounded-2xl bg-white border-2 border-primary/80 p-6 shadow-soft transition hover:shadow-card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold text-ink-subtle">01</span>
                </div>
                <h3 className="text-base font-bold text-ink">{t.completeCare.card1Title}</h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-ink-muted flex-1">
                  {t.completeCare.card1Desc}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowInsuranceDetails(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark transition"
                  >
                    <span>{t.completeCare.viewInsurance}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    to="/insurance"
                    className="text-[11px] font-medium text-ink-subtle hover:text-primary transition"
                  >
                    {t.completeCare.fullPage}
                  </Link>
                </div>
              </article>

              {/* Card 02: 24x7 Emergency Support */}
              <article className="flex flex-col rounded-2xl bg-primary text-white p-6 shadow-card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold text-blue-100">02</span>
                </div>
                <h3 className="text-base font-bold text-white">{t.completeCare.card2Title}</h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-blue-100 flex-1">
                  {t.completeCare.card2Desc}
                </p>
                <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-orange-200 transition"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{HOSPITAL_INFO.emergencyHelpline}</span>
                  </a>
                  <a
                    href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
                    className="text-xs font-semibold text-white underline-offset-2 hover:underline"
                  >
                    {t.emergency.callNow}
                  </a>
                </div>
              </article>

              {/* Card 03: Government Healthcare Support */}
              <article className="flex flex-col rounded-2xl bg-accent-peach border border-accent-peachBorder p-6 shadow-soft">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-accent border border-accent-peachBorder">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold text-accent/80">03</span>
                </div>
                <h3 className="text-base font-bold text-ink">{t.completeCare.card3Title}</h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-ink-muted flex-1">
                  {t.completeCare.card3Desc}
                </p>
              </article>
            </div>
          )}
        </div>
      </section>

      {/* ======================= SCHEDULE YOUR CONSULTATION ======================= */}
      <section className="bg-surface-tint border-y border-surface-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-9 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
              {t.schedule.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-ink-muted">{t.schedule.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="text-left md:text-right">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                {t.schedule.appointmentDesk}
              </span>
              <a
                href={`tel:${HOSPITAL_INFO.appointmentDesk}`}
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-accent hover:text-accent-hover transition"
              >
                {HOSPITAL_INFO.appointmentDesk}
              </a>
            </div>

            <button
              type="button"
              onClick={() => openAppointmentModal('')}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-hover"
            >
              <Calendar className="h-4 w-4" />
              <span>{t.schedule.bookAppointment}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ======================= SECTION 05: WE'RE HERE TO HELP ======================= */}
      <section id="contact" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="eyebrow-line" />
              <span className="text-[11px] font-bold text-ink-subtle">05</span>
            </div>
            <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-ink">
              {t.contact.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">{t.contact.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 pt-2 border-t border-surface-border">
            <div className="pt-6 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-ink-subtle">
                {t.contact.findUs}
              </p>
              <h3 className="text-base font-bold text-ink">{t.brand.name}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-ink-muted max-w-sm">
                {t.brand.address}.
              </p>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-primary hover:underline"
              >
                <MapPin className="h-4 w-4" />
                <span>{t.contact.getDirections}</span>
              </a>
            </div>

            <div className="pt-6 space-y-5 md:border-l md:border-surface-border md:pl-12">
              <p className="text-[10px] font-bold uppercase tracking-widest text-ink-subtle">
                {t.contact.contact}
              </p>

              <div>
                <p className="text-xs text-ink-subtle mb-1.5">{t.contact.hospitalEnquiries}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:text-base font-bold text-ink">
                  {HOSPITAL_INFO.enquiryPhones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="hover:text-primary transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-ink-subtle mb-1">{t.contact.appointmentDesk}</p>
                <a
                  href={`tel:${HOSPITAL_INFO.appointmentDesk}`}
                  className="text-lg sm:text-xl font-extrabold text-accent hover:text-accent-hover transition-colors"
                >
                  {HOSPITAL_INFO.appointmentDesk}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmergencyMapBand />
    </div>
  );
}
