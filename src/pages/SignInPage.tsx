import { FormEvent, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  Language,
  PageRoute,
  STITCH_IMAGES,
  UI_COPY,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER,
} from '../data/content';

export interface ClientNote {
  id: string;
  text: string;
  createdAt: string;
}

interface SignInPageProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  signedInPhone: string | null;
  onSignInSuccess: (formattedPhone: string) => void;
  onSignOut: () => void;
  notes: ClientNote[];
  onAddNote: (text: string) => void;
  onDeleteNote: (id: string) => void;
}

type AuthStep = 'phone' | 'otp' | 'success';

export function SignInPage({
  language,
  onToggleLanguage,
  onNavigate,
  signedInPhone,
  onSignInSuccess,
  onSignOut,
  notes,
  onAddNote,
  onDeleteNote,
}: SignInPageProps) {
  const copy = UI_COPY[language];
  const [step, setStep] = useState<AuthStep>(signedInPhone ? 'success' : 'phone');
  const [phoneInput, setPhoneInput] = useState('');
  const [formattedPhone, setFormattedPhone] = useState(signedInPhone || '');
  const [phoneError, setPhoneError] = useState(false);

  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpResent, setOtpResent] = useState(false);

  const [noteDraft, setNoteDraft] = useState('');

  const handlePhoneSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length !== 10) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    const formatted = `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
    setFormattedPhone(formatted);
    setOtpInput('');
    setOtpError(false);
    setOtpResent(false);
    setStep('otp');
  };

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const code = otpInput.replace(/\D/g, '');
    if (code.length !== 6) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    onSignInSuccess(formattedPhone);
    setStep('success');
  };

  const handleNoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteDraft('');
  };

  const handleSignOutClick = () => {
    onSignOut();
    setPhoneInput('');
    setOtpInput('');
    setFormattedPhone('');
    setStep('phone');
  };

  const helpWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello, I would like help accessing my Vashikaran account.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-hidden bg-obsidian text-ivory">
      <SafeImage
        src={STITCH_IMAGES.hero}
        alt="Starlit Indian temple courtyard with glowing golden brass oil lamps"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/85 to-obsidian" />

      {/* Minimal Auth Top Bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-8 py-6 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-ivory-muted hover:text-celestial-gold transition-colors"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            arrow_back
          </span>
          <span>{copy.signIn.backToHome}</span>
        </a>
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label="Switch language between English and Hindi"
          className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border border-celestial-gold/40 text-celestial-gold hover:bg-celestial-gold/10 transition-colors cursor-pointer"
        >
          <span className={language === 'en' ? 'font-bold underline underline-offset-2' : 'opacity-75'}>
            EN
          </span>
          <span aria-hidden="true">/</span>
          <span className={language === 'hi' ? 'font-bold underline underline-offset-2' : 'opacity-75'}>
            हिन्दी
          </span>
        </button>
      </header>

      {/* Centered Auth Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-md bg-midnight/95 backdrop-blur rounded-2xl border border-celestial-gold/35 p-8 shadow-2xl flex flex-col gap-6">
          <div className="flex flex-col items-center text-center gap-3">
            <SafeImage
              src={STITCH_IMAGES.logo}
              alt="Vashikaran emblem"
              className="w-14 h-14 rounded-full object-cover border-2 border-celestial-gold"
            />
            <div>
              <h1 className="font-playfair text-3xl font-bold text-ivory">
                {copy.signIn.title}
              </h1>
              <p className="text-sm text-ivory-muted mt-1">{copy.signIn.subtitle}</p>
            </div>
          </div>

          {/* Step 1: Phone Number Sign-In Form */}
          {step === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-4" noValidate>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="desktop-phone" className="text-xs font-medium text-ivory">
                  {copy.signIn.mobileLabel}
                </label>
                <div className="flex items-center rounded-xl bg-obsidian border border-celestial-gold/30 overflow-hidden focus-within:border-celestial-gold">
                  <span className="px-3.5 py-3 text-sm text-celestial-gold font-medium border-r border-celestial-gold/20">
                    +91
                  </span>
                  <input
                    id="desktop-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={12}
                    value={phoneInput}
                    onChange={(e) => {
                      setPhoneInput(e.target.value);
                      if (phoneError) setPhoneError(false);
                    }}
                    placeholder="98765 43210"
                    autoComplete="tel"
                    className="w-full bg-transparent border-0 px-3.5 py-3 text-sm text-ivory placeholder:text-ivory-muted/60 focus:outline-none focus:ring-0"
                  />
                </div>
                {phoneError && (
                  <p className="flex items-center gap-1.5 text-xs text-red-300 mt-0.5">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      error
                    </span>
                    <span>{copy.signIn.phoneError}</span>
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-celestial-gold text-obsidian font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                {copy.signIn.sendOtp}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification State */}
          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4" noValidate>
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-obsidian border border-celestial-gold/25">
                <div className="text-xs text-ivory-muted">
                  {copy.signIn.codeSentTo}{' '}
                  <span className="text-ivory font-semibold tabular-nums">{formattedPhone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpError(false);
                    setOtpResent(false);
                    setStep('phone');
                  }}
                  className="text-xs font-semibold text-celestial-gold hover:underline shrink-0 cursor-pointer"
                >
                  {copy.signIn.changePhone}
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="desktop-otp" className="text-xs font-medium text-ivory">
                    {copy.signIn.otpLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpError(false);
                      setOtpResent(true);
                    }}
                    className="text-xs text-celestial-gold hover:underline cursor-pointer"
                  >
                    {copy.signIn.resendCode}
                  </button>
                </div>
                <input
                  id="desktop-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => {
                    setOtpInput(e.target.value);
                    if (otpError) setOtpError(false);
                  }}
                  placeholder="• • • • • •"
                  autoComplete="one-time-code"
                  autoFocus
                  className="w-full rounded-xl bg-obsidian border border-celestial-gold/30 px-4 py-3 text-center text-base font-bold tracking-widest text-ivory placeholder:text-ivory-muted/50 focus:outline-none focus:border-celestial-gold tabular-nums"
                />
                {otpError && (
                  <p className="flex items-center gap-1.5 text-xs text-red-300 mt-0.5">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      error
                    </span>
                    <span>{copy.signIn.otpError}</span>
                  </p>
                )}
                {otpResent && (
                  <p className="text-xs text-celestial-gold mt-0.5">{copy.signIn.otpResent}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-celestial-gold text-obsidian font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                {copy.signIn.verifyButton}
              </button>
            </form>
          )}

          {/* Step 3: Signed-In Confirmation State + Kundli Notes */}
          {step === 'success' && (
            <div className="flex flex-col items-center text-center gap-4 py-2">
              <div className="w-12 h-12 rounded-full bg-whatsapp/20 border border-whatsapp flex items-center justify-center text-emerald-300">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <div>
                <h2 className="font-playfair text-2xl font-bold text-ivory">
                  {copy.signIn.signedInTitle}
                </h2>
                <p className="text-xs text-ivory-muted mt-1">{copy.signIn.signedInSubtitle}</p>
                {formattedPhone && (
                  <p className="text-xs text-celestial-gold font-medium mt-1 tabular-nums">
                    {formattedPhone}
                  </p>
                )}
              </div>

              {/* Client Kundli & Session Notes */}
              <div className="w-full text-left bg-obsidian/80 border border-celestial-gold/25 rounded-xl p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-celestial-gold">
                    {copy.signIn.sanctuaryHeading}
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOutClick}
                    className="text-xs text-ivory-muted hover:text-celestial-gold underline cursor-pointer"
                  >
                    {copy.signIn.signOut}
                  </button>
                </div>

                {notes.length === 0 ? (
                  <p className="text-xs text-ivory-muted leading-relaxed">
                    {copy.signIn.sanctuaryEmpty}
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2 max-h-40 overflow-y-auto">
                    {notes.map((note) => (
                      <li
                        key={note.id}
                        className="flex items-start justify-between gap-2 bg-midnight rounded-lg px-3 py-2 border border-celestial-gold/15 text-xs text-ivory"
                      >
                        <div>
                          <p className="leading-relaxed">{note.text}</p>
                          <span className="text-[10px] text-ivory-muted block mt-0.5">
                            {note.createdAt}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label="Delete note"
                          className="text-ivory-muted hover:text-red-300 shrink-0 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={handleNoteSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder={copy.signIn.addNotePlaceholder}
                    className="flex-1 rounded-lg bg-midnight border border-celestial-gold/25 px-3 py-2 text-xs text-ivory placeholder:text-ivory-muted/50 focus:outline-none focus:border-celestial-gold"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-lg bg-celestial-gold text-obsidian text-xs font-bold hover:opacity-95 shrink-0 cursor-pointer"
                  >
                    {copy.signIn.saveNote}
                  </button>
                </form>
              </div>

              <div className="w-full flex flex-col gap-2 pt-1">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="w-full py-3 rounded-xl bg-celestial-gold text-obsidian font-bold text-sm text-center hover:opacity-95"
                >
                  {copy.signIn.goHome}
                </a>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="w-full py-3 rounded-xl bg-obsidian border border-celestial-gold/30 text-ivory font-medium text-sm text-center hover:border-celestial-gold"
                >
                  {copy.signIn.browseConsultations}
                </a>
              </div>
            </div>
          )}

          <div className="relative flex items-center justify-center">
            <div className="border-t border-celestial-gold/20 w-full" />
            <span className="px-3 bg-midnight text-xs text-ivory-muted shrink-0">
              {copy.signIn.orContinue}
            </span>
            <div className="border-t border-celestial-gold/20 w-full" />
          </div>

          <a
            href={helpWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-whatsapp text-white text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              chat
            </span>
            <span>{copy.signIn.helpWhatsapp}</span>
          </a>

          <div className="text-center flex flex-col gap-1.5 pt-1">
            <span className="font-playfair italic text-2xl sm:text-3xl font-bold text-emerald-300 leading-tight">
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

          <p className="text-center text-xs text-ivory-muted">
            {copy.signIn.newUserPrompt}{' '}
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="text-celestial-gold font-semibold hover:underline"
            >
              {copy.signIn.exploreLink}
            </a>
          </p>
        </div>
      </main>

      {/* Minimal Auth Footer */}
      <footer className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-8 py-6 text-center flex flex-col gap-2">
        <p className="text-[11px] text-ivory-muted/80 max-w-2xl mx-auto leading-relaxed">
          {copy.signIn.shortDisclaimer}
        </p>
        <p className="text-xs text-ivory-muted/80">{copy.signIn.footerCopyright}</p>
      </footer>
    </div>
  );
}
