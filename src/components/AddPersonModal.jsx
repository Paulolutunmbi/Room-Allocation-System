import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  AlertCircle,
  Briefcase,
  Braces,
  CheckCircle2,
  FileCode2,
  Loader2,
  Mars,
  Palette,
  User,
  UserPlus,
  Venus,
  X,
} from 'lucide-react';
import { DEVELOPER_SKILLS, GENDERS, ROLES } from '../utils/validation';

const INITIAL_FORM = {
  name: '',
  role: '',
  skill: '',
  gender: '',
};

const SKILL_META = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
};

export default function AddPersonModal({ isOpen, onClose, onAdd, roomName }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = useCallback(() => {
    setForm(INITIAL_FORM);
    setError('');
    setLoading(false);
    onClose();
  }, [onClose]);

  const handleChange = (field, value) => {
    setError('');
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'role' && value !== 'Developer') {
        next.skill = '';
      }
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const result = onAdd(form);
      if (!result.success) {
        setError(result.message);
        setLoading(false);
      } else {
        setLoading(false);
        handleClose();
      }
    }, 220);
  };

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Motion.div
            key="modal-backdrop"
            className="fixed inset-0 z-50 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          <Motion.div
            key="modal-shell"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Add person to ${roomName}`}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
          >
            <section
              className="w-full max-w-md rounded-xl border border-white/5 bg-ash-secondary p-5 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-ash-card text-gray-300">
                    <UserPlus className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">Add Person</h3>
                    <p className="text-xs text-text-secondary">{roomName}</p>
                  </div>
                </div>
                <button type="button" onClick={handleClose} className="btn-ghost !p-1.5" aria-label="Close modal">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="person-name" className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                    Full Name
                  </label>
                  <input
                    id="person-name"
                    className="field"
                    type="text"
                    value={form.name}
                    onChange={(event) => handleChange('name', event.target.value)}
                    placeholder="e.g. Alex Johnson"
                    autoFocus
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="person-role" className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                    Role
                  </label>
                  <select
                    id="person-role"
                    className="field"
                    value={form.role}
                    onChange={(event) => handleChange('role', event.target.value)}
                    required
                  >
                    <option value="">Select a role...</option>
                    {ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                <AnimatePresence>
                  {form.role === 'Developer' && (
                    <Motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-1.5 overflow-hidden"
                    >
                      <label htmlFor="person-skill" className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                        Skill
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {DEVELOPER_SKILLS.map((skill) => {
                          const SkillIcon = SKILL_META[skill];
                          const selected = form.skill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleChange('skill', skill)}
                              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-2 py-2 text-xs font-medium transition-all
                                ${selected
                                  ? 'border-accent/40 bg-accent/15 text-accent'
                                  : 'border-white/10 bg-ash-card text-text-secondary hover:border-white/20'
                                }`}
                            >
                              <SkillIcon className="h-4 w-4" />
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </Motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">Gender</label>
                  <div className="grid grid-cols-2 gap-2">
                    {GENDERS.map((gender) => {
                      const selected = form.gender === gender;
                      return (
                        <button
                          key={gender}
                          type="button"
                          onClick={() => handleChange('gender', gender)}
                          className={`inline-flex items-center justify-center gap-2 rounded-xl border py-2 text-sm font-medium transition-all
                            ${selected
                              ? 'border-accent/40 bg-accent/15 text-accent'
                              : 'border-white/10 bg-ash-card text-text-secondary hover:border-white/20'
                            }`}
                        >
                          {gender === 'Male' ? <Mars className="h-4 w-4" /> : <Venus className="h-4 w-4" />}
                          {gender}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <Motion.div
                      key="error"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300"
                      role="alert"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </Motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center gap-2 pt-1">
                  <button type="button" onClick={handleClose} className="btn-secondary flex-1">
                    <X className="h-4 w-4" />
                    Cancel
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1">
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving
                      </>
                    ) : (
                      <>
                        {form.role === 'Facilitator' ? <Briefcase className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                        Add Person
                      </>
                    )}
                  </button>
                </div>
              </form>
            </section>
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
