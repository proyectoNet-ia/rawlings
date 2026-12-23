import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Settings2 } from 'lucide-react';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { LandingPage } from './components/landing/LandingPage';
import { ClientPortalPage } from './components/cms/ClientPortalPage';
import { ToastContainer } from './components/ui/ToastContainer';

function AppRouter() {
  const { isAuthenticated, hasUnsavedChanges } = useSiteContent();
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  return (
    <>
      {isAdminRoute ? (
        <ClientPortalPage onNavigateHome={() => navigate('/')} />
      ) : (
        <>
          <LandingPage onNavigateAdmin={() => navigate('/admin')} />
          {isAuthenticated && (
            <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-full border border-gold-400/50 bg-navy-900 px-4 py-2 text-xs text-white shadow-xl">
              <span className="h-2 w-2 rounded-full bg-gold-400" aria-hidden="true" />
              <span className="font-medium">
                Previewing Demo CMS Changes
                {hasUnsavedChanges ? ' (unsaved)' : ''}
              </span>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="inline-flex items-center gap-1 rounded-full bg-gold-500 px-3 py-1 font-semibold text-navy-950 transition hover:bg-gold-400"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>Back to CMS</span>
              </button>
            </div>
          )}
        </>
      )}
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteContentProvider>
        <AppRouter />
      </SiteContentProvider>
    </MotionConfig>
  );
}
