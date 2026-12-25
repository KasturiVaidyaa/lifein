import { useEffect, useState } from 'react';
import { X, Calendar, Phone, CheckCircle2 } from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data/siteData';
import { useAppointment } from '../context/AppointmentContext';
import { useLanguage } from '../context/LanguageContext';

export default function AppointmentModal() {
  const { isOpen, defaultDepartment, closeAppointmentModal } = useAppointment();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: defaultDepartment || '',
    preferredDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        department: defaultDepartment || '',
      }));
      setSubmitted(false);
    }
  }, [isOpen, defaultDepartment]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeAppointmentModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, closeAppointmentModal]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={closeAppointmentModal}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-surface-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-primary px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-5 w-5" />
            <div>
              <h2 id="appointment-modal-title" className="text-base font-bold">
                {t.modal.title}
              </h2>
              <p className="text-xs text-blue-100">{t.modal.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAppointmentModal}
            className="rounded-lg p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition"
            aria-label={t.modal.closeAria}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink">{t.modal.submittedTitle}</h3>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {t.modal.submittedPrefix}{' '}
                  <span className="font-semibold text-ink">{formData.name}</span>
                  {t.modal.submittedSuffix}
                </p>
              </div>
              <a
                href={`tel:${HOSPITAL_INFO.appointmentDesk}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition"
              >
                <Phone className="h-4 w-4" />
                <span>
                  {t.modal.callDeskPrefix} {HOSPITAL_INFO.appointmentDesk}
                </span>
              </a>
              <div>
                <button
                  type="button"
                  onClick={closeAppointmentModal}
                  className="text-xs font-semibold text-ink-muted hover:text-ink underline"
                >
                  {t.modal.closeWindow}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="rounded-xl bg-surface-tint border border-surface-border px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                    {t.modal.directDeskLabel}
                  </p>
                  <p className="text-sm font-bold text-accent">{HOSPITAL_INFO.appointmentDesk}</p>
                </div>
                <a
                  href={`tel:${HOSPITAL_INFO.appointmentDesk}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover transition shrink-0"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {t.modal.callNow}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="appt-name" className="block text-xs font-semibold text-ink mb-1">
                    {t.modal.patientName}
                  </label>
                  <input
                    id="appt-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.modal.patientNamePlaceholder}
                    className="w-full rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="appt-phone" className="block text-xs font-semibold text-ink mb-1">
                    {t.modal.phoneNumber}
                  </label>
                  <input
                    id="appt-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.modal.phonePlaceholder}
                    className="w-full rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-department"
                    className="block text-xs font-semibold text-ink mb-1"
                  >
                    {t.modal.department}
                  </label>
                  <select
                    id="appt-department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-surface-border bg-white px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">{t.modal.generalEnquiry}</option>
                    <option value="insurance-enquiry">{t.modal.insuranceEnquiryOption}</option>
                    {DEPARTMENTS.map((dept) => {
                      const localizedDept = t.departments.items[dept.slug];
                      return (
                        <option key={dept.slug} value={dept.slug}>
                          {localizedDept ? localizedDept.name : dept.name}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div>
                  <label htmlFor="appt-date" className="block text-xs font-semibold text-ink mb-1">
                    {t.modal.preferredDate}
                  </label>
                  <input
                    id="appt-date"
                    name="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="appt-notes" className="block text-xs font-semibold text-ink mb-1">
                  {t.modal.briefReason}
                </label>
                <textarea
                  id="appt-notes"
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={t.modal.briefReasonPlaceholder}
                  className="w-full rounded-lg border border-surface-border px-3.5 py-2 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={closeAppointmentModal}
                  className="rounded-full border border-surface-border px-5 py-2.5 text-sm font-semibold text-ink-muted hover:bg-slate-50 transition"
                >
                  {t.modal.cancel}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{t.modal.submit}</span>
                </button>
              </div>
              <p className="text-[11px] text-ink-subtle text-center">
                {t.modal.disclaimerPrefix}{' '}
                <a
                  href={`tel:${HOSPITAL_INFO.emergencyHelpline}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {HOSPITAL_INFO.emergencyHelpline}
                </a>
                {t.modal.disclaimerSuffix}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
