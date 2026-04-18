You are a senior frontend engineer and UI/UX specialist.

Build a production-ready Room Allocation System web app using:
- React (Vite setup)
- Tailwind CSS
- LocalStorage (for persistence)
- No backend

The app must be clean, scalable, and structured using best practices (component-based architecture, reusable logic, clear state management).

--------------------------------------------------
1. EXECUTIVE SUMMARY
A smart room allocation system for a developer training facility that enforces strict constraints on room occupancy, role distribution, and skill diversity, while delivering a modern, animated, and responsive UI.

--------------------------------------------------
2. CORE REQUIREMENTS

Facility:
- 3 Bedrooms
- Each room capacity = 4
- Total occupancy = 12 (3 facilitators + 9 developers)

Rules:
- Each room MUST contain:
  - 1 Facilitator
  - 3 Developers
- Each developer must have ONE unique skill:
  - HTML
  - CSS
  - JavaScript
- No duplicate developer skill in the same room
- Max 4 occupants per room
- Facilitators are considered proficient in all skills

Validation:
- Prevent invalid additions
- Show clear, user-friendly error messages

--------------------------------------------------
3. BONUS (INCLUDE THIS)
- Gender-based constraint:
  - No mixing male and female in same room

--------------------------------------------------
4. UI/UX REQUIREMENTS

Design:
- Use Tailwind CSS (modern color palette, not default)
- Use a dark/light theme toggle
- Professional UI (not generic or AI-looking)
- Clean card-based layout for rooms

Animations:
- Smooth transitions (use Framer Motion or Tailwind animations)
- Modal animations (fade + scale)
- Hover effects on cards
- Subtle micro-interactions

Icons:
- Use a professional icon library (Lucide React or Heroicons)
- Icons must match roles (user, developer, facilitator, etc.)

--------------------------------------------------
5. FEATURES

Rooms Dashboard:
- Display 3 room cards
- Show:
  - Occupants
  - Remaining slots
  - Skill distribution

Add Occupant:
- Each room has an "Add Person" button
- Opens modal with:
  - Name input
  - Role (Facilitator / Developer)
  - Skill (only for Developer)
  - Gender

Validation Logic:
- Block:
  - Adding > 4 people
  - Adding second facilitator
  - Duplicate skills in room
  - Gender mix (if enabled)

Feedback:
- Toast notifications (success/error)
- Inline validation messages

Persistence:
- Save rooms data in localStorage
- Load data on refresh

--------------------------------------------------
6. COMPONENT STRUCTURE

Create a clean structure like:

/src
  /components
    RoomCard.jsx
    AddPersonModal.jsx
    PersonCard.jsx
    Navbar.jsx
  /utils
    validation.js
    storage.js
  /hooks
    useRooms.js
  App.jsx

--------------------------------------------------
7. STATE MANAGEMENT

- Use React hooks only (no Redux)
- Centralize logic in a custom hook (useRooms)
- Keep validation logic separate (utils)

--------------------------------------------------
8. CODE QUALITY

- Write clean, readable, modular code
- Use meaningful variable names
- Avoid duplication
- Add comments where necessary
- Handle edge cases properly

--------------------------------------------------
9. README.md (GENERATE THIS TOO)

Include:
- Project Overview
- Features
- Tech Stack
- Setup Instructions
- How validation works
- Assumptions made
- Deployment (GitHub Pages)

--------------------------------------------------
10. EXTRA POLISH (IMPORTANT)

- Add loading states where needed
- Add empty state UI
- Add reset/clear rooms button
- Make UI fully responsive (mobile-first)
- Ensure accessibility basics (labels, buttons, etc.)

--------------------------------------------------

Now generate:
1. Full project code (Vite + React + Tailwind setup)
2. All components
3. Custom hooks and utilities
4. README.md

Ensure everything works together out of the box.