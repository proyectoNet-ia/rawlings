import { useSiteContent } from '../../context/SiteContentContext';

export function ContactEditor() {
  const { content, updateContent } = useSiteContent();

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="font-serif text-xl font-semibold text-navy-900">Contact &amp; Office Details</h2>
      <p className="mt-1 text-sm text-slate-500">
        Changes sync across the Header, Overview Strip, Contact Section, and Footer.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="cms-phone-display" className={labelClass}>
            Phone Display
          </label>
          <input
            id="cms-phone-display"
            type="text"
            value={content.contact.phoneDisplay}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, phoneDisplay: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-phone-href" className={labelClass}>
            Phone Link (tel:)
          </label>
          <input
            id="cms-phone-href"
            type="text"
            value={content.contact.phoneHref}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, phoneHref: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-general-email" className={labelClass}>
            General Inquiries Email
          </label>
          <input
            id="cms-general-email"
            type="email"
            value={content.contact.generalEmail}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, generalEmail: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-direct-email" className={labelClass}>
            Direct Attorney Email
          </label>
          <input
            id="cms-direct-email"
            type="email"
            value={content.contact.directEmail}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, directEmail: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-direct-email-label" className={labelClass}>
            Direct Email Label
          </label>
          <input
            id="cms-direct-email-label"
            type="text"
            value={content.contact.directEmailLabel}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, directEmailLabel: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-attorney-name" className={labelClass}>
            Attorney Name
          </label>
          <input
            id="cms-attorney-name"
            type="text"
            value={content.brand.attorneyName}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                brand: { ...prev.brand, attorneyName: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-address-1" className={labelClass}>
            Street Address
          </label>
          <input
            id="cms-address-1"
            type="text"
            value={content.contact.addressLine1}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, addressLine1: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-address-2" className={labelClass}>
            City, State, ZIP
          </label>
          <input
            id="cms-address-2"
            type="text"
            value={content.contact.addressLine2}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, addressLine2: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-hours" className={labelClass}>
            Business Hours
          </label>
          <input
            id="cms-hours"
            type="text"
            value={content.contact.hours}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, hours: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cms-sla" className={labelClass}>
            Response SLA
          </label>
          <input
            id="cms-sla"
            type="text"
            value={content.contact.responseSla}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, responseSla: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="cms-form-intro" className={labelClass}>
            Contact Section Intro
          </label>
          <textarea
            id="cms-form-intro"
            rows={2}
            value={content.contact.formIntro}
            onChange={(e) =>
              updateContent((prev) => ({
                ...prev,
                contact: { ...prev.contact, formIntro: e.target.value },
              }))
            }
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
