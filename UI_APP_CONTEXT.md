# Task App UI - Development Context

This file contains the complete context required to continue building the Task App UI in a new session.

## 1. Backend Reference (API)
The backend is a Fastify server using Drizzle ORM.
- **Base URL:** `http://localhost:3000` (Assumed)
- **Endpoints:**
  - `GET /tasks`: List all tasks.
  - `GET /tasks/:id`: Get task details.
  - `POST /tasks`: Create a task (`{ title: string, content?: string }`).
  - `PATCH /tasks/:id`: Update a task (`{ title?, content?, completed? }`).
  - `DELETE /tasks/:id`: Remove a task.

### Backend Schema (`src/db/schema.ts` equivalent)
```typescript
{
  id: serial,
  title: text,
  content: text,
  completed: boolean (default: false),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 2. Implementation Plan (Approved)

### Objective
Create a light, fast, and modern browser-based UI using **React (TypeScript)**, **Vite**, and **Vanilla CSS**.

### Visual Strategy
- **Style:** Minimalist, high whitespace, modern typography (Inter).
- **Accents:** Indigo/Royal Blue (`#4f46e5`), soft shadows, rounded corners.
- **Icons:** Lucide React.

### Implementation Phases

#### Phase 1: Setup & Initialization (Partially Done)
- [x] Create project with Vite (`react-ts`).
- [x] Install `axios`, `lucide-react`.
- [x] Create directory structure: `src/components`, `src/services`, `src/styles`.

#### Phase 2: Styling & Base Layout
- [x] Create `src/styles/variables.css` (Colors, spacing, shadows).
- [x] Implement `src/App.css` for global layout.
- [x] Create `src/components/Header.tsx`.

#### Phase 3: API Integration
- [x] Create `src/services/api.ts` (Axios instance and CRUD methods).
- [x] Define `interface Task`.

#### Phase 4: Core Components
- [x] `TaskItem.tsx`: Individual row with toggle/delete.
- [x] `TaskList.tsx`: Container and fetch logic.
- [x] `TaskForm.tsx`: Creation/Edit form.

#### Phase 5: Polish
- [x] Loading/Empty states.
- [x] Mobile responsiveness.
- [x] Dark mode support.

## 3. Reference Files

### Proposed `src/styles/variables.css`
```css
:root {
  --primary-color: #4f46e5;
  --primary-hover: #4338ca;
  --bg-light: #f9fafb;
  --bg-white: #ffffff;
  --text-main: #111827;
  --text-muted: #6b7280;
  --border-color: #e5e7eb;
  --success-color: #10b981;
  --danger-color: #ef4444;
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
```

## 4. Next Steps for New Session
1. Open terminal in `~/Documents/workspace/task-ui`.
2. Start Gemini CLI.
3. Provide this file as context (or ask the agent to read it).
4. Direct the agent to: "Proceed with Phase 2 of the UI implementation as defined in UI_APP_CONTEXT.md".
