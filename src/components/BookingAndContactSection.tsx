import { useEffect, useState, type FormEvent } from 'react';
import { Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildCallUrl,
  buildMapEmbedUrl,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { MagneticButton } from './MagneticButton';

export function BookingAndContactSection({ locale }: { locale: Locale }) {
  const booking = TRANSLATIONS[locale].booking;
  const contact = TRANSLATIONS[locale].contact;

  const [name, setName] = useState('');
  const [eventType, setEventType] = useState<string>(booking.fields.eventOptions[0]);
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setEventType(booking.fields.eventOptions[0]);
  }, [locale, booking.fields.eventOptions]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !eventType.trim()) {
      setErrorMsg(booking.validationError);
      return;
    }
    setErrorMsg('');

    const message =
      locale === 'ur'
        ? [
            'السلام علیکم ایونٹس بائے گفٹوریا!',
            `نام: ${name.trim()}`,
            `تقریب کی قسم: ${eventType}`,
            eventDate ? `تاریخ: ${eventDate}` : null,
            guestCount.trim() ? `مہمانوں کی تعداد: ${guestCount.trim()}` : null,
            area.trim() ? `فیصل آباد میں مقام: ${area.trim()}` : null,
            notes.trim() ? `تفصیلات: ${notes.trim()}` : null,
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Assalam-o-Alaikum Events By Giftoria!',
            `Name: ${name.trim()}`,
            `Event Type: ${eventType}`,
            eventDate ? `Preferred Date: ${eventDate}` : null,
            guestCount.trim() ? `Estimated Guests: ${guestCount.trim()}` : null,
            area.trim() ? `Area / Venue in Faisalabad: ${area.trim()}` : null,
            notes.trim() ? `Notes: ${notes.trim()}` : null,
          ]
            .filter(Boolean)
            .join('\n');

    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputClass =
    'w-full bg-[#171215] border border-[#E3C98F]/25 px-4 py-3.5 text-sm sm:text-base text-[#F7EDE8] placeholder:text-[#F7EDE8]/38 focus:outline-none focus:border-[#E3C98F] transition-colors';

  const labelClass = 'block text-xs sm:text-sm tracking-wide text-[#E3C98F] mb-2';

  const formattedAddress =
    locale === 'ur' ? BUSINESS_CONFIG.addressUrdu : BUSINESS_CONFIG.address;
  const formattedCity = locale === 'ur' ? BUSINESS_CONFIG.cityUrdu : BUSINESS_CONFIG.city;
  const formattedHours = locale === 'ur' ? BUSINESS_CONFIG.hoursUrdu : BUSINESS_CONFIG.hours;

  return (
    <>
      {/* SECTION 13: INLINE TWO-COLUMN BOOKING FORM */}
      <section
        id="booking"
        className="relative w-full bg-[#0E0B0D] text-[#F7EDE8] py-20 sm:py-28 lg:py-32"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#E3C98F] mb-3">
              {booking.sectionNumber}
            </p>
            <h2
              className={`text-balance text-[#F7EDE8] mb-4 ${
                locale === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.65]'
                  : 'font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]'
              }`}
            >
              {booking.heading}{' '}
              <span className={locale === 'en' ? 'italic text-champagne-foil' : 'text-[#E3C98F]'}>
                {booking.headingItalic}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#F7EDE8]/76 leading-relaxed">
              {booking.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="champagne-glass p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Column 1 Fields */}
              <div className="space-y-6">
                <div>
                  <label htmlFor="booking-name" className={labelClass}>
                    {booking.fields.name}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={booking.fields.namePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-type" className={labelClass}>
                    {booking.fields.eventType}
                  </label>
                  <select
                    id="booking-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className={inputClass}
                  >
                    {booking.fields.eventOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#171215] text-[#F7EDE8]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-date" className={labelClass}>
                      {booking.fields.date}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className={`${inputClass} [color-scheme:dark]`}
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-guests" className={labelClass}>
                      {booking.fields.guestCount}
                    </label>
                    <input
                      id="booking-guests"
                      type="text"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      placeholder={booking.fields.guestPlaceholder}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Column 2 Fields */}
              <div className="space-y-6 flex flex-col justify-between">
                <div>
                  <label htmlFor="booking-area" className={labelClass}>
                    {booking.fields.area}
                  </label>
                  <input
                    id="booking-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={booking.fields.areaPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div className="flex-1 flex flex-col">
                  <label htmlFor="booking-notes" className={labelClass}>
                    {booking.fields.notes}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={booking.fields.notesPlaceholder}
                    className={`${inputClass} resize-y flex-1`}
                  />
                </div>
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="mt-5 text-sm text-[#F5A89A]">
                {errorMsg}
              </p>
            )}

            <div className="mt-8 pt-6 border-t border-[#E3C98F]/16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#F7EDE8]/60">
                {BUSINESS_CONFIG.name} · {formattedCity}
              </p>
              <MagneticButton type="submit" variant="champagne">
                {booking.submitBtn}
              </MagneticButton>
            </div>
          </form>
        </div>
      </section>

      {/* SECTION 14: CONTACT + FAISALABAD LOCATION MAP */}
      <section
        id="contact"
        className="relative w-full bg-[#151013] text-[#F7EDE8] py-20 sm:py-28 lg:py-32 border-t border-[#E3C98F]/16"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0E0B0D] border border-[#E3C98F]/22 p-7 sm:p-10">
            <div>
              <p className="text-xs sm:text-sm tracking-[0.2em] text-[#E3C98F] mb-3">
                {contact.sectionNumber}
              </p>
              <h2
                className={`text-balance text-[#F7EDE8] mb-8 ${
                  locale === 'ur'
                    ? 'font-urdu text-3xl sm:text-4xl leading-[1.65]'
                    : 'font-display text-3xl sm:text-4xl font-medium leading-[1.1]'
                }`}
              >
                {contact.heading}{' '}
                <span className={locale === 'en' ? 'italic text-[#E3C98F]' : 'text-[#E3C98F]'}>
                  {contact.headingItalic}
                </span>
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E3C98F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#E3C98F] mb-1">
                      {contact.addressLabel}
                    </p>
                    <p className="text-sm sm:text-base text-[#F7EDE8]/90">{formattedAddress}</p>
                    <p className="text-xs text-[#F7EDE8]/65 mt-0.5">{formattedCity}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#E3C98F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#E3C98F] mb-1">
                      {contact.hoursLabel}
                    </p>
                    <p className="text-sm sm:text-base text-[#F7EDE8]/90">{formattedHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#E3C98F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-[0.14em] text-[#E3C98F] mb-1">
                      {contact.phoneLabel}
                    </p>
                    <a
                      href={buildCallUrl()}
                      dir="ltr"
                      className="text-sm sm:text-base text-[#F7EDE8]/90 hover:text-[#E3C98F] transition-colors tabular-nums"
                    >
                      +{BUSINESS_CONFIG.whatsappNumber}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E3C98F]/16 flex flex-wrap gap-3">
              <MagneticButton
                href={buildWhatsAppUrl(TRANSLATIONS[locale].hero.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="champagne"
                className="flex-1"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>{contact.whatsappCta}</span>
                </span>
              </MagneticButton>

              <MagneticButton href={buildCallUrl()} variant="outline" showArrow={false}>
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{contact.callCta}</span>
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Embedded Google Map of Faisalabad */}
          <div className="lg:col-span-7 min-h-[360px] lg:min-h-[480px] border border-[#E3C98F]/22 bg-[#0E0B0D] overflow-hidden">
            <iframe
              title={contact.mapTitle}
              src={buildMapEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[360px] lg:min-h-[480px] border-0 grayscale-[35%] contrast-[1.05]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
