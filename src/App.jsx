import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
  Users,
} from 'lucide-react';

import Navbar from './components/Navbar';
import RoomCard from './components/RoomCard';
import { useRooms } from './hooks/useRooms';
import { getRoomStats, ROOM_CAPACITY } from './utils/validation';

function getInitialDarkMode() {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme) {
    return storedTheme === 'dark';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function MetricCard({ icon, label, value }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-surface-200/80 bg-white/85 px-4 py-4 shadow-sm backdrop-blur-md dark:border-surface-700/70 dark:bg-surface-900/70"
    >
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-surface-800 dark:text-slate-200">
        {icon}
      </div>
      <p className="text-2xl font-semibold leading-none text-surface-900 dark:text-slate-100">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-surface-500 dark:text-slate-400">{label}</p>
    </Motion.div>
  );
}

function ResetModal({ isOpen, onCancel, onConfirm }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Motion.div
            className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <Motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
          >
            <section
              className="w-full max-w-sm rounded-2xl border border-surface-200 bg-white p-6 text-center shadow-2xl dark:border-surface-700 dark:bg-surface-900"
              onClick={(event) => event.stopPropagation()}
              aria-label="Reset confirmation"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-900/35 dark:text-rose-300">
                <AlertTriangle size={20} />
              </div>
              <h3 className="text-lg font-semibold text-surface-900 dark:text-slate-100">Reset all rooms?</h3>
              <p className="mt-1 text-sm text-surface-500 dark:text-slate-400">
                This clears all occupants and cannot be undone.
              </p>
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="btn-ghost flex-1 border border-surface-200 dark:border-surface-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={onConfirm}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500 active:scale-95"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              </div>
            </section>
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const {
    rooms,
    settings,
    addPerson,
    removePerson,
    resetRooms,
    toggleGenderConstraint,
  } = useRooms();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const totalOccupants = useMemo(
    () => rooms.reduce((sum, room) => sum + room.occupants.length, 0),
    [rooms]
  );

  const completedRooms = useMemo(
    () => rooms.filter((room) => getRoomStats(room).isComplete).length,
    [rooms]
  );

  const handleAddPerson = (roomId, formData) => {
    const result = addPerson(roomId, formData);
    if (result.success) {
      toast.success(result.message, { id: 'add-person-success' });
    } else {
      toast.error(result.message, { id: 'add-person-error' });
    }
    return result;
  };

  const handleRemovePerson = (roomId, personId) => {
    removePerson(roomId, personId);
    toast.success('Occupant removed.', { id: 'remove-person' });
  };

  const handleResetRooms = () => {
    resetRooms();
    setConfirmResetOpen(false);
    toast.success('All rooms have been cleared.', { id: 'reset-rooms' });
  };

  const handleToggleGenderConstraint = () => {
    const nextValue = !settings.enforceGenderConstraint;
    toggleGenderConstraint();

    if (nextValue) {
      toast.success('Gender lock enabled. Room gender mixing is blocked.', {
        id: 'gender-setting',
      });
    } else {
      toast('Gender lock disabled. Mixed gender rooms are now allowed.', {
        icon: 'i',
        id: 'gender-setting',
      });
    }
  };

  const metricCards = [
    {
      icon: <Users size={18} />,
      label: 'Total Occupancy',
      value: `${totalOccupants}/12`,
    },
    {
      icon: <Building2 size={18} />,
      label: 'Rooms Complete',
      value: `${completedRooms}/3`,
    },
    {
      icon: settings.enforceGenderConstraint ? <ShieldCheck size={18} /> : <ShieldOff size={18} />,
      label: 'Gender Lock',
      value: settings.enforceGenderConstraint ? 'Enabled' : 'Disabled',
    },
  ];

  return (
    <div className="min-h-screen bg-surface-50 text-surface-900 transition-colors duration-300 dark:bg-surface-950 dark:text-slate-100">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3200,
          style: {
            borderRadius: '14px',
            fontFamily: 'SF Pro Text, SF Pro Display, Avenir Next, Helvetica Neue, sans-serif',
            fontSize: '13px',
            fontWeight: 500,
          },
        }}
      />

      <Navbar
        darkMode={darkMode}
        enforceGenderConstraint={settings.enforceGenderConstraint}
        onToggleDark={() => setDarkMode((value) => !value)}
        onToggleGenderConstraint={handleToggleGenderConstraint}
        onReset={() => setConfirmResetOpen(true)}
      />

      <ResetModal
        isOpen={confirmResetOpen}
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={handleResetRooms}
      />

      <section className="relative overflow-hidden border-b border-surface-200/70 bg-white/85 dark:border-surface-800 dark:bg-surface-900/75">
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-slate-200/80 blur-3xl dark:bg-slate-800/60" />
        <div className="pointer-events-none absolute -right-16 top-0 h-52 w-52 rounded-full bg-sky-100/70 blur-3xl dark:bg-sky-900/20" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-surface-500 dark:text-slate-400">
              Developer Training Facility
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-surface-900 dark:text-slate-100 sm:text-5xl sm:leading-tight">
              Intelligent Room Allocation
              <span className="block text-surface-500 dark:text-slate-300">
                precise constraints, zero backend, beautiful flow.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-surface-600 dark:text-slate-400 sm:text-base">
              Each room holds 1 facilitator and 3 developers with unique skills. Add occupants with instant validation,
              smooth interactions, and durable local persistence.
            </p>
          </Motion.div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {metricCards.map((item) => (
              <MetricCard key={item.label} {...item} />
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-surface-500 dark:text-slate-400">
            Room Progress
          </h2>
          <div className="flex items-center gap-1.5">
            {rooms.map((room) => {
              const stats = getRoomStats(room);
              const occupied = ROOM_CAPACITY - stats.slotsLeft;
              return (
                <span
                  key={room.id}
                  title={`${room.name}: ${occupied}/${ROOM_CAPACITY}`}
                  className={`h-2.5 w-7 rounded-full transition-colors duration-500 ${
                    stats.isComplete
                      ? 'bg-emerald-400'
                      : occupied > 0
                        ? 'bg-sky-400'
                        : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <Motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09 } },
          }}
        >
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onAdd={handleAddPerson}
              onRemove={handleRemovePerson}
            />
          ))}
        </Motion.div>

        <p className="mt-14 text-center text-xs uppercase tracking-[0.16em] text-surface-400 dark:text-slate-600">
          RoomSync | local first | react + tailwind + framer motion
        </p>
      </main>
    </div>
  );
}
