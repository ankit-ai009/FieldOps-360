# FieldOps 360

A full-stack field operations and maintenance management application for tracking service requests, equipment assets, work orders, and maintenance history. It provides a central workspace to dispatch work, monitor asset status, assign technicians, and record completed maintenance.

## Live application

- **Frontend:** https://fieldops-360-frontend.onrender.com
- **Backend API:** https://fieldops-360.onrender.com
- **Interactive API documentation:** https://fieldops-360.onrender.com/docs

## Screenshots

### Authentication
| Sign in | Create account |
|---|---|
| ![FieldOps 360 login](docs/screenshots/login.png) | ![FieldOps 360 registration](docs/screenshots/register.png) |

### Application
| Overview dashboard | Asset management |
|---|---|
| ![Overview dashboard](docs/screenshots/overview.png) | ![Asset list](docs/screenshots/assets.png) |

| Add asset | Work orders |
|---|---|
| ![Add asset form](docs/screenshots/asset-form.png) | ![Work orders](docs/screenshots/work-orders.png) |

| Maintenance log | API documentation |
|---|---|
| ![Maintenance log](docs/screenshots/maintenance-log.png) | ![FastAPI Swagger documentation](docs/screenshots/api-docs.png) |

## Features

- User registration and sign-in with role-based access.
- First registered account is assigned the **admin** role.
- Asset/equipment records with serial number, location, next service date, and status.
- Work order creation linked to an asset.
- Technician assignment and work-order priority.
- Work-order status tracking, including open, in progress, and completed.
- Maintenance log entries linked to assets and work orders.
- Overview dashboard summarizing assets, work orders, and maintenance activity.
- REST API with interactive Swagger documentation.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript (ES2023), HTML5, Tailwind CSS |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy |
| Database | PostgreSQL (Neon); SQLite for local development when `DATABASE_URL` is not set |
| Deployment | Render |
| API documentation | FastAPI / OpenAPI (Swagger UI) |

## Architecture

```text
Browser
  |
  v
React + Vite frontend (Render Static Site)
  |
  | HTTP / JSON requests
  v
FastAPI backend (Render Web Service)
  |
  | SQLAlchemy
  v
PostgreSQL database (Neon)
```

The frontend communicates with the FastAPI backend through the configured API base URL. The backend validates request and response data with Pydantic and uses SQLAlchemy to access the database.

## Project structure

```text
FIELDOPS-360/
├── render.yaml
├── README.md
├── backend/
│   ├── main.py
│   ├── core.py
│   ├── requirements.txt
│   ├── models/
│   ├── schemas/
│   ├── routes/
│   └── services/
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── config.js
        ├── styles.css
        ├── api.js
        ├── components/
        ├── pages/
        └── assets/
```

## Run locally

### Prerequisites

- Python installed
- Node.js and npm installed
- Git installed

### 1. Clone the repository

```bash
git clone <YOUR_FIELDOPS_360_GITHUB_REPOSITORY_URL>
cd FIELDOPS-360
```

Replace the placeholder with the URL of your FieldOps-360 GitHub repository.

### 2. Start the backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies and start FastAPI:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

By default, local development uses SQLite unless `DATABASE_URL` is configured. If using Neon or another PostgreSQL database locally, set `DATABASE_URL` in the backend environment before starting the server.

Backend: http://localhost:8000  
API docs: http://localhost:8000/docs

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env` with the local backend URL:

```env
VITE_API_URL=http://localhost:8000
```

Start Vite:

```bash
npm run dev
```

Frontend: http://localhost:5173

## Deploy with Neon and Render

1. Create a PostgreSQL project in [Neon](https://neon.tech/) and copy its connection string. Keep this value private.
2. Push the project to its own GitHub repository. The repository root should contain `render.yaml` for the Blueprint deployment described by this project.
3. In Render, choose **New → Blueprint** and select the repository.
4. When prompted, set `DATABASE_URL` to the Neon connection string. Keep secrets private; do not commit them to Git.
5. After the first deployment, set `VITE_API_URL` on the frontend (`-web`) service to the deployed backend base URL, for example `https://fieldops-360.onrender.com`.
6. Set `CORS_ORIGINS` on the backend (`-api`) service to the frontend origin, for example `https://fieldops-360-frontend.onrender.com`.
7. Redeploy the frontend after changing `VITE_API_URL`, because Vite embeds this value during the build.
8. Open the frontend, register the first account (which becomes admin), and verify the application and API.

The deployed API docs are available at https://fieldops-360.onrender.com/docs.

## Configuration notes

- `DATABASE_URL`: database connection string; use a private environment variable in Render.
- `CORS_ORIGINS`: allowed frontend origin(s) for browser requests to the API.
- `VITE_API_URL`: frontend build-time API base URL.

Render free services may spin down after inactivity, so the first request after a period without traffic can take longer. The application creates tables automatically at startup according to the supplied project setup. For production schema evolution, use database migrations such as Alembic.

## Extending the application

To add a resource, create its SQLAlchemy model, Pydantic schema, and FastAPI route; register the router in `backend/main.py`; then add the corresponding resource configuration in `frontend/src/config.js`.

## Developer

GitHub: https://github.com/ankit-ai009
