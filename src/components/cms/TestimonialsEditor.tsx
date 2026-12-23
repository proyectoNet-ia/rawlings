import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { TestimonialItem } from '../../types/siteContent';
import { ConfirmModal } from '../ui/ConfirmModal';

export function TestimonialsEditor() {
  const { content, updateContent, showToast } = useSiteContent();
  const [deleteTarget, setDeleteTarget] = useState<TestimonialItem | null>(null);

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30';
  const labelClass = 'mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600';

  const handleAddTestimonial = () => {
    const nextItem: TestimonialItem = {
      id: `testimonial-${Date.now()}`,
      quote:
        'Describe the client experience clearly, focusing on communication, preparation, and service.',
      clientName: 'Client Name',
      location: 'Dallas, TX',
      practiceArea: content.practiceAreas[0]?.title || 'General Legal Inquiry',
      rating: 5,
      enabled: true,
    };

    updateContent((prev) => ({
      ...prev,
      testimonials: [...prev.testimonials, nextItem],
    }));
    showToast('Added a new testimonial. Remember to save your draft.', 'info');
  };

  const handleUpdateField = <K extends keyof TestimonialItem>(
    id: string,
    field: K,
    value: TestimonialItem[K]
  ) => {
    updateContent((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= content.testimonials.length) return;

    updateContent((prev) => {
      const copy = [...prev.testimonials];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      return { ...prev, testimonials: copy };
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    updateContent((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((item) => item.id !== deleteTarget.id),
    }));
    showToast(`Removed testimonial from "${deleteTarget.clientName}".`, 'info');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">
          Testimonials Section Header
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="cms-t-eyebrow" className={labelClass}>
              Eyebrow
            </label>
            <input
              id="cms-t-eyebrow"
              type="text"
              value={content.testimonialsSection.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  testimonialsSection: { ...prev.testimonialsSection, eyebrow: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cms-t-headline" className={labelClass}>
              Headline
            </label>
            <input
              id="cms-t-headline"
              type="text"
              value={content.testimonialsSection.headline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  testimonialsSection: { ...prev.testimonialsSection, headline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="cms-t-subheadline" className={labelClass}>
              Subheadline
            </label>
            <input
              id="cms-t-subheadline"
              type="text"
              value={content.testimonialsSection.subheadline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  testimonialsSection: {
                    ...prev.testimonialsSection,
                    subheadline: e.target.value,
                  },
                }))
              }
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="cms-t-disclaimer" className={labelClass}>
              Texas Bar Disclaimer Note
            </label>
            <input
              id="cms-t-disclaimer"
              type="text"
              value={content.testimonialsSection.disclaimer}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  testimonialsSection: {
                    ...prev.testimonialsSection,
                    disclaimer: e.target.value,
                  },
                }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-serif text-lg font-semibold text-navy-900">Carousel Slides</h3>
          <p className="text-sm text-slate-500">
            Add, edit, reorder, or hide testimonials in the public carousel.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddTestimonial}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          <Plus className="h-4 w-4 text-gold-400" />
          <span>Add Testimonial</span>
        </button>
      </div>

      <div className="space-y-4">
        {content.testimonials.map((item, index) => (
          <div
            key={item.id}
            className={`rounded-xl border bg-white p-5 transition ${
              item.enabled ? 'border-slate-200' : 'border-dashed border-slate-300 bg-slate-50/70'
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <p className="font-serif text-lg font-semibold text-navy-900">
                  {item.clientName || 'Unnamed Client'}
                </p>
                <p className="text-xs text-slate-500">
                  Slide #{index + 1} · {item.practiceArea} ·{' '}
                  {item.enabled ? 'Visible in carousel' : 'Hidden'}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 disabled:opacity-35"
                  aria-label={`Move ${item.clientName} up`}
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === content.testimonials.length - 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 disabled:opacity-35"
                  aria-label={`Move ${item.clientName} down`}
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateField(item.id, 'enabled', !item.enabled)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    item.enabled
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {item.enabled ? (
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
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                  aria-label={`Delete ${item.clientName}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label htmlFor={`t-name-${item.id}`} className={labelClass}>
                  Client Name
                </label>
                <input
                  id={`t-name-${item.id}`}
                  type="text"
                  value={item.clientName}
                  onChange={(e) => handleUpdateField(item.id, 'clientName', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor={`t-loc-${item.id}`} className={labelClass}>
                  City / State
                </label>
                <input
                  id={`t-loc-${item.id}`}
                  type="text"
                  value={item.location}
                  onChange={(e) => handleUpdateField(item.id, 'location', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor={`t-area-${item.id}`} className={labelClass}>
                  Practice Area Tag
                </label>
                <input
                  id={`t-area-${item.id}`}
                  type="text"
                  value={item.practiceArea}
                  onChange={(e) => handleUpdateField(item.id, 'practiceArea', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-3">
                <label htmlFor={`t-quote-${item.id}`} className={labelClass}>
                  Testimonial Quote
                </label>
                <textarea
                  id={`t-quote-${item.id}`}
                  rows={3}
                  value={item.quote}
                  onChange={(e) => handleUpdateField(item.id, 'quote', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Testimonial?"
        description={`Are you sure you want to remove the testimonial from "${deleteTarget?.clientName ?? ''}"?`}
        confirmLabel="Remove"
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
