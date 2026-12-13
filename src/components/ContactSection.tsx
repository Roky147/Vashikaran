import { FormEvent, useState } from 'react';
import { CONTACT_EMAIL, Language, SERVICES_CATALOG, WHATSAPP_DISPLAY } from '../data/content';

const FORM_NAME = 'contact';

const COPY = {
  en: {
    kicker: 'Get in Touch',
    heading: 'Send Us a Message',
    subheading:
      'Share a few details about what you are looking for. We read every message personally and reply within 24 hours, in complete confidence.',
    name: 'Full name',
    email: 'Email address',
    phone: 'Phone / WhatsApp (optional)',
    service: 'Service of interest',
    servicePlaceholder: 'Select a service (optional)',
    generalEnquiry: 'General enquiry',
    language: 'Preferred language',
    message: 'Your message',
    messagePlaceholder: 'Tell us briefly how we can help you…',
    submit: 'Send Message',
    sending: 'Sending…',
    successTitle: 'Thank you — your message has been received.',
    successBody: 'We will get back to you within 24 hours.',
    sendAnother: 'Send another message',
    error: 'Something went wrong while sending. Please try again or reach us on WhatsApp.',
    privacy: 'Your details stay private and are used only to respond to your enquiry.',
    directHeading: 'Prefer to reach us directly?',
  },
  hi: {
    kicker: 'संपर्क करें',
    heading: 'हमें संदेश भेजें',
    subheading:
      'आप किस विषय में मार्गदर्शन चाहते हैं, इसके बारे में कुछ जानकारी साझा करें। हम हर संदेश व्यक्तिगत रूप से पढ़ते हैं और 24 घंटे के भीतर पूर्ण गोपनीयता के साथ उत्तर देते हैं।',
    name: 'पूरा नाम',
    email: 'ईमेल पता',
    phone: 'फ़ोन / व्हाट्सएप (वैकल्पिक)',
    service: 'रुचि की सेवा',
    servicePlaceholder: 'सेवा चुनें (वैकल्पिक)',
    generalEnquiry: 'सामान्य पूछताछ',
    language: 'पसंदीदा भाषा',
    message: 'आपका संदेश',
    messagePlaceholder: 'संक्षेप में बताएं कि हम आपकी कैसे सहायता कर सकते हैं…',
    submit: 'संदेश भेजें',
    sending: 'भेजा जा रहा है…',
    successTitle: 'धन्यवाद — आपका संदेश प्राप्त हो गया है।',
    successBody: 'हम 24 घंटे के भीतर आपसे संपर्क करेंगे।',
    sendAnother: 'एक और संदेश भेजें',
    error: 'संदेश भेजने में समस्या हुई। कृपया पुनः प्रयास करें या व्हाट्सएप पर संपर्क करें।',
    privacy: 'आपकी जानकारी गोपनीय रहती है और केवल आपकी पूछताछ का उत्तर देने के लिए उपयोग होती है।',
    directHeading: 'सीधे संपर्क करना चाहते हैं?',
  },
} as const;

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputClass =
  'w-full rounded-xl bg-obsidian border border-celestial-gold/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:outline-none focus:border-celestial-gold focus:ring-2 focus:ring-celestial-gold/30 transition-colors';
const labelClass = 'block text-xs font-bold uppercase tracking-wider text-ivory-muted mb-2';

export function ContactSection({ language }: { language: Language }) {
  const copy = COPY[language];
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus('sending');

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-8 py-20 scroll-mt-24 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 flex flex-col gap-5">
          <span className="self-start text-xs font-bold uppercase tracking-widest text-celestial-gold border border-celestial-gold/40 px-4 py-1.5 rounded-full">
            {copy.kicker}
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-celestial-gold">
            {copy.heading}
          </h2>
          <p className="text-sm text-ivory-muted leading-relaxed">{copy.subheading}</p>

          <div className="bg-midnight rounded-2xl border border-celestial-gold/25 p-5 flex flex-col gap-3 text-sm mt-2">
            <span className="font-bold text-ivory">{copy.directHeading}</span>
            <span className="flex items-center gap-2 text-ivory-muted">
              <span className="material-symbols-outlined text-base text-celestial-gold" aria-hidden="true">
                chat
              </span>
              WhatsApp: {WHATSAPP_DISPLAY}
            </span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 text-ivory-muted hover:text-celestial-gold transition-colors"
            >
              <span className="material-symbols-outlined text-base text-celestial-gold" aria-hidden="true">
                mail
              </span>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 bg-midnight rounded-2xl border border-celestial-gold/30 p-6 sm:p-8">
          {status === 'success' ? (
            <div role="status" className="h-full flex flex-col items-center justify-center text-center gap-4 py-10">
              <span className="material-symbols-outlined text-5xl text-celestial-gold" aria-hidden="true">
                check_circle
              </span>
              <h3 className="font-playfair text-2xl font-bold text-ivory">{copy.successTitle}</h3>
              <p className="text-sm text-ivory-muted">{copy.successBody}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 text-sm font-semibold text-celestial-gold hover:underline underline-offset-4 cursor-pointer"
              >
                {copy.sendAnother}
              </button>
            </div>
          ) : (
            <form
              name={FORM_NAME}
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <input type="hidden" name="form-name" value={FORM_NAME} />
              <p hidden>
                <label>
                  Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  {copy.name}
                </label>
                <input id="contact-name" name="name" type="text" required autoComplete="name" className={inputClass} />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  {copy.email}
                </label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" className={inputClass} />
              </div>

              <div>
                <label htmlFor="contact-phone" className={labelClass}>
                  {copy.phone}
                </label>
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
              </div>

              <div>
                <label htmlFor="contact-language" className={labelClass}>
                  {copy.language}
                </label>
                <select
                  id="contact-language"
                  name="language"
                  defaultValue={language === 'hi' ? 'Hindi' : 'English'}
                  className={inputClass}
                >
                  <option value="English">English</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-service" className={labelClass}>
                  {copy.service}
                </label>
                <select id="contact-service" name="service" defaultValue="" className={inputClass}>
                  <option value="">{copy.servicePlaceholder}</option>
                  {SERVICES_CATALOG.map((service) => (
                    <option key={service.id} value={service.en.title}>
                      {service[language].title}
                    </option>
                  ))}
                  <option value="General enquiry">{copy.generalEnquiry}</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className={labelClass}>
                  {copy.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder={copy.messagePlaceholder}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="sm:col-span-2 text-sm text-red-300">
                  {copy.error}
                </p>
              )}

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-ivory-muted/80">{copy.privacy}</p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-celestial-gold text-obsidian text-sm font-bold hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{status === 'sending' ? copy.sending : copy.submit}</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
