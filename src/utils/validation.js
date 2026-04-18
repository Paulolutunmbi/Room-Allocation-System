// ─── Validation Utility ───────────────────────────────────────────────────────
// All room allocation business rules are enforced here.
// Returns { valid: boolean, message: string }

export const ROOM_CAPACITY  = 4;
export const MAX_FACILITATORS = 1;
export const MAX_DEVELOPERS = 3;
export const DEVELOPER_SKILLS = ['HTML', 'CSS', 'JavaScript'];
export const ROLES  = ['Facilitator', 'Developer'];
export const GENDERS = ['Male', 'Female'];

const DEFAULT_VALIDATION_OPTIONS = {
  enforceGenderConstraint: true,
};

/**
 * Validate whether a new person can be added to the given room.
 *
 * Rules enforced:
 *  1. Room must not be at ROOM_CAPACITY.
 *  2. Only 1 Facilitator per room is allowed.
 *  3. Developers must carry a skill (HTML | CSS | JavaScript).
 *  4. No two developers in the same room can share the same skill.
 *  5. (Bonus) Gender must not mix in the same room.
 *
 * @param {Object}   room    - The target room object ({ occupants: [] }).
 * @param {Object}   person  - The person being added ({ name, role, skill, gender }).
 * @param {{ enforceGenderConstraint?: boolean }} options
 * @returns {{ valid: boolean, message: string }}
 */
export function validateAddPerson(room, person, options = {}) {
  const { enforceGenderConstraint } = {
    ...DEFAULT_VALIDATION_OPTIONS,
    ...options,
  };

  const { occupants } = room;
  const { name, role, skill, gender } = person;
  const trimmedName = name?.trim();

  // ── Basic field presence ─────────────────────────────────────────────────
  if (!trimmedName) {
    return { valid: false, message: 'Please enter a name.' };
  }
  if (!role) {
    return { valid: false, message: 'Please select a role.' };
  }
  if (role === 'Developer' && !skill) {
    return { valid: false, message: 'Please select a skill for the developer.' };
  }
  if (!gender) {
    return { valid: false, message: 'Please select a gender.' };
  }

  // ── Capacity check ───────────────────────────────────────────────────────
  if (occupants.length >= ROOM_CAPACITY) {
    return { valid: false, message: `This room is full (max ${ROOM_CAPACITY} occupants).` };
  }

  // ── Facilitator limit ────────────────────────────────────────────────────
  if (role === 'Facilitator') {
    const existingFacilitators = occupants.filter(o => o.role === 'Facilitator');
    if (existingFacilitators.length >= MAX_FACILITATORS) {
      return { valid: false, message: 'Each room can only have 1 facilitator.' };
    }
  }

  // ── Developer skill uniqueness ───────────────────────────────────────────
  if (role === 'Developer') {
    if (!DEVELOPER_SKILLS.includes(skill)) {
      return { valid: false, message: `Invalid skill. Must be one of: ${DEVELOPER_SKILLS.join(', ')}.` };
    }

    const developers = occupants.filter(o => o.role === 'Developer');
    if (developers.length >= MAX_DEVELOPERS) {
      return { valid: false, message: `Each room can only have ${MAX_DEVELOPERS} developers.` };
    }

    const takenSkills = developers.map(o => o.skill);
    if (takenSkills.includes(skill)) {
      return { valid: false, message: `A developer with ${skill} is already in this room.` };
    }
  }

  // ── Gender mixing (bonus constraint) ─────────────────────────────────────
  if (enforceGenderConstraint && occupants.length > 0) {
    const existingGender = occupants[0].gender;
    if (existingGender !== gender) {
      return {
        valid: false,
        message: `Gender mixing is not allowed. This room already has ${existingGender.toLowerCase()} occupants.`,
      };
    }
  }

  return { valid: true, message: '' };
}

/**
 * Derive room statistics for display purposes.
 * @param {Object} room
 * @returns {{ slotsLeft: number, facilitatorCount: number, developerCount: number, skills: string[], gender: string|null }}
 */
export function getRoomStats(room) {
  const { occupants } = room;
  const facilitatorCount = occupants.filter(o => o.role === 'Facilitator').length;
  const developers = occupants.filter(o => o.role === 'Developer');
  const skills = developers.map(d => d.skill);
  const missingSkills = DEVELOPER_SKILLS.filter(s => !skills.includes(s));
  const gender = occupants.length > 0 ? occupants[0].gender : null;

  return {
    slotsLeft: ROOM_CAPACITY - occupants.length,
    facilitatorCount,
    developerCount: developers.length,
    skills,
    missingSkills,
    gender,
    isComplete:
      facilitatorCount === 1 &&
      developers.length === 3 &&
      missingSkills.length === 0,
  };
}
