// ─── useRooms Custom Hook ─────────────────────────────────────────────────────
// Central state management for all room operations.
// Encapsulates: initialisation, add/remove occupant, reset.

import { useState, useCallback } from 'react';
import {
  loadRooms,
  saveRooms,
  clearRooms,
  loadSettings,
  saveSettings,
} from '../utils/storage';
import { validateAddPerson } from '../utils/validation';

/** Default factory: 3 empty rooms */
const createDefaultRooms = () => [
  { id: 1, name: 'Room 1', occupants: [] },
  { id: 2, name: 'Room 2', occupants: [] },
  { id: 3, name: 'Room 3', occupants: [] },
];

/** Generate a simple unique id for each person */
const uid = () => Math.random().toString(36).slice(2, 9);

export function useRooms() {
  const [rooms, setRooms] = useState(() => {
    const saved = loadRooms();
    return saved ?? createDefaultRooms();
  });
  const [settings, setSettings] = useState(() => loadSettings());

  // ── Internal helper: update rooms and persist ──────────────────────────────
  const updateRooms = useCallback((updater) => {
    setRooms(prev => {
      const next = updater(prev);
      saveRooms(next);
      return next;
    });
  }, []);

  // ── Add occupant ───────────────────────────────────────────────────────────
  /**
   * Attempts to add a person to a room, running validation first.
   * @returns {{ success: boolean, message: string }}
   */
  const addPerson = useCallback((roomId, personData) => {
    let result = { success: false, message: '' };
    const normalizedPersonData = {
      ...personData,
      name: personData.name?.trim() ?? '',
    };

    setRooms(prev => {
      const room = prev.find(r => r.id === roomId);
      if (!room) {
        result = { success: false, message: 'Room not found.' };
        return prev;
      }

      const validation = validateAddPerson(room, normalizedPersonData, {
        enforceGenderConstraint: settings.enforceGenderConstraint,
      });
      if (!validation.valid) {
        result = { success: false, message: validation.message };
        return prev; // no state change
      }

      const updated = prev.map(r =>
        r.id === roomId
          ? { ...r, occupants: [...r.occupants, { id: uid(), ...normalizedPersonData }] }
          : r
      );
      saveRooms(updated);
      result = { success: true, message: `${normalizedPersonData.name} added successfully!` };
      return updated;
    });

    return result;
  }, [settings.enforceGenderConstraint]);

  // ── Remove occupant ────────────────────────────────────────────────────────
  const removePerson = useCallback((roomId, personId) => {
    updateRooms(prev =>
      prev.map(r =>
        r.id === roomId
          ? { ...r, occupants: r.occupants.filter(o => o.id !== personId) }
          : r
      )
    );
  }, [updateRooms]);

  // ── Reset all rooms ────────────────────────────────────────────────────────
  const resetRooms = useCallback(() => {
    clearRooms();
    setRooms(createDefaultRooms());
  }, []);

  const toggleGenderConstraint = useCallback(() => {
    setSettings(prev => {
      const next = {
        ...prev,
        enforceGenderConstraint: !prev.enforceGenderConstraint,
      };
      saveSettings(next);
      return next;
    });
  }, []);

  return {
    rooms,
    settings,
    addPerson,
    removePerson,
    resetRooms,
    toggleGenderConstraint,
  };
}
