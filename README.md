# Task Manager

A full-stack task manager built with Next.js App Router, MongoDB (Mongoose), and Tailwind CSS.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb://localhost:27017/taskmanager
```

Use a MongoDB Atlas URI if you prefer a cloud database.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.jsx                  # Main UI
  api/
    tasks/
      route.js              # GET /api/tasks, POST /api/tasks
      [id]/
        route.js            # PATCH /api/tasks/:id, DELETE /api/tasks/:id
lib/
  mongodb.js                # Mongoose connection (cached)
models/
  Task.js                   # Task schema
```

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/tasks | List tasks. Query: `?status=todo&priority=high` |
| POST | /api/tasks | Create task |
| PATCH | /api/tasks/:id | Update title / description / status / priority |
| DELETE | /api/tasks/:id | Delete task |

## Trade-offs & notes

- Data is persisted in MongoDB; change `MONGODB_URI` to point to any MongoDB instance.
- No auth implemented (bonus feature, skipped for scope).
- No drag-and-drop (bonus feature, skipped for scope).
- Optimistic UI was skipped in favour of simplicity — the list re-fetches after every mutation.