import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { PracticeArea, PracticeIconKey } from '../../types/siteContent';
import { PRACTICE_ICON_OPTIONS, PracticeIcon } from '../ui/PracticeIcon';
import { ConfirmModal } from '../ui/ConfirmModal';

export function PracticeEditor() {
  const { content, updateContent, showToast } = useSiteContent();
  const [deleteTarget, setDeleteTarget] = useState<PracticeArea | null>(null);

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30';
  const labelClass = 'mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600';

  const handleAddArea = () => {
    const newArea: PracticeArea = {
      id: `practice-${Date.now()}`,
      title: 'New Practice Area',
      summary: 'Concise two-line overview of this legal service.',
      description:
        'Provide a clear, plain-English description explaining how Rawlins Adams Law Firm, PLLC helps clients with this matter.',
      icon: 'scale',
      enabled: true,
    };

    updateContent((prev) => ({
      ...prev,
      practiceAreas: [...prev.practiceAreas, newArea],
    }));
    showToast('Added a new practice area. Remember to save your draft.', 'info');
  };

  const handleUpdateField = <K extends keyof PracticeArea>(
    id: string,
    field: K,
    value: PracticeArea[K]
  ) => {
    updateContent((prev) => ({
      ...prev,
      practiceAreas: prev.practiceAreas.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= content.practiceAreas.length) return;

    updateContent((prev) => {
      const copy = [...prev.practiceAreas];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      return { ...prev, practiceAreas: copy };
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    updateContent((prev) => ({
      ...prev,
      practiceAreas: prev.practiceAreas.filter((item) => item.id !== deleteTarget.id),
    }));
    showToast(`Removed "${deleteTarget.title}".`, 'info');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-xl font-semibold text-navy-900">Areas of Practice</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Add, edit, reorder, or toggle visibility for cards shown on the landing page.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddArea}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          <Plus className="h-4 w-4 text-gold-400" />
          <span>Add Practice Area</span>
        </button>
      </div>

      <div className="space-y-4">
        {content.practiceAreas.map((area, index) => (
          <div
            key={area.id}
            className={`rounded-xl border bg-white p-5 transition ${
              area.enabled ? 'border-slate-200' : 'border-dashed border-slate-300 bg-slate-50/70'
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-100 text-navy-900">
                  <PracticeIcon name={area.icon} className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-navy-900">
                    {area.title || 'Untitled Practice Area'}
                  </p>
                  <p className="text-xs text-slate-500">
                    Position #{index + 1} · {area.enabled ? 'Visible on site' : 'Hidden from site'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 disabled:opacity-35"
                  aria-label={`Move ${area.title} up`}
                  title="Move up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === content.practiceAreas.length - 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 disabled:opacity-35"
                  aria-label={`Move ${area.title} down`}
                  title="Move down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateField(area.id, 'enabled', !area.enabled)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    area.enabled
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {area.enabled ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(area)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                  aria-label={`Delete ${area.title}`}
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="md:col-span-2">
                <label htmlFor={`area-title-${area.id}`} className={labelClass}>
                  Title
                </label>
                <input
                  id={`area-title-${area.id}`}
                  type="text"
                  value={area.title}
                  onChange={(e) => handleUpdateField(area.id, 'title', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor={`area-icon-${area.id}`} className={labelClass}>
                  Icon
                </label>
                <select
                  id={`area-icon-${area.id}`}
                  value={area.icon}
                  onChange={(e) =>
                    handleUpdateField(area.id, 'icon', e.target.value as PracticeIconKey)
                  }
                  className={inputClass}
                >
                  {PRACTICE_ICON_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label htmlFor={`area-summary-${area.id}`} className={labelClass}>
                  Short Summary (Card Subhead)
                </label>
                <input
                  id={`area-summary-${area.id}`}
                  type="text"
                  value={area.summary}
                  onChange={(e) => handleUpdateField(area.id, 'summary', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-3">
                <label htmlFor={`area-desc-${area.id}`} className={labelClass}>
                  Description
                </label>
                <textarea
                  id={`area-desc-${area.id}`}
                  rows={2}
                  value={area.description}
                  onChange={(e) => handleUpdateField(area.id, 'description', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Practice Area?"
        description={`Are you sure you want to remove "${deleteTarget?.title ?? ''}" from the practice areas list? You can restore the original 5 areas anytime with "Reset to Default".`}
        confirmLabel="Remove"
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
