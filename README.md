# ✏️ Markdown Notes

A clean, fast note-taking app with **Markdown support** and a **tag-based** organization system. Built with React, TypeScript, and Tailwind CSS — all data stays in your browser via localStorage.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?logo=vite&logoColor=white)

---

## Features

- **Markdown rendering** — Write notes in Markdown, view them fully rendered
- **Tag system** — Create, assign, and filter notes by tags
- **Search & filter** — Find notes instantly by title or tag combination
- **Create / Edit / Delete** — Full CRUD operations on notes
- **Tag management** — Dedicated modal to view and manage all your tags
- **Local storage** — Your notes persist in the browser with no backend required
- **Responsive layout** — Works on desktop, tablet, and mobile

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | TypeScript 7 |
| UI | React 19 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Forms | React Hook Form |
| Markdown | react-markdown |
| Tag Select | react-select (creatable) |
| Build | Vite 8 |
| Linting | Oxlint |

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** (or any package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/typescript-md-notes-app.git
cd typescript-md-notes-app

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at **http://localhost:5173**.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project Structure

```
src/
├── features/
│   └── notes/
│       ├── hooks/
│       │   └── useLocalStorage.ts    # Generic localStorage hook
│       └── ui/
│           ├── components/
│           │   ├── EditTagsModal.tsx  # Tag management modal
│           │   ├── Form.tsx          # Reusable note form (create/edit)
│           │   ├── NoteCard.tsx      # Note preview card
│           │   └── NotesLayout.tsx   # Outlet layout for single-note views
│           └── pages/
│               ├── CreateNote.tsx    # New note page
│               ├── EditNote.tsx      # Edit existing note page
│               └── ViewNote.tsx      # Read-only note view with Markdown
├── routes/
│   └── AppRoutes.tsx                 # Router config, types, and state
├── shared/
│   └── HomePage.tsx                  # Home page with search and note grid
├── App.tsx
└── main.tsx
```

## How It Works

1. **Notes** are stored in localStorage as raw data with tag IDs
2. **Tags** are stored separately and resolved at render time
3. The **home page** lets you search by title and filter by multiple tags
4. Clicking a note opens the **view page** with rendered Markdown
5. From there you can **edit** or **delete** the note
6. Tags can be created inline while writing a note, or managed from the **Edit Tags** modal

## License

This project is open source and available under the [MIT License](LICENSE).
