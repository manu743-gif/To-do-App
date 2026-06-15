# TaskMaster Full-Stack To-Do Application

TaskMaster uses React, Vite, and Tailwind CSS for the frontend and a separate
Node.js/Express REST API for task persistence. Tasks are currently held in
memory, so restarting the backend clears them. The API contract is intentionally
separated from storage so Firebase can replace the model later.

## Project Structure

```text
To-do-app/
|-- src/
|   |-- components/       # Existing React presentation components
|   |-- services/
|   |   `-- taskApi.js    # Fetch client and API response handling
|   `-- App.jsx           # UI state and API orchestration
|-- backend/
|   |-- controllers/      # Validation, status codes, and API responses
|   |-- middleware/       # 404 and centralized error handling
|   |-- models/           # In-memory persistence boundary
|   |-- routes/           # REST endpoint definitions
|   |-- package.json      # Backend dependencies and scripts
|   `-- server.js         # Express app setup, CORS, and middleware
`-- package.json          # Frontend dependencies and workspace scripts
```

## API Flow

The React components call `src/services/taskApi.js`. That service sends HTTP
requests to the Express routes, which delegate validation and response handling
to controllers. Controllers call the task model, currently backed by an
in-memory array.

```text
React UI -> taskApi service -> Express route -> controller -> task model
```

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/tasks` | List all tasks |
| `GET` | `/api/tasks/:id` | Get one task |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update task fields |
| `DELETE` | `/api/tasks/:id` | Delete a task |

A task has `id`, `title`, `description`, `completed`, `priority`, and
`createdAt`. Priority accepts `low`, `medium`, or `high`.

## Run Locally

Install dependencies:

```bash
npm install
npm --prefix backend install
```

Start the backend in one terminal:

```bash
npm run server:dev
```

Start the React frontend in another terminal:

```bash
npm run dev
```

Live Firebase Hosting URL: `https://to-do-app-2fb7c.web.app`

To use another API host, create a frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

## Example Create Request

```json
{
  "title": "Connect the frontend",
  "description": "Use the REST API instead of localStorage",
  "completed": false,
  "priority": "high"
}
```
