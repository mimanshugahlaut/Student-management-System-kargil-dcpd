# Student Management System (MongoDB)

A GitHub- and GitHub Codespaces-ready full-stack application.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Containers: Docker + Docker Compose

## Features
- Dashboard with student count and course summary
- Add, edit, search, and delete students
- Form validation and API error messages
- REST API with health endpoint
- MongoDB persistence
- Docker Compose for the full stack

## Run in GitHub Codespaces (recommended)

1. Upload this folder to a GitHub repository, or open the repository in Codespaces.
2. In the Codespaces terminal, run:

   ```bash
   cp backend/.env.example backend/.env
   docker compose up --build
   ```

3. Open the **Ports** tab:
   - Port `5173` — frontend
   - Port `5000` — backend API
   - Port `27017` — MongoDB (keep private; it need not be forwarded)

The frontend uses `/api` and Vite proxies API requests to the backend container.

> If Docker is unavailable in your Codespace, use the manual setup below and connect to a MongoDB instance such as MongoDB Atlas.

## Manual development (without Docker)

You need Node.js 20+ and a MongoDB connection string.

From the project root, after completing the backend setup below, you can start both services with:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### Backend

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env` and set `MONGO_URI` to your local MongoDB or MongoDB Atlas URI. Also set `JWT_SECRET`. Then:

```bash
npm run dev
```

Backend listens on `http://localhost:5000`.

### Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

Open port `5173`. The Vite development server proxies `/api` to `http://localhost:5000`.

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API and database status |
| GET | `/api/students` | List students; optional `?search=` |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

Example student JSON:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollNumber": "KARGIL-001",
  "course": "Computer Science",
  "year": 2,
  "phone": "9876543210"
}
```

## Project structure

```text
student-management-system-mongodb/
├── Backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/studentController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Student.js
│   │   ├── routes/studentRoutes.js
│   │   └── server.js
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── nginx.conf
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
├── .dockerignore
├── .gitignore
└── compose.yaml
```

## Notes
- Change default credentials and secrets before deploying publicly.
- `Backend/.env` is ignored by Git; commit `.env.example`, never real secrets.
- For production, use managed MongoDB, HTTPS, authentication, authorization, rate limiting, and backups.
