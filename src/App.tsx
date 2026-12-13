/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { Language, PageRoute } from './data/content';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ClientNote, SignInPage } from './pages/SignInPage';

const STORAGE_KEYS = {
  language: 'vashikaran_lang',
  phone: 'vashikaran_signed_in_phone',
  notes: 'vashikaran_kundli_notes',
} as const;

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'services') return 'services';
  if (hash === 'signin' || hash === 'sign-in') return 'signin';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getRouteFromHash());

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.language);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [signedInPhone, setSignedInPhone] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.phone);
    } catch {
      return null;
    }
  });

  const [notes, setNotes] = useState<ClientNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.notes);
      return saved ? (JSON.parse(saved) as ClientNote[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onRouteChange = () => {
      const next = getRouteFromHash();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
    try {
      localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // ignore storage failure
    }
  }, [language]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'services') {
      window.history.pushState(null, '', '#/services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'signin') {
      window.history.pushState(null, '', '#/signin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState(null, '', sectionId && sectionId !== 'top' ? `#${sectionId}` : '#/');
    if (sectionId && sectionId !== 'top') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSignInSuccess = (formattedPhone: string) => {
    setSignedInPhone(formattedPhone);
    try {
      localStorage.setItem(STORAGE_KEYS.phone, formattedPhone);
    } catch {
      // ignore
    }
  };

  const handleSignOut = () => {
    setSignedInPhone(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.phone);
    } catch {
      // ignore
    }
  };

  const handleAddNote = (text: string) => {
    const newNote: ClientNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setNotes((prev) => {
      const updated = [newNote, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  if (currentPage === 'signin') {
    return (
      <SignInPage
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onNavigate={handleNavigate}
        signedInPhone={signedInPhone}
        onSignInSuccess={handleSignInSuccess}
        onSignOut={handleSignOut}
        notes={notes}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory font-dm antialiased">
      <Header
        currentPage={currentPage}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onNavigate={handleNavigate}
        signedInPhone={signedInPhone}
      />

      {currentPage === 'home' && <HomePage language={language} onNavigate={handleNavigate} />}
      {currentPage === 'services' && (
        <ServicesPage language={language} onNavigate={handleNavigate} />
      )}

      <FloatingWhatsApp language={language} />
    </div>
  );
}
