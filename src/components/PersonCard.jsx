// ─── PersonCard Component ─────────────────────────────────────────────────────
// Renders one occupant card with role badge, skill/gender chips, and remove btn.
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Briefcase, Code2, Mars, Venus } from 'lucide-react';

const SKILL_COLORS = {
  HTML:       'skill-html',
  CSS:        'skill-css',
  JavaScript: 'skill-javascript',
};

const SKILL_ICONS = {
  HTML:       '🌐',
  CSS:        '🎨',
  JavaScript: '⚡',
};

export default function PersonCard({ person, onRemove }) {
  const { name, role, skill, gender } = person;
  const isFacilitator = role === 'Facilitator';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.15 } }}
      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      className="group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5
                 bg-surface-50 dark:bg-surface-900/80 border border-surface-200/80
                 dark:border-surface-700/60 hover:border-primary-400/60
                 dark:hover:border-primary-500/40 transition-all duration-200
                 shadow-sm hover:shadow-md"
    >
      {/* Avatar */}
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg
                       ${isFacilitator
                         ? 'bg-gradient-to-br from-primary-500 to-accent-sky text-white'
                         : 'bg-gradient-to-br from-accent-teal/80 to-primary-400/80 text-white'
                       }`}>
        {isFacilitator
          ? <Briefcase size={16} />
          : <Code2 size={16} />
        }
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="truncate text-sm font-semibold text-surface-900 dark:text-white leading-none">
          {name}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Role badge */}
          <span className={`badge text-[10px] font-bold tracking-wide
            ${isFacilitator
              ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
              : 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300'
            }`}>
            {isFacilitator
              ? <Briefcase size={9} />
              : <User size={9} />
            }
            {role}
          </span>

          {/* Skill chip */}
          {!isFacilitator && skill && (
            <span className={`skill-chip ${SKILL_COLORS[skill] ?? ''}`}>
              {SKILL_ICONS[skill]} {skill}
            </span>
          )}
          {isFacilitator && (
            <span className="badge text-[10px] bg-slate-200 text-slate-700
                             dark:bg-slate-700 dark:text-slate-200">
              ✦ All skills
            </span>
          )}

          {/* Gender chip */}
          <span className={gender === 'Male' ? 'gender-male text-[10px]' : 'gender-female text-[10px]'}>
            {gender === 'Male' ? <Mars size={9} /> : <Venus size={9} />}
            {gender}
          </span>
        </div>
      </div>

      {/* Remove */}
      <button
        onClick={onRemove}
        title={`Remove ${name}`}
        className="shrink-0 flex h-7 w-7 items-center justify-center rounded-lg
                   text-surface-400 hover:text-accent-rose hover:bg-rose-50
                   dark:hover:bg-rose-900/30 opacity-0 group-hover:opacity-100
                   transition-all duration-150"
        aria-label={`Remove ${name}`}
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}
