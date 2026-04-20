import { motion as Motion } from 'framer-motion';
import { Briefcase, Braces, FileCode2, Mars, Palette, User, Venus, X } from 'lucide-react';

const SKILL_META = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
};

export default function PersonCard({ person, onRemove }) {
  const { name, role, skill, gender } = person;
  const isFacilitator = role === 'Facilitator';
  const SkillIcon = skill ? SKILL_META[skill] : null;

  return (
    <Motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
      className="group relative flex items-center gap-3 rounded-xl border border-white/5 bg-ash-secondary px-3.5 py-2.5 transition-all duration-200 hover:border-white/10"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-ash-card text-gray-300">
        {isFacilitator ? <Briefcase className="h-4 w-4" /> : <User className="h-4 w-4" />}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="truncate text-sm font-medium leading-none text-text-primary">{name}</p>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={isFacilitator ? 'chip-active' : 'chip-muted'}>
            {isFacilitator ? <Briefcase className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
            {role}
          </span>

          {!isFacilitator && SkillIcon && (
            <span className="chip-muted">
              <SkillIcon className="h-3.5 w-3.5" />
              {skill}
            </span>
          )}

          {isFacilitator && (
            <span className="chip-muted">
              <Braces className="h-3.5 w-3.5" />
              All skills
            </span>
          )}

          <span className="chip-muted">
            {gender === 'Male' ? <Mars className="h-3.5 w-3.5" /> : <Venus className="h-3.5 w-3.5" />}
            {gender}
          </span>
        </div>
      </div>

      <button
        onClick={onRemove}
        title={`Remove ${name}`}
        type="button"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-transparent text-gray-400 opacity-0 transition-all duration-150 hover:border-white/10 hover:bg-white/5 hover:text-white group-hover:opacity-100"
        aria-label={`Remove ${name}`}
      >
        <X className="h-4 w-4" />
      </button>
    </Motion.div>
  );
}
