# 🏠 RoomSync — Room Allocation System

A **production-ready**, smart room allocation dashboard for a developer training facility.  
Built with **React (Vite)**, **Tailwind CSS**, and **localStorage** — zero backend required.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏢 **3 Room Dashboard** | Visual cards with occupancy rings and skill breakdown |
| 👤 **Role Management** | 1 Facilitator + 3 Developers per room enforced at all times |
| 🧠 **Skill Diversity** | No duplicate HTML / CSS / JavaScript skills per room |
| ⚧ **Gender Constraint** | Single-gender rooms — mixing is blocked |
| 🌓 **Dark / Light Mode** | System-default aware, persisted to localStorage |
| 💾 **Persistence** | All data saved to localStorage; survives page refresh |
| 🔔 **Toast Notifications** | Success & error feedback via `react-hot-toast` |
| ✅ **Inline Validation** | Field-level and business-rule errors shown in modal |
| 🗑️ **Reset Rooms** | Confirmation modal to clear all occupants |
| 📱 **Fully Responsive** | Mobile-first layout using Tailwind grid |
| ⚡ **Framer Motion** | Page load, card, modal, and list animations |
| ♿ **Accessibility** | Semantic HTML, `aria-*`, labels, and keyboard support |

---

## 🛠 Tech Stack

- **React 19** (Vite setup)
- **Tailwind CSS 3** with custom theme extension
- **Framer Motion** — animations
- **Lucide React** — icons
- **react-hot-toast** — toast notifications
- **localStorage** — client-side persistence (no backend)

---

## 🚀 Setup Instructions

```bash
# 1. Clone the repository
git clone https://github.com/your-username/room-allocation-system.git
cd room-allocation-system

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
/src
  /components
    Navbar.jsx         ← Header with logo, dark mode toggle, reset button
    RoomCard.jsx       ← Main room card (ring, stats, occupant list, add button)
    PersonCard.jsx     ← Individual occupant with role/skill/gender chips
    AddPersonModal.jsx ← Animated modal form with all validation feedback
  /utils
    validation.js      ← All business rules + room stat helpers
    storage.js         ← localStorage read/write abstraction
  /hooks
    useRooms.js        ← Central state: addPerson, removePerson, resetRooms
  App.jsx              ← Root: theme, global stats, grid, reset modal
  main.jsx             ← React entry point
  index.css            ← Global styles, Tailwind layers, design tokens
index.html             ← SEO-rich HTML shell
tailwind.config.js     ← Custom palette, animations, shadows
```

---

## 🔒 How Validation Works

All rules live in `src/utils/validation.js` and are enforced **before** any state change:

| Rule | Enforced by |
|---|---|
| Max 4 occupants per room | `occupants.length >= ROOM_CAPACITY` |
| Max 1 Facilitator per room | Count facilitators in `occupants` |
| Developers must choose a skill | Presence check on `skill` field |
| No duplicate skills in same room | Compare `takenSkills` to new `skill` |
| Gender cannot mix in same room | Compare `occupants[0].gender` to new `gender` |

Errors are returned as `{ valid: false, message: '...' }` and surfaced:
1. **In modal** — inline error banner beneath the form
2. **Via toast** — `react-hot-toast` error notification

---

## 💡 Assumptions

- Skills limited to: **HTML**, **CSS**, **JavaScript**
- Facilitators are considered proficient in all skills (no skill field required)
- Gender constraint applies to the entire room (first occupant sets the gender)
- Data is ephemeral to the browser — no account or backend is involved
- Room names are fixed (`Room 1`, `Room 2`, `Room 3`)

---

## 🌐 Deployment (GitHub Pages)

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"
# Also set: "homepage": "https://<username>.github.io/<repo>"

npm run deploy
```

Or deploy instantly to **Vercel**:

```bash
npm install -g vercel
vercel
```

---

## 📸 Screenshots

> Run `npm run dev` to see the live UI — dark/light modes, animated cards, and modal forms.

---

*Made with ❤️ using React + Tailwind + Framer Motion*
