# GigFlow – Task Management Dashboard

GigFlow is a responsive frontend task management dashboard for a gig-work platform. It allows administrators to view, organize and manage jobs through a centralized interface.

## Live Demo

- Live Application: [GigFlow Dashboard](https://new-gigflow-dashboard.vercel.app/)
- GitHub Repository: [Source Code](https://github.com/sahithibandaru23/gigflow-dashboard)

## Features

- Mock login with email and password validation
- Protected dashboard routes and logout
- Dynamic job summary cards
- 30 initial sample job records
- Search by job title or client name
- Filter jobs by status
- Sort jobs by budget and due date
- Pagination
- Add, edit and delete jobs
- Reusable job form with validation
- Delete confirmation dialog
- Loading, empty and error states
- Data persistence using localStorage
- Responsive desktop and mobile layouts
- Password visibility toggle

## Tech Stack

- React.js
- TypeScript
- Tailwind CSS
- Vite
- React Router DOM
- Lucide React
- Local JSON
- Browser localStorage

## Getting Started

Install the dependencies:

    npm install

Start the development server:

    npm run dev

Open http://localhost:5173 in your browser.

## Demo Credentials

- Email: admin@gigflow.example
- Password: Admin@123

## Project Structure

    src/
    ├── components/
    │   ├── SummaryCards.tsx
    │   ├── JobsTable.tsx
    │   ├── JobFilters.tsx
    │   ├── JobForm.tsx
    │   ├── Pagination.tsx
    │   ├── DeleteDialog.tsx
    │   └── ProtectedRoute.tsx
    ├── pages/
    │   ├── Login.tsx
    │   └── Dashboard.tsx
    ├── data/
    │   └── jobs.json
    ├── services/
    │   └── jobService.ts
    ├── types/
    │   └── job.ts
    ├── utils/
    │   └── validation.ts
    ├── App.tsx
    ├── main.tsx
    └── index.css

## Design Decisions

- React functional components and hooks are used for state management.
- TypeScript provides type safety for job records and component props.
- Reusable components separate dashboard functionality into smaller modules.
- Tailwind CSS provides consistent styling and responsive layouts.
- Search, filtering, sorting and pagination operate together on the job dataset.
- A separate service handles local data retrieval and persistence.
- LocalStorage preserves job changes across browser refreshes.

## Build and Lint

Create a production build:

    npm run build

Run ESLint:

    npm run lint

## Limitations

- Authentication is simulated on the client side.
- No backend or database is connected.
- Data is stored locally in the browser.
- Mock authentication is not intended for production use.

## Future Improvements

- Backend REST API integration
- Secure authentication and authorization
- Database integration
- Unit and integration testing
- Dark mode
- Advanced analytics and reporting


## Author

Bandaru Sahithi