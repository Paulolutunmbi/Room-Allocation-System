import { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  AlertTriangle,
  Braces,
  Briefcase,
  CheckCircle2,
  FileCode2,
  Mars,
  Palette,
  Plus,
  Users,
  Venus,
} from 'lucide-react';
import PersonCard from './PersonCard';
import AddPersonModal from './AddPersonModal';
import { getRoomStats, ROOM_CAPACITY } from '../utils/validation';

const SKILL_META = {
  HTML: { Icon: FileCode2 },
  CSS: { Icon: Palette },
  JavaScript: { Icon: Braces },
};

export default function RoomCard({ room, onAdd, onRemove }) {
  const [modalOpen, setModalOpen] = useState(false);
  const stats = getRoomStats(room);

  const handleAdd = (formData) => onAdd(room.id, formData);
  const slotsFilled = ROOM_CAPACITY - stats.slotsLeft;

  return (
    <>
      <Motion.article
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        className={`panel panel-hover relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-ash-card shadow-lg
          ${stats.isComplete ? 'ring-1 ring-accent/30' : ''}`}
      >
        {stats.isComplete && <div className="h-1 w-full bg-accent" />}

        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-text-primary">{room.name}</h2>
              {stats.isComplete && (
                <span className="badge border-accent/40 bg-accent/15 text-accent">
                  <CheckCircle2 className="h-4 w-4" />
                  Complete
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-text-secondary">
              {slotsFilled} / {ROOM_CAPACITY} occupied
              {stats.gender && (
                <span className="ml-2 inline-flex items-center gap-1 text-text-muted">
                  {stats.gender === 'Male' ? <Mars className="h-3.5 w-3.5" /> : <Venus className="h-3.5 w-3.5" />}
                  {stats.gender}
                </span>
              )}
            </p>
          </div>

          <div className="relative h-12 w-12 shrink-0" aria-label={`${slotsFilled} of ${ROOM_CAPACITY} slots filled`}>
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="3" className="stroke-white/10" />
              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                strokeWidth="3"
                strokeDasharray={`${(slotsFilled / ROOM_CAPACITY) * 100} 100`}
                strokeLinecap="round"
                className={`${stats.isComplete ? 'stroke-accent' : 'stroke-gray-500'} transition-all duration-500`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-text-primary">
              {stats.slotsLeft}
            </span>
          </div>
        </div>

        <div className="mx-5 mb-4 grid grid-cols-3 divide-x divide-white/5 overflow-hidden rounded-xl border border-white/5 bg-ash-secondary">
          {[
            {
              icon: <Briefcase className="h-4 w-4" />,
              label: 'Facilitator',
              value: `${stats.facilitatorCount}/1`,
              ok: stats.facilitatorCount === 1,
            },
            {
              icon: <Braces className="h-4 w-4" />,
              label: 'Developers',
              value: `${stats.developerCount}/3`,
              ok: stats.developerCount === 3,
            },
            {
              icon: <Users className="h-4 w-4" />,
              label: 'Slots left',
              value: stats.slotsLeft,
              ok: stats.slotsLeft === 0,
            },
          ].map(({ icon, label, value, ok }) => (
            <div key={label} className="flex flex-col items-center gap-1 px-2 py-3">
              <span className={ok ? 'text-accent' : 'text-text-muted'}>{icon}</span>
              <span className={ok ? 'text-sm font-semibold text-accent' : 'text-sm font-semibold text-text-primary'}>
                {value}
              </span>
              <span className="text-[10px] text-text-muted">{label}</span>
            </div>
          ))}
        </div>

        <div className="mx-5 mb-4 flex flex-col gap-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted">Skills</p>
          <div className="flex flex-wrap gap-1.5">
            {['HTML', 'CSS', 'JavaScript'].map((skill) => {
              const taken = stats.skills.includes(skill);
              const Icon = SKILL_META[skill].Icon;
              return (
                <span key={skill} className={taken ? 'chip-active' : 'chip-muted'}>
                  <Icon className="h-3.5 w-3.5" />
                  {skill}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mx-5 mb-5 flex min-h-[64px] flex-col gap-2">
          {room.occupants.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 bg-ash-secondary/60 py-6 text-text-muted">
              <Users className="h-5 w-5" />
              <p className="text-xs">No occupants yet</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {room.occupants.map((person) => (
                <PersonCard key={person.id} person={person} onRemove={() => onRemove(room.id, person.id)} />
              ))}
            </AnimatePresence>
          )}
        </div>

        <div className="mt-auto px-5 pb-5">
          <button
            id={`add-person-room-${room.id}`}
            onClick={() => setModalOpen(true)}
            disabled={stats.slotsLeft === 0}
            className={stats.slotsLeft === 0 ? 'btn-secondary w-full opacity-80' : 'btn-primary w-full'}
            type="button"
          >
            {stats.slotsLeft === 0 ? (
              <>
                <AlertTriangle className="h-4 w-4" />
                Room Full
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add Person
              </>
            )}
          </button>
        </div>
      </Motion.article>

      <AddPersonModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAdd}
        roomName={room.name}
      />
    </>
  );
}
