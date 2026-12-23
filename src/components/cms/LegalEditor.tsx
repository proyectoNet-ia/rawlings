import { useSiteContent } from '../../context/SiteContentContext';

export function LegalEditor() {
  const { content, updateContent } = useSiteContent();

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">Editorial Quote Block</h2>
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="cms-quote-text" className={labelClass}>
              Quote Text
            </label>
            <textarea
              id="cms-quote-text"
              rows={3}
              value={content.quote.text}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  quote: { ...prev.quote, text: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="cms-quote-attribution" className={labelClass}>
                Attribution
              </label>
              <input
                id="cms-quote-attribution"
                type="text"
                value={content.quote.attribution}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    quote: { ...prev.quote, attribution: e.target.value },
                  }))
                }
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cms-quote-note" className={labelClass}>
                Supporting Note
              </label>
              <input
                id="cms-quote-note"
                type="text"
                value={content.quote.contextNote}
                onChange={(e) =>
                  updateContent((prev) => ({
                    ...prev,
                    quote: { ...prev.quote, contextNote: e.target.value },
                  }))
                }
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">
          Legal Notices, Billing &amp; Compliance
        </h2>
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="cms-non-confidentiality" className={labelClass}>
              Form Non-Confidentiality &amp; Conflict Warning
            </label>
            <textarea
              id="cms-non-confidentiality"
              rows={3}
              value={content.contact.nonConfidentialityNotice}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, nonConfidentialityNotice: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-licensing-note" className={labelClass}>
              Statewide Licensing Note
            </label>
            <input
              id="cms-licensing-note"
              type="text"
              value={content.legal.statewideLicensingNote}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  legal: { ...prev.legal, statewideLicensingNote: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-billing-terms" className={labelClass}>
              Billing Terms Summary
            </label>
            <textarea
              id="cms-billing-terms"
              rows={3}
              value={content.legal.billingTermsSummary}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  legal: { ...prev.legal, billingTermsSummary: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-advertising-notice" className={labelClass}>
              Attorney Advertising Disclaimer
            </label>
            <textarea
              id="cms-advertising-notice"
              rows={3}
              value={content.legal.attorneyAdvertisingNotice}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  legal: { ...prev.legal, attorneyAdvertisingNotice: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cms-copyright" className={labelClass}>
              Copyright Line
            </label>
            <input
              id="cms-copyright"
              type="text"
              value={content.legal.copyrightText}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  legal: { ...prev.legal, copyrightText: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
