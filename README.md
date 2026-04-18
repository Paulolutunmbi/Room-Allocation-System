# RoomSync - Room Allocation System

RoomSync is a production-ready React application for managing room allocation in a developer training facility.

It enforces strict occupancy and diversity rules:
- 3 bedrooms
- 4 occupants per room
- 1 facilitator and 3 developers per room
- Developers must use unique skills in the same room (HTML, CSS, JavaScript)
- Optional gender-lock rule to prevent mixed-gender occupancy in a room

All data is persisted in localStorage. No backend is required.

## Project Overview

The app is designed around a card-based room dashboard with animated interactions and clear validation feedback.

Core product goals:
- Prevent invalid allocations before state changes
- Keep logic modular and maintainable
- Persist state and preferences across refreshes
- Provide a polished, responsive user experience in both light and dark themes

## Features

- Room dashboard with 3 room cards
- Occupancy and completion tracking
- Add person modal with role, skill, and gender handling
- Inline validation errors and toast notifications
- Constraint-aware room assignments
- Remove occupant action
- Reset all rooms confirmation flow
- Theme toggle (light and dark)
- Gender lock toggle (enabled by default)
- Loading states and empty states
- Mobile-first responsive layout

## Tech Stack

- React 19 (Vite)
- JavaScript (no TypeScript)
- Tailwind CSS
- Framer Motion
- Lucide React
- react-hot-toast
- localStorage for persistence

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the app in your browser:

```text
http://localhost:5173/
```

4. Build for production:

```bash
npm run build
```

5. Preview production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    RoomCard.jsx
    AddPersonModal.jsx
    PersonCard.jsx
    Navbar.jsx
  hooks/
    useRooms.js
  utils/
    validation.js
    storage.js
  App.jsx
  index.css
  main.jsx
```

## How Validation Works

Validation logic is centralized in src/utils/validation.js and called by src/hooks/useRooms.js before writes.

Rules enforced:
- Room cannot exceed 4 occupants
- A room cannot have more than 1 facilitator
- A room cannot have more than 3 developers
- Developer skill must be one of HTML, CSS, JavaScript
- Duplicate developer skills in the same room are blocked
- Gender mixing in a room is blocked when gender lock is enabled

Result behavior:
- Invalid operation returns a failure object with message
- UI surfaces the message inline in the modal and with toast feedback
- Valid operation updates state and persists immediately

## Assumptions

- Room list is fixed to Room 1, Room 2, Room 3
- Facilitators do not select a single skill and are treated as all-skill capable
- The gender-lock setting is user controlled and stored in localStorage
- localStorage is available in the browser environment
- No server-side synchronization is required

## State Management and Persistence

State is managed with React hooks only.

- useRooms handles room data operations and settings
- storage utility abstracts localStorage read/write
- validation utility holds all business rules

Persisted keys:
- room_allocation_data
- room_allocation_settings
- theme

## Deployment (GitHub Pages)

1. Install gh-pages:

```bash
npm install -D gh-pages
```

2. Add scripts to package.json:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Add homepage in package.json:

```json
{
  "homepage": "https://<your-username>.github.io/<your-repo-name>"
}
```

4. Deploy:

```bash
npm run deploy
```

## Accessibility Notes

- Semantic form labels and button roles are used
- Dialog behavior supports keyboard escape
- Controls expose labels and pressed states where appropriate
- Contrast and status colors are designed for clarity in both themes
