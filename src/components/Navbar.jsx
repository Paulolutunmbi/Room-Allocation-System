// ─── Navbar Component ─────────────────────────────────────────────────────────
import { Moon, Sun, Building2, RotateCcw, ShieldCheck, ShieldOff } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

export default function Navbar({
  darkMode,
  enforceGenderConstraint,
  onToggleDark,
  onToggleGenderConstraint,
  onReset,
}) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface-200/60 dark:border-surface-700/60
                        bg-white/80 dark:bg-surface-900/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Motion.div
            className="flex items-center gap-2.5 select-none"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl
                             bg-gradient-to-br from-primary-500 to-accent-sky shadow-glow-sm">
              <Building2 size={18} className="text-white" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-surface-900 dark:text-white">RoomSync</p>
              <p className="text-[10px] text-surface-500 dark:text-slate-400 font-medium tracking-wide uppercase">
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
              className={`hidden sm:flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold
                border transition-all duration-200
                ${enforceGenderConstraint
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300'
                  : 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                }`}
            >
              {enforceGenderConstraint ? <ShieldCheck size={14} /> : <ShieldOff size={14} />}
              {enforceGenderConstraint ? 'Gender lock on' : 'Gender lock off'}
            </button>

            {/* Reset button */}
            <button
              type="button"
              onClick={onReset}
              title="Reset all rooms"
              className="btn-danger text-xs hidden sm:flex"
            >
              <RotateCcw size={14} />
              Reset Rooms
            </button>

            {/* Mobile reset */}
            <button
              type="button"
              onClick={onReset}
              title="Reset all rooms"
              className="btn-danger sm:hidden !px-2.5 !py-2.5"
            >
              <RotateCcw size={16} />
            </button>

            {/* Mobile gender constraint */}
            <button
              type="button"
              onClick={onToggleGenderConstraint}
              title={enforceGenderConstraint ? 'Gender lock on' : 'Gender lock off'}
              aria-pressed={enforceGenderConstraint}
              className={`sm:hidden rounded-lg p-2 transition-colors
                ${enforceGenderConstraint
                  ? 'text-emerald-600 hover:bg-emerald-100 dark:text-emerald-300 dark:hover:bg-emerald-900/30'
                  : 'text-amber-600 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/30'
                }`}
            >
              {enforceGenderConstraint ? <ShieldCheck size={17} /> : <ShieldOff size={17} />}
            </button>

            {/* Dark mode toggle */}
            <button
              type="button"
              onClick={onToggleDark}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="btn-ghost !px-2.5 !py-2.5"
            >
              {darkMode
                ? <Sun size={18} className="text-amber-400" />
                : <Moon size={18} className="text-primary-600" />
              }
            </button>
          </Motion.div>

        </div>
      </div>
    </header>
  );
}
