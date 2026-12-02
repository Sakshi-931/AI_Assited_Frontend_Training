# Employee Management — React + Vite Learning Project

A beginner-friendly **Employee Management** application built with **React**, **Vite**, **JavaScript**, **SCSS**, and **json-server** to demonstrate core React fundamentals and REST API persistence.

## Tech Stack

- React (Functional Components, Hooks: `useState`, `useEffect`)
- Vite (Dev server on `http://localhost:5173`)
- `json-server` (Local JSON REST API on `http://localhost:3001`)
- JavaScript (ES Modules)
- SCSS (Variables & component-scoped stylesheets)

## Project Structure

```text
Pratical_react/
├── db.json
├── src/
│   ├── components/
│   │   ├── EmployeeCard/
│   │   │   ├── EmployeeCard.jsx
│   │   │   └── EmployeeCard.scss
│   │   ├── EmployeeForm/
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── EmployeeForm.scss
│   │   ├── EmployeeList/
│   │   │   ├── EmployeeList.jsx
│   │   │   └── EmployeeList.scss
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.jsx
│   │   │   └── SearchBar.scss
│   │   └── SelectedEmployee/
│   │       ├── SelectedEmployee.jsx
│   │       └── SelectedEmployee.scss
│   ├── styles/
│   │   ├── _variables.scss
│   │   └── main.scss
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start `json-server` in one terminal (`http://localhost:3001`):
   ```bash
   npm run server
   ```

3. Start the Vite dev server in a second terminal (`http://localhost:5173`):
   ```bash
   npm run dev
   ```

Open `http://localhost:5173` in your browser.

## Soft Delete Persistence (`db.json`)

- Clicking **Delete** sends `PATCH http://localhost:3001/employees/:id` with `{ "isDeleted": true }`.
- `json-server` updates `db.json` directly on disk so the soft deletion persists across browser refreshes.
