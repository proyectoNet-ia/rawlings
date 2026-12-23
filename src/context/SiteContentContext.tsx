import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { defaultSiteContent } from '../data/defaultSiteContent';
import { SiteContent, ToastItem, ToastType } from '../types/siteContent';

const CONTENT_STORAGE_KEY = 'rawfirm_site_content_v3';
const DEMO_AUTH_STORAGE_KEY = 'rawfirm_demo_auth_v1';

function mergeSiteContent(raw: unknown): SiteContent {
  if (!raw || typeof raw !== 'object') {
    return defaultSiteContent;
  }

  const parsed = raw as Partial<SiteContent>;

  return {
    brand: { ...defaultSiteContent.brand, ...(parsed.brand ?? {}) },
    hero: { ...defaultSiteContent.hero, ...(parsed.hero ?? {}) },
    overview: {
      ...defaultSiteContent.overview,
      ...(parsed.overview ?? {}),
      highlights: Array.isArray(parsed.overview?.highlights)
        ? parsed.overview.highlights.filter((item): item is string => typeof item === 'string')
        : defaultSiteContent.overview.highlights,
    },
    practiceAreas: Array.isArray(parsed.practiceAreas)
      ? parsed.practiceAreas
      : defaultSiteContent.practiceAreas,
    teamSection: {
      ...defaultSiteContent.teamSection,
      ...(parsed.teamSection ?? {}),
    },
    teamMembers: Array.isArray(parsed.teamMembers)
      ? parsed.teamMembers
      : defaultSiteContent.teamMembers,
    testimonialsSection: {
      ...defaultSiteContent.testimonialsSection,
      ...(parsed.testimonialsSection ?? {}),
    },
    testimonials: Array.isArray(parsed.testimonials)
      ? parsed.testimonials
      : defaultSiteContent.testimonials,
    quote: { ...defaultSiteContent.quote, ...(parsed.quote ?? {}) },
    ctaBanner: { ...defaultSiteContent.ctaBanner, ...(parsed.ctaBanner ?? {}) },
    contact: { ...defaultSiteContent.contact, ...(parsed.contact ?? {}) },
    legal: { ...defaultSiteContent.legal, ...(parsed.legal ?? {}) },
  };
}

function loadInitialContent(): SiteContent {
  try {
    const saved = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!saved) return defaultSiteContent;
    return mergeSiteContent(JSON.parse(saved));
  } catch {
    return defaultSiteContent;
  }
}

function loadInitialAuth(): boolean {
  try {
    return window.localStorage.getItem(DEMO_AUTH_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

interface SiteContentContextValue {
  content: SiteContent;
  hasUnsavedChanges: boolean;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  saveDraft: () => void;
  resetToDefault: () => void;
  exportJson: () => string;
  isAuthenticated: boolean;
  loginDemo: () => void;
  logoutDemo: () => void;
  toasts: ToastItem[];
  showToast: (message: string, type?: ToastType) => void;
  dismissToast: (id: string) => void;
}

const SiteContentContext = createContext<SiteContentContextValue | undefined>(undefined);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(loadInitialContent);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(loadInitialAuth);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const updateContent = useCallback((updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => updater(prev));
    setHasUnsavedChanges(true);
  }, []);

  const saveDraft = useCallback(() => {
    try {
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
      setHasUnsavedChanges(false);
      showToast('Draft saved locally in your browser.', 'success');
    } catch {
      showToast('Unable to save draft to localStorage.', 'error');
    }
  }, [content, showToast]);

  const resetToDefault = useCallback(() => {
    try {
      window.localStorage.removeItem(CONTENT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setContent(defaultSiteContent);
    setHasUnsavedChanges(false);
    showToast('Content restored to default seed data.', 'info');
  }, [showToast]);

  const exportJson = useCallback(() => JSON.stringify(content, null, 2), [content]);

  const loginDemo = useCallback(() => {
    try {
      window.localStorage.setItem(DEMO_AUTH_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setIsAuthenticated(true);
    showToast('Signed in to Demo Mode (Simulated CMS).', 'success');
  }, [showToast]);

  const logoutDemo = useCallback(() => {
    try {
      window.localStorage.removeItem(DEMO_AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsAuthenticated(false);
    showToast('Signed out of Demo Mode.', 'info');
  }, [showToast]);

  const value = useMemo<SiteContentContextValue>(
    () => ({
      content,
      hasUnsavedChanges,
      updateContent,
      saveDraft,
      resetToDefault,
      exportJson,
      isAuthenticated,
      loginDemo,
      logoutDemo,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      content,
      hasUnsavedChanges,
      updateContent,
      saveDraft,
      resetToDefault,
      exportJson,
      isAuthenticated,
      loginDemo,
      logoutDemo,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
