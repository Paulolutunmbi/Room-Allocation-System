// ─── RoomCard Component ───────────────────────────────────────────────────────
// Displays one room: capacity ring, occupant list (animated), stats row,
// and the "Add Person" button that opens the modal.

import { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { UserPlus, CheckCircle2, Users, Briefcase, Code2, AlertTriangle, Mars, Venus } from 'lucide-react';
import PersonCard from './PersonCard';
import AddPersonModal from './AddPersonModal';
import { getRoomStats, ROOM_CAPACITY } from '../utils/validation';

// Skill display metadata
const SKILL_META = {
  HTML:       { emoji: '🌐', cls: 'bg-orange-400' },
  CSS:        { emoji: '🎨', cls: 'bg-blue-400' },
  JavaScript: { emoji: '⚡', cls: 'bg-yellow-400' },
};

export default function RoomCard({ room, onAdd, onRemove }) {
  const [modalOpen, setModalOpen] = useState(false);
  const stats = getRoomStats(room);

  const handleAdd = (formData) => onAdd(room.id, formData);

  // Capacity ring segments (4 slots)
  const slotsFilled = ROOM_CAPACITY - stats.slotsLeft;

  return (
    <>
      <Motion.article
        layout
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        className={`relative flex flex-col rounded-2xl border transition-all duration-300
          bg-white dark:bg-surface-800
          ${stats.isComplete
            ? 'border-emerald-400/60 dark:border-emerald-500/40 shadow-[0_0_0_1px_rgba(52,211,153,0.3)]'
            : 'border-surface-200 dark:border-surface-700/60'}
          hover:border-primary-400/50 dark:hover:border-primary-500/40
          hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-xl shadow-card dark:shadow-card-dark`}
      >
        {/* Completion ribbon */}
        <AnimatePresence>
          {stats.isComplete && (
            <Motion.div
              key="ribbon"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, scaleX: 0 }}
              className="h-1 w-full rounded-t-2xl bg-gradient-to-r from-emerald-400 to-teal-400"
            />
          )}
        </AnimatePresence>

        {/* ── Card Header ── */}
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4">
          {/* Title + status */}
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-surface-900 dark:text-white">{room.name}</h2>
              {stats.isComplete && (
                <Motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="badge bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 text-[10px] font-bold"
                >
                  <CheckCircle2 size={10} /> Complete
                </Motion.span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-surface-500 dark:text-slate-400">
              {slotsFilled} / {ROOM_CAPACITY} occupied
              {stats.gender && (
                <span className="ml-2 inline-flex items-center gap-0.5">
                  {stats.gender === 'Male'
                    ? <Mars size={11} className="text-sky-500" />
                    : <Venus size={11} className="text-pink-500" />
                  }
                  {stats.gender} room
                </span>
              )}
            </p>
          </div>

          {/* Capacity ring */}
          <div className="relative shrink-0 h-12 w-12" aria-label={`${slotsFilled} of ${ROOM_CAPACITY} slots filled`}>
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle cx="18" cy="18" r="15.9"
                      fill="none" strokeWidth="3"
                      className="stroke-surface-200 dark:stroke-surface-700" />
              <circle cx="18" cy="18" r="15.9"
                      fill="none" strokeWidth="3"
                      strokeDasharray={`${(slotsFilled / ROOM_CAPACITY) * 100} 100`}
                      strokeLinecap="round"
                      className={`transition-all duration-700 ease-out
                        ${stats.isComplete
                          ? 'stroke-emerald-400'
                          : slotsFilled >= 3 ? 'stroke-amber-400' : 'stroke-primary-500'
                        }`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center
                             text-xs font-bold text-surface-700 dark:text-slate-200">
              {stats.slotsLeft}
            </span>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="mx-5 mb-4 grid grid-cols-3 divide-x divide-surface-100 dark:divide-surface-700/60
                         rounded-xl border border-surface-100 dark:border-surface-700/60
                         bg-surface-50/80 dark:bg-surface-900/50 overflow-hidden">
          {[
            { icon: <Briefcase size={13} />, label: 'Facilitator', value: `${stats.facilitatorCount}/1`,
              ok: stats.facilitatorCount === 1 },
            { icon: <Code2 size={13} />,     label: 'Developers',  value: `${stats.developerCount}/3`,
              ok: stats.developerCount === 3 },
            { icon: <Users size={13} />,     label: 'Slots left',  value: stats.slotsLeft,
              ok: stats.slotsLeft === 0 },
          ].map(({ icon, label, value, ok }) => (
            <div key={label} className="flex flex-col items-center py-2.5 px-2 gap-0.5">
              <span className={`${ok ? 'text-emerald-500' : 'text-surface-400 dark:text-slate-500'}`}>{icon}</span>
              <span className={`text-sm font-bold ${ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-surface-700 dark:text-slate-200'}`}>
                {value}
              </span>
              <span className="text-[10px] text-surface-400 dark:text-slate-500">{label}</span>
            </div>
          ))}
        </div>

        {/* ── Skill distribution ── */}
        <div className="mx-5 mb-4 flex flex-col gap-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-surface-400 dark:text-slate-500">
            Skills
          </p>
          <div className="flex gap-1.5 flex-wrap">
            {['HTML', 'CSS', 'JavaScript'].map(skill => {
              const taken = stats.skills.includes(skill);
              const meta  = SKILL_META[skill];
              return (
                <span key={skill}
                      className={`badge text-[10px] font-semibold transition-all duration-300
                        ${taken
                          ? skill === 'HTML'       ? 'skill-html'
                            : skill === 'CSS'      ? 'skill-css'
                            : 'skill-javascript'
                          : 'bg-surface-100 dark:bg-surface-700/60 text-surface-400 dark:text-slate-500 line-through'
                        }`}>
                  {meta.emoji} {skill}
                  {taken && <span className="ml-1 text-[8px]">✓</span>}
                </span>
              );
            })}
          </div>
        </div>

        {/* ── Occupant list ── */}
        <div className="mx-5 mb-5 flex flex-col gap-2 min-h-[60px]">
          {room.occupants.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center py-6 gap-2
                            rounded-xl border-2 border-dashed border-surface-200 dark:border-surface-700/60
                            text-surface-400 dark:text-slate-500">
              <Users size={22} strokeWidth={1.5} />
              <p className="text-xs">No occupants yet</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {room.occupants.map(person => (
                <PersonCard
                  key={person.id}
                  person={person}
                  onRemove={() => onRemove(room.id, person.id)}
                />
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* ── Add person button ── */}
        <div className="px-5 pb-5 mt-auto">
          <button
            id={`add-person-room-${room.id}`}
            onClick={() => setModalOpen(true)}
            disabled={stats.slotsLeft === 0}
            className="btn-primary w-full disabled:opacity-40"
          >
            {stats.slotsLeft === 0 ? (
              <><AlertTriangle size={15} /> Room Full</>
            ) : (
              <><UserPlus size={15} /> Add Person</>
            )}
          </button>
        </div>
      </Motion.article>

      {/* Modal — rendered per card to keep open state isolated */}
      <AddPersonModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAdd}
        roomName={room.name}
      />
    </>
  );
}
