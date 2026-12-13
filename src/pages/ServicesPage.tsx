import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  buildWhatsAppEnquiryUrl,
  CONTACT_EMAIL,
  Language,
  PageRoute,
  ServiceCategory,
  SERVICES_CATALOG,
  STITCH_IMAGES,
  UI_COPY,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY,
} from '../data/content';

interface ServicesPageProps {
  language: Language;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type FilterOption = 'all' | ServiceCategory;

export function ServicesPage({ language, onNavigate }: ServicesPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const copy = UI_COPY[language];

  const filteredServices = SERVICES_CATALOG.filter(
    (service) => activeFilter === 'all' || service.category === activeFilter
  );

  return (
    <>
      <main className="flex-1">
        {/* Celestial Page Header */}
        <section className="relative overflow-hidden border-b border-celestial-gold/25 py-16">
          <SafeImage
            src={STITCH_IMAGES.hero}
            alt="Starlit Indian temple courtyard with glowing golden brass oil lamps"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/80 to-obsidian" />
          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="self-start text-xs font-bold uppercase tracking-widest text-celestial-gold border border-celestial-gold/40 px-4 py-1.5 rounded-full">
                {copy.servicesPage.kicker}
              </span>
              <h1 className="font-playfair text-4xl lg:text-5xl font-bold text-ivory leading-tight text-balance">
                {copy.servicesPage.title}
              </h1>
              <p className="text-base text-ivory-muted leading-relaxed max-w-2xl">
                {copy.servicesPage.subtitle}
              </p>
            </div>
            <div className="bg-midnight/90 border border-celestial-gold/35 rounded-2xl p-5 max-w-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-celestial-gold mb-1.5">
                {copy.servicesPage.promiseHeading}
              </p>
              <p className="text-xs text-ivory-muted leading-relaxed">
                {copy.servicesPage.promiseBody}
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter Bar */}
        <section id="services-catalog" className="max-w-7xl mx-auto px-6 sm:px-8 pt-10 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter services by category"
            >
              {copy.servicesPage.filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-5 py-2 rounded-full text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'font-bold bg-celestial-gold text-obsidian border border-celestial-gold'
                        : 'font-medium bg-midnight text-ivory-muted border border-celestial-gold/30 hover:border-celestial-gold hover:text-ivory'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-ivory-muted">{copy.servicesPage.paymentsNote}</span>
          </div>
        </section>

        {/* 8 Services + Package Grid */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-20">
          <div
            id="services-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {filteredServices.map((service) => {
              const loc = service[language];
              const cardImage =
                service.id === 'relationship' ? STITCH_IMAGES.relationship : service.image;

              return (
                <article
                  key={service.id}
                  className="h-full bg-midnight rounded-2xl border border-celestial-gold/30 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <SafeImage
                      src={cardImage}
                      alt={service.imageAlt}
                      className="w-full aspect-[4/3] object-cover"
                    />
                    <div className="p-6 flex flex-col gap-3">
                      <header className="flex items-start justify-between gap-3">
                        <h2 className="font-playfair text-xl font-bold text-ivory">
                          {loc.title}
                        </h2>
                        <span className="text-sm font-bold text-celestial-gold bg-obsidian px-3 py-1 rounded-full border border-celestial-gold/35 tabular-nums shrink-0">
                          {service.price}
                        </span>
                      </header>
                      <p className="text-sm text-ivory-muted leading-relaxed">
                        {loc.description}
                      </p>
                      <ul className="pt-1 flex flex-col gap-1.5 text-xs text-ivory-muted">
                        {loc.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center gap-2">
                            <span
                              className="material-symbols-outlined text-celestial-gold text-base shrink-0"
                              aria-hidden="true"
                            >
                              check
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <footer className="px-6 pb-6 pt-4 border-t border-celestial-gold/15 flex items-center justify-between gap-3">
                    <span className="text-xs text-ivory-muted">{loc.durationLabel}</span>
                    <a
                      href={buildWhatsAppEnquiryUrl(service.en.title, service.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-whatsapp text-white text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                    >
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        chat
                      </span>
                      <span>{copy.common.enquireOnWhatsapp}</span>
                    </a>
                  </footer>
                </article>
              );
            })}

            {/* Featured Package Card (always visible like in Stitch HTML) */}
            <article
              id="package-banner"
              className="h-full bg-midnight-elevated rounded-2xl border-2 border-celestial-gold overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-obsidian bg-celestial-gold px-3 py-1 rounded-full">
                    {copy.home.packageBadge}
                  </span>
                  <span className="text-xl font-bold text-celestial-gold tabular-nums">
                    {copy.home.packagePrice}
                  </span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-ivory">
                  {copy.home.packageTitle}
                </h2>
                <p className="text-sm text-ivory-muted leading-relaxed">
                  {copy.servicesPage.packageDescription}
                </p>
                <ul className="flex flex-col gap-2 pt-2 text-sm text-ivory">
                  {copy.servicesPage.packageHighlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-celestial-gold text-base shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <footer className="px-6 pb-6 pt-4 border-t border-celestial-gold/25 flex items-center justify-between gap-3">
                <span className="text-xs text-ivory-muted">{copy.home.packageSessions}</span>
                <a
                  href={buildWhatsAppEnquiryUrl('Spiritual Guidance Package', '₹7,000')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-whatsapp text-white text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    chat
                  </span>
                  <span>{copy.common.enquireOnWhatsapp}</span>
                </a>
              </footer>
            </article>
          </div>
        </section>
      </main>

      {/* Footer with Mandatory Disclaimer (Midnight Jyotish Shell Parity) */}
      <footer className="bg-midnight py-12 px-6 sm:px-8 pb-24 border-t border-celestial-gold/25">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-celestial-gold/20">
            <div className="flex flex-col gap-1.5">
              <span className="font-playfair text-lg font-bold text-celestial-gold">
                {copy.brandName}
              </span>
              <p className="text-sm text-ivory-muted">{copy.home.heroKicker}.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-celestial-gold">
                {copy.servicesPage.quickLinks}
              </span>
              <div className="flex flex-wrap gap-4 text-sm text-ivory-muted">
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'top');
                  }}
                  className="hover:text-celestial-gold transition-colors"
                >
                  {copy.nav.home}
                </a>
                <a
                  href="#services-catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('services-catalog')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-celestial-gold transition-colors"
                >
                  {copy.nav.services}
                </a>
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'pricing');
                  }}
                  className="hover:text-celestial-gold transition-colors"
                >
                  {copy.nav.pricing}
                </a>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'faq');
                  }}
                  className="hover:text-celestial-gold transition-colors"
                >
                  {copy.nav.faq}
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-celestial-gold">
                {copy.servicesPage.contact}
              </span>
              <span className="text-sm text-ivory-muted">WhatsApp: {WHATSAPP_DISPLAY}</span>
              <span className="text-sm text-ivory-muted">Email: {CONTACT_EMAIL}</span>
              <span className="font-playfair italic text-2xl sm:text-3xl font-bold text-emerald-300 leading-tight pt-2">
                {copy.common.clickBelowChat}
              </span>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold text-amber-200 underline decoration-2 underline-offset-4 hover:text-emerald-300 transition-colors"
              >
                {WHATSAPP_BASE_URL}
              </a>
            </div>
          </div>

          <p className="text-xs text-ivory-muted/85 leading-relaxed">{copy.common.disclaimer}</p>
          <p className="text-xs text-ivory-muted/80">{copy.servicesPage.copyright}</p>
        </div>
      </footer>
    </>
  );
}
