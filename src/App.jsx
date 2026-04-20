import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
  AlertTriangle,
  CheckCircle2,
  LayoutGrid,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
  User,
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
      className="panel panel-hover rounded-2xl border border-white/5 bg-ash-card px-4 py-4 shadow-lg"
    >
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-ash-secondary text-gray-400">
        {icon}
      </div>
      <p className="text-2xl font-semibold leading-none text-text-primary">{value}</p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-text-muted">{label}</p>
    </Motion.div>
  );
}

function ResetModal({ isOpen, onCancel, onConfirm }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Motion.div
            className="fixed inset-0 z-50 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <Motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <section
              className="w-full max-w-sm rounded-xl border border-white/5 bg-ash-secondary p-6 text-center shadow-2xl"
              onClick={(event) => event.stopPropagation()}
              aria-label="Reset confirmation"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-ash-card text-gray-300">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Reset all rooms?</h3>
              <p className="mt-1 text-sm text-text-secondary">This clears all occupants and cannot be undone.</p>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={onCancel} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button type="button" onClick={onConfirm} className="btn-primary flex-1">
                  <RotateCcw className="h-4 w-4" />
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

  const { rooms, settings, addPerson, removePerson, resetRooms, toggleGenderConstraint } = useRooms();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const totalOccupants = useMemo(() => rooms.reduce((sum, room) => sum + room.occupants.length, 0), [rooms]);
  const completedRooms = useMemo(() => rooms.filter((room) => getRoomStats(room).isComplete).length, [rooms]);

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
      toast.success('Gender lock enabled. Room gender mixing is blocked.', { id: 'gender-setting' });
    } else {
      toast('Gender lock disabled. Mixed gender rooms are now allowed.', {
        icon: 'i',
        id: 'gender-setting',
      });
    }
  };

  const metricCards = [
    {
      icon: <User className="h-5 w-5" />,
      label: 'Total Occupancy',
      value: `${totalOccupants}/12`,
    },
    {
      icon: <LayoutGrid className="h-5 w-5" />,
      label: 'Rooms Complete',
      value: `${completedRooms}/3`,
    },
    {
      icon: settings.enforceGenderConstraint ? (
        <ShieldCheck className="h-5 w-5" />
      ) : (
        <ShieldOff className="h-5 w-5" />
      ),
      label: 'Gender Lock',
      value: settings.enforceGenderConstraint ? 'Enabled' : 'Disabled',
    },
  ];

  return (
    <div className="min-h-screen bg-ash-primary text-text-primary transition-colors duration-300">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3200,
          style: {
            borderRadius: '12px',
            background: '#1b1f2a',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e5e7eb',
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

      <ResetModal isOpen={confirmResetOpen} onCancel={() => setConfirmResetOpen(false)} onConfirm={handleResetRooms} />

      <section className="relative overflow-hidden border-b border-white/5 bg-ash-secondary">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-text-muted">Developer Training Facility</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-text-primary sm:text-5xl sm:leading-tight">
              Room Allocation Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
              Assign facilitators and developers with strict constraints, clean validation feedback, and persistent state.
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
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">Room Progress</h2>
          <div className="flex items-center gap-1.5">
            {rooms.map((room) => {
              const stats = getRoomStats(room);
              const occupied = ROOM_CAPACITY - stats.slotsLeft;
              return (
                <span
                  key={room.id}
                  title={`${room.name}: ${occupied}/${ROOM_CAPACITY}`}
                  className={`h-2.5 w-7 rounded-full transition-colors duration-500 ${
                    stats.isComplete ? 'bg-accent' : occupied > 0 ? 'bg-gray-500' : 'bg-gray-700'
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
            <RoomCard key={room.id} room={room} onAdd={handleAddPerson} onRemove={handleRemovePerson} />
          ))}
        </Motion.div>

        <div className="mt-14 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] text-text-muted">
          <CheckCircle2 className="h-4 w-4" />
          RoomSync | calm, minimal dashboard
        </div>
      </main>
    </div>
  );
}
