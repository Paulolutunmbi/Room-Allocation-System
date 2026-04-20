// ─── Navbar Component ─────────────────────────────────────────────────────────
import { Home, Moon, RotateCcw, ShieldCheck, ShieldOff, Sun } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

export default function Navbar({
  darkMode,
  enforceGenderConstraint,
  onToggleDark,
  onToggleGenderConstraint,
  onReset,
}) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-ash-secondary/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Motion.div
            className="flex items-center gap-2.5 select-none"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-ash-card text-gray-300">
              <Home className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-text-primary">RoomSync</p>
              <p className="text-[10px] font-medium uppercase tracking-wide text-text-muted">
                Allocation System
              </p>
            </div>
          </Motion.div>

          {/* Actions */}
          <Motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <button
              type="button"
              onClick={onToggleGenderConstraint}
              title={enforceGenderConstraint ? 'Gender constraint enabled' : 'Gender constraint disabled'}
              aria-pressed={enforceGenderConstraint}
              className={`hidden sm:flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold
                border border-white/10 transition-all duration-200
                ${enforceGenderConstraint
                  ? 'bg-accent/15 text-accent'
                  : 'bg-white/5 text-text-secondary'
                }`}
            >
              {enforceGenderConstraint ? <ShieldCheck className="h-4 w-4" /> : <ShieldOff className="h-4 w-4" />}
              {enforceGenderConstraint ? 'Gender lock on' : 'Gender lock off'}
            </button>

            {/* Reset button */}
            <button
              type="button"
              onClick={onReset}
              title="Reset all rooms"
              className="btn-danger text-xs hidden sm:flex"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Rooms
            </button>

            {/* Mobile reset */}
            <button
              type="button"
              onClick={onReset}
              title="Reset all rooms"
              className="btn-danger sm:hidden !px-2.5 !py-2.5"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            {/* Mobile gender constraint */}
            <button
              type="button"
              onClick={onToggleGenderConstraint}
              title={enforceGenderConstraint ? 'Gender lock on' : 'Gender lock off'}
              aria-pressed={enforceGenderConstraint}
              className={`sm:hidden rounded-lg border border-white/10 p-2 transition-colors
                ${enforceGenderConstraint
                  ? 'bg-accent/15 text-accent hover:bg-accent/20'
                  : 'bg-white/5 text-text-secondary hover:bg-white/10'
                }`}
            >
              {enforceGenderConstraint ? <ShieldCheck className="h-4 w-4" /> : <ShieldOff className="h-4 w-4" />}
            </button>

            {/* Dark mode toggle */}
            <button
              type="button"
              onClick={onToggleDark}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="btn-ghost !px-2.5 !py-2.5"
            >
              {darkMode
                ? <Sun className="h-4 w-4 text-text-primary" />
                : <Moon className="h-4 w-4 text-text-secondary" />
              }
            </button>
          </Motion.div>

        </div>
      </div>
    </header>
  );
}
