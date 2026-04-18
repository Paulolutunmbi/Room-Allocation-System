// ─── AddPersonModal Component ─────────────────────────────────────────────────
// Sheet modal with animated overlay. All field state lives here; validation
// is delegated to utils/validation.js via the useRooms hook.

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { X, UserPlus, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { DEVELOPER_SKILLS, ROLES, GENDERS } from '../utils/validation';

const INITIAL_FORM = {
  name:   '',
  role:   '',
  skill:  '',
  gender: '',
};

export default function AddPersonModal({ isOpen, onClose, onAdd, roomName }) {
  const [form,    setForm]    = useState(INITIAL_FORM);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = useCallback(() => {
    setForm(INITIAL_FORM);
    setError('');
    setLoading(false);
    onClose();
  }, [onClose]);

  const handleChange = (field, value) => {
    setError('');
    setForm(prev => {
      const next = { ...prev, [field]: value };
      // Clear skill if switching away from Developer
      if (field === 'role' && value !== 'Developer') next.skill = '';
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Micro-delay so button gives tactile "loading" feedback
    setTimeout(() => {
      const result = onAdd(form);
      if (!result.success) {
        setError(result.message);
        setLoading(false);
      } else {
        setLoading(false);
        handleClose();
      }
    }, 280);
  };

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') handleClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <Motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Panel */}
          <Motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Add person to ${roomName}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <div
              className="relative w-full max-w-md rounded-2xl bg-white dark:bg-surface-800
                         shadow-2xl border border-surface-200/60 dark:border-surface-700/60
                         overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header gradient strip */}
              <div className="h-1.5 w-full bg-gradient-to-r from-primary-500 via-accent-sky to-accent-teal" />

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b
                              border-surface-100 dark:border-surface-700/60">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg
                                   bg-primary-50 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400">
                    <UserPlus size={16} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-surface-900 dark:text-white">Add Person</p>
                    <p className="text-xs text-surface-500 dark:text-slate-400">{roomName}</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="btn-ghost !p-1.5"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4" noValidate>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="person-name" className="text-xs font-semibold uppercase tracking-wide
                                                           text-surface-500 dark:text-slate-400">
                    Full Name
                  </label>
                  <input
                    id="person-name"
                    type="text"
                    className="field"
                    placeholder="e.g. Alex Johnson"
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    autoFocus
                    required
                  />
                </div>

                {/* Role */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="person-role" className="text-xs font-semibold uppercase tracking-wide
                                                           text-surface-500 dark:text-slate-400">
                    Role
                  </label>
                  <select
                    id="person-role"
                    className="field"
                    value={form.role}
                    onChange={e => handleChange('role', e.target.value)}
                    required
                  >
                    <option value="">Select a role…</option>
                    {ROLES.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Skill — only shown for Developers */}
                <AnimatePresence>
                  {form.role === 'Developer' && (
                    <Motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden flex flex-col gap-1.5"
                    >
                      <label htmlFor="person-skill" className="text-xs font-semibold uppercase
                                                                 tracking-wide text-surface-500 dark:text-slate-400">
                        Skill
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {DEVELOPER_SKILLS.map(s => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => handleChange('skill', s)}
                            className={`rounded-xl border-2 py-2 text-xs font-bold transition-all duration-150
                              ${form.skill === s
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                                : 'border-surface-200 dark:border-surface-700 text-surface-600 dark:text-slate-300 hover:border-primary-400'
                              }`}
                          >
                            {s === 'HTML' ? '🌐' : s === 'CSS' ? '🎨' : '⚡'} {s}
                          </button>
                        ))}
                      </div>
                    </Motion.div>
                  )}
                </AnimatePresence>

                {/* Gender */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide
                                    text-surface-500 dark:text-slate-400">
                    Gender
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {GENDERS.map(g => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => handleChange('gender', g)}
                        className={`rounded-xl border-2 py-2.5 text-sm font-semibold transition-all duration-150
                          ${form.gender === g
                            ? g === 'Male'
                              ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300'
                              : 'border-pink-500 bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300'
                            : 'border-surface-200 dark:border-surface-700 text-surface-600 dark:text-slate-300 hover:border-surface-400'
                          }`}
                      >
                        {g === 'Male' ? '♂ Male' : '♀ Female'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error message */}
                <AnimatePresence>
                  {error && (
                    <Motion.div
                      key="error"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-800
                                 bg-rose-50 dark:bg-rose-900/20 px-3.5 py-2.5 text-sm text-rose-700 dark:text-rose-300"
                      role="alert"
                    >
                      <AlertCircle size={15} className="mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </Motion.div>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <button
                  type="submit"
                  id="submit-add-person"
                  disabled={loading}
                  className="btn-primary mt-1"
                >
                  {loading ? (
                    <><Loader2 size={15} className="animate-spin" /> Adding…</>
                  ) : (
                    <><CheckCircle2 size={15} /> Add to {roomName}</>
                  )}
                </button>
              </form>
            </div>
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
