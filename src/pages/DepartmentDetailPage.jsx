import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Phone, ArrowRight } from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data/siteData';
import { useAppointment } from '../context/AppointmentContext';
import { useLanguage } from '../context/LanguageContext';
import EmergencyMapBand from '../components/EmergencyMapBand';

const BANNER_BG = {
  blue: 'bg-primary',
  orange: 'bg-accent',
  navy: 'bg-navy',
};

export default function DepartmentDetailPage() {
  const { slug } = useParams();
  const { openAppointmentModal } = useAppointment();
  const { t } = useLanguage();
  const department = DEPARTMENTS.find((d) => d.slug === slug);

  if (!department) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-ink">{t.departmentDetail.notFoundTitle}</h1>
        <p className="mt-2 text-sm text-ink-muted">{t.departmentDetail.notFoundDesc}</p>
        <Link
          to="/#departments"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.departmentDetail.backToAll}
        </Link>
      </div>
    );
  }

  const localized = t.departments.items[department.slug] || {};
  const name = localized.name || department.name;
  const subtitle = localized.subtitle || department.subtitle;
  const credentials = localized.credentials || department.credentials;
  const description = localized.description || department.description;
  const highlights = localized.highlights || department.highlights;

  const related = DEPARTMENTS.filter((d) => d.slug !== department.slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Department Header Banner */}
      <section className={`${BANNER_BG[department.headerColor]} text-white py-12 sm:py-16`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/#departments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.departmentDetail.allDepartments}</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-2">
                {t.departmentDetail.departmentLabel} {department.number}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{name}</h1>
              <p className="mt-2 text-base sm:text-lg font-semibold text-white/95">{subtitle}</p>
              <p className="mt-1 text-xs sm:text-sm text-white/80">{credentials}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openAppointmentModal(department.slug)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink shadow-sm hover:bg-slate-50 transition"
              >
                <Calendar className="h-4 w-4 text-primary" />
                <span>{t.departmentDetail.bookAppointment}</span>
              </button>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
                className="inline-flex items-center gap-2 rounded-full bg-navy/35 border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-navy/50 transition"
              >
                <Phone className="h-4 w-4" />
                <span>{HOSPITAL_INFO.emergencyHelpline}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-ink mb-3">
                {t.departmentDetail.overview}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                {description} {t.departmentDetail.overviewExtra(name)}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-ink mb-4">
                {t.departmentDetail.keyCareAreas}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-surface-tint border border-surface-border p-4 text-sm text-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="rounded-2xl bg-surface-tint border border-surface-border p-6 h-fit space-y-4">
            <h3 className="text-base font-bold text-ink">{t.departmentDetail.needConsultation}</h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {t.departmentDetail.needConsultationDesc}
            </p>
            <div className="rounded-xl bg-white border border-surface-border p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-subtle">
                {t.departmentDetail.appointmentDesk}
              </p>
              <a
                href={`tel:${HOSPITAL_INFO.appointmentDesk}`}
                className="text-xl font-extrabold text-accent hover:underline"
              >
                {HOSPITAL_INFO.appointmentDesk}
              </a>
            </div>
            <button
              type="button"
              onClick={() => openAppointmentModal(department.slug)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition"
            >
              <Calendar className="h-4 w-4" />
              <span>{t.departmentDetail.requestVisit}</span>
            </button>
          </aside>
        </div>

        {/* Other Departments */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-14 pt-10 border-t border-surface-border">
          <h2 className="text-lg font-extrabold text-ink mb-5">
            {t.departmentDetail.otherDepartments}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((dept) => {
              const relLocalized = t.departments.items[dept.slug] || {};
              return (
                <Link
                  key={dept.slug}
                  to={`/departments/${dept.slug}`}
                  className="group rounded-2xl border border-surface-border bg-white p-5 shadow-soft hover:shadow-card transition"
                >
                  <p className="text-[11px] font-bold text-accent mb-1">{dept.number}</p>
                  <h3 className="text-sm font-bold text-ink">{relLocalized.name || dept.name}</h3>
                  <p className="text-xs text-primary font-semibold mt-0.5">
                    {relLocalized.subtitle || dept.subtitle}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-ink-muted group-hover:text-primary transition">
                    {t.departmentDetail.explore} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <EmergencyMapBand />
    </div>
  );
}
