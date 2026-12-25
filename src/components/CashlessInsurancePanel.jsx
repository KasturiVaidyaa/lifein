import { ShieldCheck, Phone, ArrowLeft, Headphones } from 'lucide-react';
import { HOSPITAL_INFO, INSURANCE_PARTNERS } from '../data/siteData';
import { useAppointment } from '../context/AppointmentContext';

export default function CashlessInsurancePanel({ onBack }) {
  const { openAppointmentModal } = useAppointment();

  return (
    <div className="rounded-2xl bg-white border-2 border-primary p-5 sm:p-8 shadow-card">
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-surface-border">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary border border-blue-100">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-ink">
              Cashless Insurance &amp; TPA Desk
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-ink-muted max-w-xl">
              Empanelled health insurance companies and Third Party Administrators (TPAs) supported
              at Lifein Hospital.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={`tel:${HOSPITAL_INFO.tpaDesk}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-light border border-blue-200 px-4 py-2 text-xs font-semibold text-primary hover:bg-blue-100 transition"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>TPA Desk: {HOSPITAL_INFO.tpaDesk}</span>
          </a>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-soft transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
          )}
        </div>
      </div>

      {/* Subheader */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-6 pb-4">
        <h4 className="text-sm font-bold text-ink">Empanelled Insurance Companies &amp; TPAs</h4>
        <span className="text-xs font-semibold text-primary">
          18 Partners • All Cashless Facilities Available
        </span>
      </div>

      {/* 3 × 6 Grid of 18 Partners */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {INSURANCE_PARTNERS.map((partner) => (
          <div
            key={partner}
            className="flex items-center gap-2.5 rounded-xl border border-surface-border bg-slate-50/70 px-4 py-3 transition hover:border-primary/40 hover:bg-primary-light/40"
          >
            <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
            <span className="text-xs sm:text-[13px] font-medium text-ink">{partner}</span>
          </div>
        ))}
      </div>

      {/* Bottom Documents Required Bar */}
      <div className="mt-7 pt-5 border-t border-surface-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">
            Documents Required for Cashless Admission
          </p>
          <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
            Patient&apos;s Aadhaar Card / Photo ID • Health Insurance Policy Copy or E-Card •
            Doctor&apos;s Admission Advice &amp; Previous Investigation Reports
          </p>
        </div>

        <button
          type="button"
          onClick={() => openAppointmentModal('Cashless Insurance / TPA Enquiry')}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-primary-dark transition shrink-0"
        >
          <Headphones className="h-4 w-4" />
          <span>Enquire at Desk</span>
        </button>
      </div>
    </div>
  );
}
