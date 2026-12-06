import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Send,
  RotateCcw,
  Minus,
  Plus,
} from 'lucide-react'

export default function LeadFormSection({ t, lang, prefill }) {
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [submittedRef, setSubmittedRef] = useState(null)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    propertyTypeIndex: 0,
    cityAddress: '',
    units: '4',
    annualRent: '',
    askingPrice: '',
    ownerName: '',
    email: '',
    phone: '',
    contactMethodIndex: 0,
    notes: '',
    consent: false,
  })

  // Apply pre-filled numbers when user clicks from the Estimator
  useEffect(() => {
    if (prefill) {
      setFormData((prev) => ({
        ...prev,
        units: prefill.units || prev.units,
        annualRent: prefill.annualRent ? `€ ${Number(prefill.annualRent).toLocaleString('nl-NL')}` : prev.annualRent,
      }))
      setSubmittedRef(null)
      setStep(1)
    }
  }, [prefill])

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const adjustUnits = (delta) => {
    const current = parseInt(formData.units, 10) || 1
    const next = Math.max(1, Math.min(200, current + delta))
    updateField('units', String(next))
  }

  const validateStep1 = () => {
    const newErrors = {}
    if (!formData.cityAddress.trim()) {
      newErrors.cityAddress = t.leadForm.errors.cityRequired
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors = {}
    if (!formData.ownerName.trim()) {
      newErrors.ownerName = t.leadForm.errors.nameRequired
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = t.leadForm.errors.emailInvalid
    }
    if (formData.phone.trim().length < 6) {
      newErrors.phone = t.leadForm.errors.phoneRequired
    }
    if (!formData.consent) {
      newErrors.consent = t.leadForm.errors.consentRequired
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateStep2()) return

    setSubmitting(true)
    setTimeout(() => {
      const refCode = `HB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
      setSubmitting(false)
      setSubmittedRef(refCode)
    }, 850)
  }

  const handleReset = () => {
    setSubmittedRef(null)
    setStep(1)
    setErrors({})
    setFormData({
      propertyTypeIndex: 0,
      cityAddress: '',
      units: '4',
      annualRent: '',
      askingPrice: '',
      ownerName: '',
      email: '',
      phone: '',
      contactMethodIndex: 0,
      notes: '',
      consent: false,
    })
  }

  const propertyTypeLabel = t.leadForm.fields.propertyTypes[formData.propertyTypeIndex]
  const contactMethodLabel = t.leadForm.fields.contactMethods[formData.contactMethodIndex]

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Huurbaken ${submittedRef} — ${formData.cityAddress} (${formData.units} units)`
    )
    const body = encodeURIComponent(
      [
        `Reference: ${submittedRef}`,
        `Language: ${lang.toUpperCase()}`,
        `Property Type: ${propertyTypeLabel}`,
        `Location: ${formData.cityAddress}`,
        `Tenanted Units: ${formData.units}`,
        `Annual Rent: ${formData.annualRent || '-'}`,
        `Target Price: ${formData.askingPrice || '-'}`,
        ``,
        `Owner Name: ${formData.ownerName}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Preferred Contact: ${contactMethodLabel}`,
        `Notes: ${formData.notes || '-'}`,
      ].join('\n')
    )
    return `mailto:${t.leadForm.officeEmail}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact-form" className="py-20 sm:py-28 bg-[#F7F5F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Trust & Office Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="inline-block font-mono-num text-xs font-semibold uppercase tracking-[0.2em] text-[#D98A2B] mb-3">
                {t.leadForm.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2B26] leading-tight">
                {t.leadForm.title}
              </h2>
              <p className="mt-4 text-base text-[#52605C] leading-relaxed">
                {t.leadForm.subtitle}
              </p>
            </div>

            <ul className="space-y-3.5">
              {t.leadForm.guarantees.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#131C1A]">
                  <ShieldCheck className="w-5 h-5 text-[#D98A2B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Acquisitions Desk Contact Card */}
            <div className="bg-[#0B2B26] text-[#F7F5F0] rounded-3xl p-6 sm:p-7 border border-[#1E5248] shadow-[0_20px_45px_rgba(11,43,38,0.18)] space-y-4">
              <div className="text-xs font-mono-num uppercase tracking-widest text-[#F2B863]">
                {t.leadForm.officeCardTitle}
              </div>
              <div className="flex items-start gap-3 text-sm text-[#D6E1DD]">
                <MapPin className="w-4 h-4 text-[#F2B863] shrink-0 mt-1" />
                <span>{t.leadForm.officeAddress}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#D6E1DD]">
                <Mail className="w-4 h-4 text-[#F2B863] shrink-0" />
                <a
                  href={`mailto:${t.leadForm.officeEmail}`}
                  className="hover:text-[#F2B863] transition-colors"
                >
                  {t.leadForm.officeEmail}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#D6E1DD]">
                <Phone className="w-4 h-4 text-[#F2B863] shrink-0" />
                <a
                  href="tel:+31208943120"
                  className="hover:text-[#F2B863] transition-colors font-mono-num"
                >
                  {t.leadForm.officePhone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive 2-Step Lead Capture Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E3E6E1] shadow-[0_28px_65px_rgba(11,43,38,0.08)]"
          >
            {!submittedRef ? (
              <>
                {/* Step Indicator Header */}
                <div className="flex items-center gap-3 mb-8 pb-5 border-b border-[#EFECE4]">
                  {[1, 2].map((num) => {
                    const active = step === num
                    const completed = step > num
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => {
                          if (num === 1 || (num === 2 && validateStep1())) setStep(num)
                        }}
                        className={`flex-1 text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0B2B26] text-white border-[#0B2B26]'
                            : completed
                            ? 'bg-[#F7F5F0] text-[#0B2B26] border-[#D98A2B]/60'
                            : 'bg-[#F7F5F0]/60 text-[#6B7873] border-[#E3E6E1]'
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-bold flex items-center justify-between gap-2">
                          <span>
                            {num === 1 ? t.leadForm.step1Label : t.leadForm.step2Label}
                          </span>
                          {completed && <CheckCircle2 className="w-4 h-4 text-[#D98A2B]" />}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <AnimatePresence mode="wait">
                    {step === 1 ? (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        {/* Property Type Pills */}
                        <div>
                          <label className="block text-sm font-semibold text-[#0B2B26] mb-2.5">
                            {t.leadForm.fields.propertyType}
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {t.leadForm.fields.propertyTypes.map((typeLabel, idx) => {
                              const selected = formData.propertyTypeIndex === idx
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => updateField('propertyTypeIndex', idx)}
                                  className={`text-left px-4 py-3 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                                    selected
                                      ? 'bg-[#0B2B26] text-[#F2B863] border-[#0B2B26] shadow-sm'
                                      : 'bg-[#F7F5F0] text-[#2A3734] border-[#E3E6E1] hover:border-[#0B2B26]/40'
                                  }`}
                                >
                                  {typeLabel}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        {/* City / Street Address */}
                        <div>
                          <label
                            htmlFor="hb-city"
                            className="block text-sm font-semibold text-[#0B2B26] mb-2"
                          >
                            {t.leadForm.fields.cityAddress} *
                          </label>
                          <input
                            id="hb-city"
                            type="text"
                            value={formData.cityAddress}
                            onChange={(e) => updateField('cityAddress', e.target.value)}
                            placeholder={t.leadForm.fields.cityAddressPlaceholder}
                            className={`w-full px-4 py-3.5 rounded-xl bg-[#F7F5F0] border text-sm sm:text-base text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition ${
                              errors.cityAddress ? 'border-rose-500' : 'border-[#E3E6E1]'
                            }`}
                          />
                          {errors.cityAddress && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">
                              {errors.cityAddress}
                            </p>
                          )}
                        </div>

                        {/* Units + Rent */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="hb-units"
                              className="block text-sm font-semibold text-[#0B2B26] mb-2"
                            >
                              {t.leadForm.fields.units}
                            </label>
                            <div className="flex items-center bg-[#F7F5F0] border border-[#E3E6E1] rounded-xl overflow-hidden">
                              <button
                                type="button"
                                onClick={() => adjustUnits(-1)}
                                className="px-3.5 py-3.5 text-[#0B2B26] hover:bg-[#EAE5DA] transition cursor-pointer"
                                aria-label="Decrease units"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <input
                                id="hb-units"
                                type="number"
                                min="1"
                                value={formData.units}
                                onChange={(e) => updateField('units', e.target.value)}
                                className="w-full text-center bg-transparent font-mono-num font-bold text-[#0B2B26] focus:outline-none py-3"
                              />
                              <button
                                type="button"
                                onClick={() => adjustUnits(1)}
                                className="px-3.5 py-3.5 text-[#0B2B26] hover:bg-[#EAE5DA] transition cursor-pointer"
                                aria-label="Increase units"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="hb-rent"
                              className="block text-sm font-semibold text-[#0B2B26] mb-2"
                            >
                              {t.leadForm.fields.annualRent}
                            </label>
                            <input
                              id="hb-rent"
                              type="text"
                              value={formData.annualRent}
                              onChange={(e) => updateField('annualRent', e.target.value)}
                              placeholder={t.leadForm.fields.annualRentPlaceholder}
                              className="w-full px-4 py-3.5 rounded-xl bg-[#F7F5F0] border border-[#E3E6E1] text-sm sm:text-base text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition"
                            />
                          </div>
                        </div>

                        {/* Asking Price */}
                        <div>
                          <label
                            htmlFor="hb-price"
                            className="block text-sm font-semibold text-[#0B2B26] mb-2"
                          >
                            {t.leadForm.fields.askingPrice}
                          </label>
                          <input
                            id="hb-price"
                            type="text"
                            value={formData.askingPrice}
                            onChange={(e) => updateField('askingPrice', e.target.value)}
                            placeholder={t.leadForm.fields.askingPricePlaceholder}
                            className="w-full px-4 py-3.5 rounded-xl bg-[#F7F5F0] border border-[#E3E6E1] text-sm sm:text-base text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition"
                          />
                        </div>

                        <motion.button
                          type="button"
                          onClick={handleNextStep}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2B26] hover:bg-[#143D36] text-[#F2B863] font-bold text-base py-4 px-6 rounded-xl shadow-md transition-colors cursor-pointer"
                        >
                          <span>{t.leadForm.fields.nextStepBtn}</span>
                          <ArrowRight className="w-5 h-5" />
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div>
                          <label
                            htmlFor="hb-name"
                            className="block text-sm font-semibold text-[#0B2B26] mb-2"
                          >
                            {t.leadForm.fields.ownerName} *
                          </label>
                          <input
                            id="hb-name"
                            type="text"
                            value={formData.ownerName}
                            onChange={(e) => updateField('ownerName', e.target.value)}
                            placeholder={t.leadForm.fields.ownerNamePlaceholder}
                            className={`w-full px-4 py-3.5 rounded-xl bg-[#F7F5F0] border text-sm sm:text-base text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition ${
                              errors.ownerName ? 'border-rose-500' : 'border-[#E3E6E1]'
                            }`}
                          />
                          {errors.ownerName && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">
                              {errors.ownerName}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label
                              htmlFor="hb-email"
                              className="block text-sm font-semibold text-[#0B2B26] mb-2"
                            >
                              {t.leadForm.fields.email} *
                            </label>
                            <input
                              id="hb-email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => updateField('email', e.target.value)}
                              placeholder={t.leadForm.fields.emailPlaceholder}
                              className={`w-full px-4 py-3.5 rounded-xl bg-[#F7F5F0] border text-sm sm:text-base text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition ${
                                errors.email ? 'border-rose-500' : 'border-[#E3E6E1]'
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1.5 text-xs font-medium text-rose-600">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="hb-phone"
                              className="block text-sm font-semibold text-[#0B2B26] mb-2"
                            >
                              {t.leadForm.fields.phone} *
                            </label>
                            <input
                              id="hb-phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => updateField('phone', e.target.value)}
                              placeholder={t.leadForm.fields.phonePlaceholder}
                              className={`w-full px-4 py-3.5 rounded-xl bg-[#F7F5F0] border text-sm sm:text-base text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition ${
                                errors.phone ? 'border-rose-500' : 'border-[#E3E6E1]'
                              }`}
                            />
                            {errors.phone && (
                              <p className="mt-1.5 text-xs font-medium text-rose-600">
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Preferred Contact Method */}
                        <div>
                          <span className="block text-sm font-semibold text-[#0B2B26] mb-2">
                            {t.leadForm.fields.preferredContact}
                          </span>
                          <div className="flex flex-wrap gap-2.5">
                            {t.leadForm.fields.contactMethods.map((method, idx) => {
                              const selected = formData.contactMethodIndex === idx
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => updateField('contactMethodIndex', idx)}
                                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                                    selected
                                      ? 'bg-[#0B2B26] text-[#F2B863] border-[#0B2B26]'
                                      : 'bg-[#F7F5F0] text-[#52605C] border-[#E3E6E1]'
                                  }`}
                                >
                                  {method}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        {/* Notes */}
                        <div>
                          <label
                            htmlFor="hb-notes"
                            className="block text-sm font-semibold text-[#0B2B26] mb-2"
                          >
                            {t.leadForm.fields.notes}
                          </label>
                          <textarea
                            id="hb-notes"
                            rows={3}
                            value={formData.notes}
                            onChange={(e) => updateField('notes', e.target.value)}
                            placeholder={t.leadForm.fields.notesPlaceholder}
                            className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E3E6E1] text-sm text-[#131C1A] placeholder:text-[#828F8A] focus:outline-none focus:ring-2 focus:ring-[#D98A2B]/50 transition"
                          />
                        </div>

                        {/* GDPR Consent */}
                        <div>
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.consent}
                              onChange={(e) => updateField('consent', e.target.checked)}
                              className="mt-1 w-4 h-4 accent-[#0B2B26] rounded cursor-pointer"
                            />
                            <span className="text-xs sm:text-sm text-[#52605C] leading-relaxed">
                              {t.leadForm.fields.consent}
                            </span>
                          </label>
                          {errors.consent && (
                            <p className="mt-1.5 text-xs font-medium text-rose-600">
                              {errors.consent}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#F7F5F0] hover:bg-[#EAE5DA] text-[#0B2B26] font-semibold text-sm border border-[#E3E6E1] transition cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>{t.leadForm.fields.backBtn}</span>
                          </button>

                          <motion.button
                            type="submit"
                            disabled={submitting}
                            whileHover={{ scale: submitting ? 1 : 1.01 }}
                            whileTap={{ scale: submitting ? 1 : 0.99 }}
                            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#D98A2B] hover:bg-[#e59838] disabled:opacity-70 text-[#0B2B26] font-bold text-base py-4 px-6 rounded-xl shadow-[0_12px_28px_rgba(217,138,43,0.3)] transition cursor-pointer"
                          >
                            <Send className="w-4 h-4" />
                            <span>
                              {submitting
                                ? t.leadForm.fields.submittingBtn
                                : t.leadForm.fields.submitBtn}
                            </span>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </>
            ) : (
              /* Confirmation State */
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="py-4"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.leadForm.success.badge}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2B26] leading-snug">
                  {t.leadForm.success.title.replace('{name}', formData.ownerName)}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#52605C] leading-relaxed">
                  {t.leadForm.success.subtitle
                    .replace('{city}', formData.cityAddress)
                    .replace('{method}', contactMethodLabel.toLowerCase())}
                </p>

                <div className="mt-6 p-5 rounded-2xl bg-[#F7F5F0] border border-[#E3E6E1] space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E3E6E1] pb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#52605C]">
                      {t.leadForm.success.refLabel}
                    </span>
                    <span className="font-mono-num text-sm font-bold text-[#0B2B26] bg-white px-3 py-1 rounded-lg border border-[#E3E6E1]">
                      {submittedRef}
                    </span>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0B2B26] pt-1">
                    {t.leadForm.success.summaryTitle}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2A3734]">
                    <div>
                      <span className="text-[#6B7873]">Type:</span> {propertyTypeLabel}
                    </div>
                    <div>
                      <span className="text-[#6B7873]">Location:</span> {formData.cityAddress}
                    </div>
                    <div>
                      <span className="text-[#6B7873]">Units:</span> {formData.units}
                    </div>
                    <div>
                      <span className="text-[#6B7873]">Contact:</span> {formData.phone}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#EFECE4]">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B2B26] text-[#F2B863] font-semibold text-sm hover:bg-[#143D36] transition"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{t.leadForm.success.mailtoBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7F5F0] text-[#0B2B26] font-semibold text-sm border border-[#E3E6E1] hover:bg-[#EAE5DA] transition cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.leadForm.success.resetBtn}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
