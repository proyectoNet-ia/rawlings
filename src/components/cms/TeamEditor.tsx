import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2, Upload, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { TeamMember } from '../../types/siteContent';
import { ConfirmModal } from '../ui/ConfirmModal';

export function TeamEditor() {
  const { content, updateContent, showToast } = useSiteContent();
  const [deleteTarget, setDeleteTarget] = useState<TeamMember | null>(null);

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30';
  const labelClass = 'mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600';

  const handleAddMember = () => {
    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name: 'New Team Member',
      role: 'Attorney / Legal Staff',
      bio: 'Brief overview of their role, background, and how they support clients at Rawlins Adams Law Firm, PLLC.',
      photoUrl: '',
      linkedinUrl: '',
      twitterUrl: '',
      email: content.contact.generalEmail,
      enabled: true,
    };

    updateContent((prev) => ({
      ...prev,
      teamMembers: [...prev.teamMembers, newMember],
    }));
    showToast('Added a new team member. Remember to save your draft.', 'info');
  };

  const handleUpdateField = <K extends keyof TeamMember>(
    id: string,
    field: K,
    value: TeamMember[K]
  ) => {
    updateContent((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.map((member) =>
        member.id === id ? { ...member, [field]: value } : member
      ),
    }));
  };

  const handlePhotoUpload = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      showToast('Please choose an image under 1.5 MB for local browser preview.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleUpdateField(id, 'photoUrl', reader.result);
        showToast('Team member photo updated in preview.', 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= content.teamMembers.length) return;

    updateContent((prev) => {
      const copy = [...prev.teamMembers];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      return { ...prev, teamMembers: copy };
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    updateContent((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.filter((member) => member.id !== deleteTarget.id),
    }));
    showToast(`Removed "${deleteTarget.name}" from the team list.`, 'info');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-navy-900">Team Section Header</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="cms-team-eyebrow" className={labelClass}>
              Eyebrow
            </label>
            <input
              id="cms-team-eyebrow"
              type="text"
              value={content.teamSection.eyebrow}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  teamSection: { ...prev.teamSection, eyebrow: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cms-team-headline" className={labelClass}>
              Headline
            </label>
            <input
              id="cms-team-headline"
              type="text"
              value={content.teamSection.headline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  teamSection: { ...prev.teamSection, headline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="cms-team-subheadline" className={labelClass}>
              Subheadline
            </label>
            <input
              id="cms-team-subheadline"
              type="text"
              value={content.teamSection.subheadline}
              onChange={(e) =>
                updateContent((prev) => ({
                  ...prev,
                  teamSection: { ...prev.teamSection, subheadline: e.target.value },
                }))
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-serif text-lg font-semibold text-navy-900">Firm Staff &amp; Attorneys</h3>
          <p className="text-sm text-slate-500">
            Manage photos, job titles, bios, and social links shown in the Team section.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddMember}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          <Plus className="h-4 w-4 text-gold-400" />
          <span>Add Team Member</span>
        </button>
      </div>

      <div className="space-y-4">
        {content.teamMembers.map((member, index) => (
          <div
            key={member.id}
            className={`rounded-xl border bg-white p-5 transition ${
              member.enabled ? 'border-slate-200' : 'border-dashed border-slate-300 bg-slate-50/70'
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <p className="font-serif text-lg font-semibold text-navy-900">
                  {member.name || 'Unnamed Team Member'}
                </p>
                <p className="text-xs text-slate-500">
                  Position #{index + 1} · {member.role} ·{' '}
                  {member.enabled ? 'Visible on site' : 'Hidden'}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 disabled:opacity-35"
                  aria-label={`Move ${member.name} up`}
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === content.teamMembers.length - 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 disabled:opacity-35"
                  aria-label={`Move ${member.name} down`}
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateField(member.id, 'enabled', !member.enabled)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    member.enabled
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {member.enabled ? (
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
                  onClick={() => setDeleteTarget(member)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                  aria-label={`Delete ${member.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor={`m-name-${member.id}`} className={labelClass}>
                  Full Name
                </label>
                <input
                  id={`m-name-${member.id}`}
                  type="text"
                  value={member.name}
                  onChange={(e) => handleUpdateField(member.id, 'name', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor={`m-role-${member.id}`} className={labelClass}>
                  Job Title / Position
                </label>
                <input
                  id={`m-role-${member.id}`}
                  type="text"
                  value={member.role}
                  onChange={(e) => handleUpdateField(member.id, 'role', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor={`m-bio-${member.id}`} className={labelClass}>
                  Short Bio
                </label>
                <textarea
                  id={`m-bio-${member.id}`}
                  rows={2}
                  value={member.bio}
                  onChange={(e) => handleUpdateField(member.id, 'bio', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor={`m-photo-${member.id}`} className={labelClass}>
                  Photo URL or Local Upload
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id={`m-photo-${member.id}`}
                    type="text"
                    placeholder="https://... or upload an image"
                    value={
                      member.photoUrl.startsWith('data:')
                        ? '[Uploaded local image]'
                        : member.photoUrl
                    }
                    onChange={(e) => handleUpdateField(member.id, 'photoUrl', e.target.value)}
                    className={inputClass}
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-surface px-4 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5 text-gold-600" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(member.id, e)}
                      className="sr-only"
                    />
                  </label>
                  {member.photoUrl && (
                    <button
                      type="button"
                      onClick={() => handleUpdateField(member.id, 'photoUrl', '')}
                      className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor={`m-linkedin-${member.id}`} className={labelClass}>
                  LinkedIn URL
                </label>
                <input
                  id={`m-linkedin-${member.id}`}
                  type="url"
                  placeholder="https://www.linkedin.com/in/..."
                  value={member.linkedinUrl}
                  onChange={(e) => handleUpdateField(member.id, 'linkedinUrl', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`m-twitter-${member.id}`} className={labelClass}>
                  X / Social URL (Optional)
                </label>
                <input
                  id={`m-twitter-${member.id}`}
                  type="url"
                  placeholder="https://x.com/..."
                  value={member.twitterUrl}
                  onChange={(e) => handleUpdateField(member.id, 'twitterUrl', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor={`m-email-${member.id}`} className={labelClass}>
                  Direct Email
                </label>
                <input
                  id={`m-email-${member.id}`}
                  type="email"
                  placeholder="name@rawfirm.com"
                  value={member.email}
                  onChange={(e) => handleUpdateField(member.id, 'email', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Team Member?"
        description={`Are you sure you want to remove "${deleteTarget?.name ?? ''}" from the team section?`}
        confirmLabel="Remove"
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
