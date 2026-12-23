import React from 'react';
import { Upload, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

export function HeroEditor() {
  const { content, updateContent, showToast } = useSiteContent();

  const handleImageFileChange = (
    field: 'founderPhotoUrl' | 'partnerPhotoUrl',
    label: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      showToast('Please choose an image under 1.5 MB for local browser preview.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateContent((prev) => ({
          ...prev,
          overview: { ...prev.overview, [field]: reader.result as string },
        }));
        showToast(`${label} updated in preview.`, 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">Hero &amp; Brand Identity</h2>
        <p className="mt-1 text-sm text-slate-500">
          Updates appear immediately when you preview the public site.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="cms-firm-name" className={labelClass}>
              Firm Name
            </label>
            <input
              id="cms-firm-name"
              type="text"
              value={content.brand.firmName}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  brand: { ...prev.brand, firmName: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-statewide-badge" className={labelClass}>
              Statewide Badge
            </label>
            <input
              id="cms-statewide-badge"
              type="text"
              value={content.brand.statewideBadge}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  brand: { ...prev.brand, statewideBadge: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cms-brand-tagline" className={labelClass}>
              Header Tagline
            </label>
            <input
              id="cms-brand-tagline"
              type="text"
              value={content.brand.tagline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  brand: { ...prev.brand, tagline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cms-hero-eyebrow" className={labelClass}>
              Hero Eyebrow
            </label>
            <input
              id="cms-hero-eyebrow"
              type="text"
              value={content.hero.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, eyebrow: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cms-hero-headline" className={labelClass}>
              Hero H1 Headline
            </label>
            <input
              id="cms-hero-headline"
              type="text"
              value={content.hero.headline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, headline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="cms-hero-subheadline" className={labelClass}>
              Hero Subheadline
            </label>
            <textarea
              id="cms-hero-subheadline"
              rows={3}
              value={content.hero.subheadline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, subheadline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-primary-cta" className={labelClass}>
              Primary CTA Label
            </label>
            <input
              id="cms-primary-cta"
              type="text"
              value={content.hero.primaryCtaLabel}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, primaryCtaLabel: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-secondary-cta" className={labelClass}>
              Secondary CTA Label (Phone)
            </label>
            <input
              id="cms-secondary-cta"
              type="text"
              value={content.hero.secondaryCtaLabel}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, secondaryCtaLabel: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">
          High-Impact Conversion CTA Banner
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="cms-cta-eyebrow" className={labelClass}>
              Eyebrow Badge
            </label>
            <input
              id="cms-cta-eyebrow"
              type="text"
              value={content.ctaBanner.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaBanner: { ...prev.ctaBanner, eyebrow: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="cms-cta-headline" className={labelClass}>
              CTA Headline
            </label>
            <input
              id="cms-cta-headline"
              type="text"
              value={content.ctaBanner.headline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaBanner: { ...prev.ctaBanner, headline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="cms-cta-subheadline" className={labelClass}>
              CTA Subheadline
            </label>
            <textarea
              id="cms-cta-subheadline"
              rows={2}
              value={content.ctaBanner.subheadline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaBanner: { ...prev.ctaBanner, subheadline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cms-cta-primary" className={labelClass}>
              Primary Button Label
            </label>
            <input
              id="cms-cta-primary"
              type="text"
              value={content.ctaBanner.primaryCtaLabel}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaBanner: { ...prev.ctaBanner, primaryCtaLabel: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cms-cta-secondary" className={labelClass}>
              Secondary Call Button Label
            </label>
            <input
              id="cms-cta-secondary"
              type="text"
              value={content.ctaBanner.secondaryCtaLabel}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  ctaBanner: { ...prev.ctaBanner, secondaryCtaLabel: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">About / Overview Section</h2>
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="cms-overview-headline" className={labelClass}>
              Section Headline
            </label>
            <input
              id="cms-overview-headline"
              type="text"
              value={content.overview.headline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  overview: { ...prev.overview, headline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cms-overview-primary" className={labelClass}>
              Primary Paragraph
            </label>
            <textarea
              id="cms-overview-primary"
              rows={3}
              value={content.overview.bodyPrimary}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  overview: { ...prev.overview, bodyPrimary: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cms-overview-secondary" className={labelClass}>
              Secondary Paragraph
            </label>
            <textarea
              id="cms-overview-secondary"
              rows={3}
              value={content.overview.bodySecondary}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  overview: { ...prev.overview, bodySecondary: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h3 className="text-sm font-semibold text-navy-900">
              Founder &amp; Partner Portrait Cards
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="cms-founder-name" className={labelClass}>
                  Founder Name
                </label>
                <input
                  id="cms-founder-name"
                  type="text"
                  value={content.overview.founderName}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      overview: { ...prev.overview, founderName: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cms-founder-title" className={labelClass}>
                  Founder Title
                </label>
                <input
                  id="cms-founder-title"
                  type="text"
                  value={content.overview.founderTitle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      overview: { ...prev.overview, founderTitle: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="cms-founder-credentials" className={labelClass}>
                  Founder Credentials / Jurisdiction Line
                </label>
                <input
                  id="cms-founder-credentials"
                  type="text"
                  value={content.overview.founderCredentials}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      overview: { ...prev.overview, founderCredentials: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="cms-founder-photo-url" className={labelClass}>
                  Founder Photo URL or Local Upload
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="cms-founder-photo-url"
                    type="text"
                    placeholder="https://... or upload an image file"
                    value={
                      content.overview.founderPhotoUrl.startsWith('data:')
                        ? '[Uploaded local image]'
                        : content.overview.founderPhotoUrl
                    }
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        overview: { ...prev.overview, founderPhotoUrl: e.target.value },
                      }))
                    }
                    className={inputClass}
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-surface px-4 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5 text-gold-600" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageFileChange('founderPhotoUrl', 'Founder photo', e)}
                      className="sr-only"
                    />
                  </label>
                  {content.overview.founderPhotoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          overview: { ...prev.overview, founderPhotoUrl: '' },
                        }))
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                      title="Clear photo"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 md:col-span-2" />

              <div>
                <label htmlFor="cms-partner-name" className={labelClass}>
                  Partner Name
                </label>
                <input
                  id="cms-partner-name"
                  type="text"
                  value={content.overview.partnerName}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      overview: { ...prev.overview, partnerName: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cms-partner-title" className={labelClass}>
                  Partner Title
                </label>
                <input
                  id="cms-partner-title"
                  type="text"
                  value={content.overview.partnerTitle}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      overview: { ...prev.overview, partnerTitle: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="cms-partner-credentials" className={labelClass}>
                  Partner Credentials / Jurisdiction Line
                </label>
                <input
                  id="cms-partner-credentials"
                  type="text"
                  value={content.overview.partnerCredentials}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      overview: { ...prev.overview, partnerCredentials: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="cms-partner-photo-url" className={labelClass}>
                  Partner Photo URL or Local Upload
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="cms-partner-photo-url"
                    type="text"
                    placeholder="https://... or upload an image file"
                    value={
                      content.overview.partnerPhotoUrl.startsWith('data:')
                        ? '[Uploaded local image]'
                        : content.overview.partnerPhotoUrl
                    }
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        overview: { ...prev.overview, partnerPhotoUrl: e.target.value },
                      }))
                    }
                    className={inputClass}
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-surface px-4 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5 text-gold-600" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageFileChange('partnerPhotoUrl', 'Partner photo', e)}
                      className="sr-only"
                    />
                  </label>
                  {content.overview.partnerPhotoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          overview: { ...prev.overview, partnerPhotoUrl: '' },
                        }))
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                      title="Clear photo"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
