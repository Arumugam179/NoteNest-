# NoteNest — Smart Notes Manager

NoteNest is a modern, responsive notes management dashboard built as an academic portfolio project. It demonstrates clean frontend architecture, thoughtful lavender-and-white visual design, and complete CRUD (Create, Read, Update, Delete) functionality backed by Browser Local Storage.

## Features

- **Dashboard Overview**: View total note counts, category-wise organization metrics, and recently created or updated notes at a glance.
- **Full CRUD Operations**:
  - **Create**: Add new notes with a title, category (`Personal`, `Academic`, `Work`, `Ideas`), and full-text content.
  - **Read**: Browse organized note cards with clean content previews, categories, and timestamps, or open any note in a distraction-free detail view.
  - **Update**: Edit existing note titles, categories, and content with automatic update timestamps.
  - **Delete**: Remove notes safely with an explicit confirmation modal.
- **Instant Search & Category Filtering**: Filter notes in real time by keyword (matching titles or content) and by category, or sort by newest, oldest, or title.
- **Local Storage Persistence**: All notes are saved automatically in the browser's `localStorage` and remain intact across page refreshes and browser restarts.
- **Validation & Feedback**: Inline validation prevents empty titles or content, and non-intrusive toast notifications confirm save, update, and delete actions.
- **Sample Data & Empty States**: Includes curated initial sample notes on first launch, plus graceful empty states with quick recovery actions.
- **Responsive Design**: Adaptive sidebar navigation (fixed on desktop, slide-out drawer on mobile) and responsive note grid.

## Technologies Used

- **HTML5**: Semantic document structure and accessible form controls
- **CSS3 / Tailwind CSS**: Custom lavender, soft purple, and crisp white design system with smooth compositor transitions
- **TypeScript & React 19**: Modular component architecture and strict type safety
- **Vite**: Fast development server and production bundler
- **Lucide React**: Crisp interface icons
- **Browser Local Storage**: Client-side data persistence without requiring a backend server or external API

## Project Folder Structure

```text
notenest/
├── index.html                    # HTML5 entry point & Google Fonts
├── metadata.json                 # Application metadata
├── package.json                  # Project dependencies and npm scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite build configuration
├── README.md                     # Project documentation
└── src/
    ├── main.tsx                  # React DOM entry point
    ├── App.tsx                   # Root application shell & state orchestration
    ├── index.css                 # Tailwind CSS theme tokens & animations
    ├── types/
    │   └── note.ts               # Note interfaces, categories & sort types
    ├── utils/
    │   └── storage.ts            # Local Storage CRUD helpers & sample notes
    └── components/
        ├── Sidebar.tsx           # Responsive sidebar navigation & category list
        ├── TopBar.tsx            # Search bar, view heading & primary New Note CTA
        ├── DashboardView.tsx     # Summary metrics, category breakdown & recent notes
        ├── NoteCard.tsx          # Individual note card with preview & actions
        ├── NoteModal.tsx         # Create / Edit / View note dialog with validation
        ├── DeleteConfirmModal.tsx# Confirmation dialog before deleting a note
        ├── EmptyState.tsx        # Illustrated empty states for zero notes/results
        └── Toast.tsx             # Action feedback notification banner
```

## Getting Started (Local Execution)

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes bundled with Node.js)

### Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd notenest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**
   ```bash
   npm run build
   ```
   The optimized static output will be generated in the `dist/` directory, ready for deployment to GitHub Pages, Netlify, or Vercel.

## License

Apache-2.0
