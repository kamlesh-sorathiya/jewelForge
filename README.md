# Manufacturing Operations Hub

A React + TypeScript prototype for a plant supervisor to monitor equipment health and operational exceptions. Built as a frontend technical exercise; all data is simulated.

## Requirements

- Node.js 20.19+ (or a current supported LTS release)
- npm

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run build       # Type-check and create a production build
npm run test        # Run unit/component tests
npm run test:watch  # Run tests in watch mode
npm run preview     # Preview the production build
```

## Problem and intended user

Plant supervisors need a quick way to identify equipment that is operational, requires attention, or is undergoing maintenance. This prototype presents an equipment overview with search, status filtering, and a state-changing action.

## Architecture

- `app/`: application composition and providers
- `components/`: shared layout and reusable UI
- `features/`: domain-oriented features (dashboard, equipment, maintenance)
- `mocks/`: local simulated data
- `theme/`: centralized Material UI theme

The initial implementation keeps the state local to the dashboard because the current workflow is small. If equipment state must be shared across routes, it can move to a feature-level context/reducer or a query/cache layer when a real API is introduced.

## Key decisions and tradeoffs

- React + TypeScript provide component composition and explicit domain contracts.
- Material UI provides consistent accessible primitives and responsive layout tools.
- Local mock data avoids backend scope and keeps the exercise focused on frontend engineering.
- Search and status filtering are derived from source state rather than duplicated in state.
- The current table is intentionally simple; pagination, server-side sorting, and virtualization are future options if data volume grows.

## Assumptions

- Equipment metrics and timestamps are illustrative, not operational telemetry.
- “Mark operational” is a demonstration action and does not represent a real maintenance approval process.

## Next improvements

- Add a dedicated equipment detail view and maintenance workflow.
- Add loading and recoverable error states around a simulated service.
- Add production trend and downtime visualizations.
- Add focused tests for filtering, empty states, and status updates.
- Improve keyboard interaction and responsive table behavior for narrow screens.
