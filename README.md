# Career Simulator (React + TypeScript)

This project splits the career simulation into a TypeScript MVC backend (Express) and a React frontend.

## Structure

- backend: MVC API that runs the simulation
- frontend: React UI
- teams.csv: shared data source for the backend

## Setup

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on http://localhost:5173 and proxies API calls to the backend on http://localhost:4000.

## API

- POST /api/simulate
  - body: { "name": string, "position": "Forward"|"Midfielder"|"Defender"|"Goalkeeper", "maxYears": number }

Optional environment variable for the backend:

- TEAM_CSV_PATH: override path to teams.csv
