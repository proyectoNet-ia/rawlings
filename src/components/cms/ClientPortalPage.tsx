import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  LayoutTemplate,
  LogOut,
  MessageSquareQuote,
  Phone,
  RotateCcw,
  Save,
  Scale,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { ConfirmModal } from '../ui/ConfirmModal';
import { DemoLogin } from './DemoLogin';
import { HeroEditor } from './HeroEditor';
import { PracticeEditor } from './PracticeEditor';
import { ContactEditor } from './ContactEditor';
import { LegalEditor } from './LegalEditor';
import { TestimonialsEditor } from './TestimonialsEditor';
import { TeamEditor } from './TeamEditor';

type EditorTab = 'hero' | 'team' | 'practice' | 'testimonials' | 'contact' | 'legal';

interface ClientPortalPageProps {
  onNavigateHome: () => void;
}

export function ClientPortalPage({ onNavigateHome }: ClientPortalPageProps) {
  const {
    isAuthenticated,
    hasUnsavedChanges,
    saveDraft,
    resetToDefault,
    exportJson,
    logoutDemo,
    showToast,
  } = useSiteContent();

  const [activeTab, setActiveTab] = useState<EditorTab>('hero');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!exportOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExportOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exportOpen]);

  if (!isAuthenticated) {
    return <DemoLogin onBackToSite={onNavigateHome} />;
  }

  const tabs: { id: EditorTab; label: string; icon: typeof LayoutTemplate }[] = [
    { id: 'hero', label: 'Hero & Brand', icon: LayoutTemplate },
    { id: 'team', label: 'Team & Staff', icon: Users },
    { id: 'practice', label: 'Practice Areas', icon: Briefcase },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'contact', label: 'Contact & Office', icon: Phone },
    { id: 'legal', label: 'Quote & Legal', icon: Scale },
  ];

  const jsonPayload = exportJson();

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonPayload);
      setCopiedJson(true);
      showToast('Exported JSON copied to clipboard.', 'success');
      window.setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      showToast('Unable to copy JSON automatically.', 'error');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonPayload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rawfirm-content.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Downloaded rawfirm-content.json.', 'success');
  };

  return (
    <div className="min-h-screen bg-surface text-slate-900">
      {/* Sticky Top CMS Toolbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-navy-900 text-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-6 w-1 rounded-full bg-gold-500" aria-hidden="true" />
            <div>
              <p className="font-serif text-base font-semibold tracking-wide text-white">
                Rawlins Adams Client Portal
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
              <ShieldAlert className="h-3 w-3" />
              Demo Mode (Simulated)
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                hasUnsavedChanges
                  ? 'bg-gold-500/25 text-gold-100'
                  : 'bg-emerald-500/20 text-emerald-200'
              }`}
            >
              {hasUnsavedChanges ? 'Unsaved draft changes' : 'Saved locally'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5 text-gold-400" />
              <span>Preview Live Site</span>
            </button>

            <button
              type="button"
              onClick={saveDraft}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-semibold text-navy-950 transition hover:bg-gold-400"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Draft (Local)</span>
            </button>

            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/10"
            >
              <FileJson className="h-3.5 w-3.5 text-gold-400" />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-red-300/60 hover:bg-red-500/20 hover:text-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={logoutDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              title="Sign out of Demo Mode"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Editor modules"
            className="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:rounded-xl lg:border lg:border-slate-200 lg:bg-white lg:p-3"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-gold-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 hidden rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-950 lg:block">
            <p className="font-semibold">Simulated CMS Notice</p>
            <p className="mt-1">
              Changes reflect immediately on <code>/</code>. Click{' '}
              <strong>Save Draft (Local)</strong> to persist in this browser, or{' '}
              <strong>Export JSON</strong> to hand off content for production deployment.
            </p>
          </div>
        </aside>

        {/* Active Module */}
        <main className="lg:col-span-9">
          {activeTab === 'hero' && <HeroEditor />}
          {activeTab === 'team' && <TeamEditor />}
          {activeTab === 'practice' && <PracticeEditor />}
          {activeTab === 'testimonials' && <TestimonialsEditor />}
          {activeTab === 'contact' && <ContactEditor />}
          {activeTab === 'legal' && <LegalEditor />}
        </main>
      </div>

      {/* Reset Confirm Modal */}
      <ConfirmModal
        open={confirmResetOpen}
        title="Reset All Content to Default?"
        description="This clears your local browser draft and restores the original Rawlins Adams Law Firm, PLLC seed data across all sections."
        confirmLabel="Reset to Default"
        destructive
        onConfirm={() => {
          resetToDefault();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />

      {/* Export JSON Modal */}
      <AnimatePresence>
        {exportOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="export-json-title"
          >
            <div
              className="absolute inset-0 bg-navy-950/65 backdrop-blur-[2px]"
              onClick={() => setExportOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div>
                  <h3 id="export-json-title" className="font-serif text-xl font-semibold text-navy-900">
                    Export Site Content JSON
                  </h3>
                  <p className="text-xs text-slate-500">
                    Copy or download this JSON to hand off client edits for backend/CMS migration.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExportOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close export modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto bg-slate-950 p-4">
                <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-emerald-300">
                  {jsonPayload}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200 bg-surface px-6 py-4">
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  {copiedJson ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copiedJson ? 'Copied' : 'Copy JSON'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-800"
                >
                  <Download className="h-4 w-4 text-gold-400" />
                  <span>Download rawfirm-content.json</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
