import { ContactSection } from '../components/ContactSection';
import { SafeImage } from '../components/SafeImage';
import {
  buildWhatsAppEnquiryUrl,
  CONTACT_EMAIL,
  DEFAULT_WHATSAPP_URL,
  Language,
  PageRoute,
  PRICING_ROWS,
  SERVICES_CATALOG,
  STITCH_IMAGES,
  UI_COPY,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY,
} from '../data/content';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HomePage({ language, onNavigate }: HomePageProps) {
  const copy = UI_COPY[language];
  const homeServices = SERVICES_CATALOG.filter((s) => s.showOnHome);
  const pricingRows = PRICING_ROWS[language];

  return (
    <>
      <main id="top" className="flex-1">
        {/* Centered Celestial Hero */}
        <section className="relative overflow-hidden border-b border-celestial-gold/25">
          <SafeImage
            src={STITCH_IMAGES.hero}
            alt="Starlit Indian temple courtyard with glowing golden brass oil lamps"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/75 to-obsidian" />
          <div className="relative max-w-4xl mx-auto px-6 sm:px-8 py-20 sm:py-24 text-center flex flex-col items-center gap-6">
            <span className="text-xs font-bold uppercase tracking-widest text-celestial-gold border border-celestial-gold/40 px-4 py-1.5 rounded-full">
              {copy.home.heroKicker}
            </span>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-ivory leading-tight text-balance">
              {copy.home.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-ivory-muted max-w-2xl leading-relaxed">
              {copy.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-celestial-gold text-obsidian text-sm font-bold hover:opacity-95 transition-opacity"
              >
                <span>{copy.home.exploreServices}</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-whatsapp text-white text-sm font-bold hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  chat
                </span>
                <span>{copy.home.enquireWhatsapp}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2-Column Horizontal Service Cards */}
        <section id="services" className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-celestial-gold mb-3">
              {copy.home.servicesHeading}
            </h2>
            <p className="text-sm text-ivory-muted">{copy.home.servicesSubheading}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {homeServices.map((service) => {
              const loc = service[language];
              const displayTitle = loc.homeTitle || loc.title;
              const displayDesc = loc.homeDescription || loc.description;

              return (
                <article
                  key={service.id}
                  className="bg-midnight rounded-2xl border border-celestial-gold/30 p-5 flex flex-col sm:flex-row gap-5 items-center"
                >
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full sm:w-40 aspect-[4/3] object-cover rounded-xl shrink-0"
                  />
                  <div className="flex-1 w-full flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-playfair text-xl font-bold text-ivory">
                        {displayTitle}
                      </h3>
                      <span className="text-sm font-bold text-celestial-gold tabular-nums shrink-0">
                        {service.price}
                      </span>
                    </div>
                    <p className="text-sm text-ivory-muted">{displayDesc}</p>
                    <div className="flex items-center justify-between pt-2 gap-3">
                      <span className="text-xs text-ivory-muted">{loc.homeDuration}</span>
                      <a
                        href={buildWhatsAppEnquiryUrl(service.en.homeTitle || service.en.title, service.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-whatsapp text-white text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                      >
                        {copy.common.enquireOnWhatsapp}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Complete Package Card */}
            <article className="bg-midnight-elevated rounded-2xl border border-celestial-gold p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-celestial-gold">
                    {copy.home.packageBadge}
                  </span>
                  <h3 className="font-playfair text-xl font-bold text-ivory mt-1">
                    {copy.home.packageTitle}
                  </h3>
                </div>
                <span className="text-lg font-bold text-celestial-gold tabular-nums shrink-0">
                  {copy.home.packagePrice}
                </span>
              </div>
              <p className="text-sm text-ivory-muted">{copy.home.packageDescription}</p>
              <div className="flex items-center justify-between pt-2 border-t border-celestial-gold/20 gap-3">
                <span className="text-xs text-ivory-muted">{copy.home.packageSessions}</span>
                <a
                  href={buildWhatsAppEnquiryUrl('Spiritual Guidance Package', '₹7,000')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-whatsapp text-white text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  {copy.common.enquireOnWhatsapp}
                </a>
              </div>
            </article>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-celestial-gold hover:underline underline-offset-4 cursor-pointer"
            >
              <span>
                {language === 'en'
                  ? 'Browse all 8 consultation services & filter by category'
                  : 'सभी 8 परामर्श सेवाएँ देखें और श्रेणी के अनुसार चुनें'}
              </span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>

        {/* Testimonials & Pricing Summary */}
        <section id="testimonials" className="bg-midnight border-y border-celestial-gold/25 py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div id="pricing" className="flex flex-col gap-4 scroll-mt-24">
              <h2 className="font-playfair text-3xl font-bold text-celestial-gold">
                {copy.home.pricingHeading}
              </h2>
              <p className="text-sm text-ivory-muted">{copy.home.pricingSubtitle}</p>
              <div className="bg-obsidian rounded-2xl border border-celestial-gold/30 p-6 flex flex-col gap-3 text-sm">
                {pricingRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`flex justify-between gap-4 ${
                      idx < pricingRows.length - 1 ? 'pb-2 border-b border-celestial-gold/15' : ''
                    }`}
                  >
                    <span>{row.label}</span>
                    <span className="font-bold text-celestial-gold tabular-nums shrink-0">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div id="faq" className="flex flex-col gap-4 scroll-mt-24">
              <h2 className="font-playfair text-3xl font-bold text-celestial-gold">
                {copy.home.clientsHeading}
              </h2>
              <blockquote className="bg-obsidian rounded-2xl border border-celestial-gold/25 p-5">
                <p className="text-sm text-ivory leading-relaxed">{copy.home.testimonialQuote}</p>
                <footer className="text-xs text-ivory-muted mt-2">
                  {copy.home.testimonialAuthor}
                </footer>
              </blockquote>
              <div className="flex flex-col gap-3">
                {copy.home.faqItems.map((item, idx) => (
                  <details
                    key={item.question}
                    open={idx === 0}
                    className="bg-obsidian rounded-xl border border-celestial-gold/25 p-5 group"
                  >
                    <summary className="text-sm font-bold text-ivory cursor-pointer list-none flex items-center justify-between gap-3">
                      <span>{item.question}</span>
                      <span
                        className="material-symbols-outlined text-base text-celestial-gold transition-transform group-open:rotate-180 shrink-0"
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </summary>
                    <p className="text-sm text-ivory-muted mt-2 leading-relaxed">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactSection language={language} />
      </main>

      {/* Footer */}
      <footer className="bg-obsidian py-12 px-6 sm:px-8 pb-24 border-t border-celestial-gold/25">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex flex-col md:flex-row justify-between gap-4 text-sm text-ivory-muted">
            <span className="font-playfair text-lg font-bold text-celestial-gold">
              {copy.home.footerTagline}
            </span>
            <div className="flex flex-col md:items-end gap-2">
              <span>
                WhatsApp: {WHATSAPP_DISPLAY} • {CONTACT_EMAIL}
              </span>
              <span className="font-playfair italic text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-300 leading-tight">
                {copy.common.clickBelowChat}
              </span>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg lg:text-xl font-bold text-amber-200 underline decoration-2 underline-offset-4 hover:text-emerald-300 transition-colors"
              >
                {WHATSAPP_BASE_URL}
              </a>
            </div>
          </div>
          <p className="text-xs text-ivory-muted/80 leading-relaxed">{copy.common.disclaimer}</p>
        </div>
      </footer>
    </>
  );
}
