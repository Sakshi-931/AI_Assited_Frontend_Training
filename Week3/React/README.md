# Employee Management System — Frontend Only

A professional, responsive Employee Management System frontend built with **React** and **SCSS**, configured with **Vite** and **React Router**.

## Project Highlights

- **Pure Frontend**: Clean client-side architecture with decoupled static mock data models.
- **SCSS Architecture**: Modular SASS files (`_variables.scss`, `_mixins.scss`, `_reset.scss`, `_typography.scss`, and component styles).
- **No Heavy Libraries**: Zero bloated external CSS frameworks or Tailwind; pure semantic SCSS and lightweight SVG icons.
- **Responsive Layout**: Fluid sidebar and navigation adaptable for mobile, tablet, and desktop viewports.
- **Component Driven**: Modular, reusable UI components (`Card`, `Button`, `Avatar`, `SectionHeader`).

## Directory Structure

```text
Week3/React/
├── public/
│   └── assets/
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   └── Icons.jsx
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Avatar.jsx / .scss
│   │   │   ├── Button.jsx / .scss
│   │   │   ├── Card.jsx / .scss
│   │   │   └── SectionHeader.jsx / .scss
│   │   ├── dashboard/
│   │   │   ├── AttendanceSummary.jsx / .scss
│   │   │   └── EmployeeInfoCard.jsx / .scss
│   │   ├── layout/
│   │   │   ├── MainLayout.jsx / .scss
│   │   │   ├── Sidebar.jsx / .scss
│   │   │   └── TopNavbar.jsx / .scss
│   │   ├── attendance/
│   │   │   ├── AttendanceSummary.jsx / .scss
│   │   │   └── AttendanceTable.jsx / .scss
│   │   ├── policies/
│   │   │   └── PolicyCard.jsx / .scss
│   │   └── profile/
│   │       ├── EmergencyContact.jsx
│   │       ├── FamilyInformation.jsx
│   │       ├── PersonalInfo.jsx
│   │       └── ProfileCards.scss
│   ├── data/
│   │   ├── attendanceData.js
│   │   ├── employeeData.js
│   │   └── policiesData.js
│   ├── pages/
│   │   ├── Attendance/
│   │   │   └── Attendance.jsx / .scss
│   │   ├── CompanyPolicies/
│   │   │   └── CompanyPolicies.jsx / .scss
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx / .scss
│   │   └── MyProfile/
│   │       └── MyProfile.jsx / .scss
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── styles/
│   │   ├── _mixins.scss
│   │   ├── _reset.scss
│   │   ├── _typography.scss
│   │   ├── _variables.scss
│   │   └── main.scss
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Available Scripts

In the project root directory, you can run:

### `npm run dev`
Runs the app in development mode at `http://localhost:3000`.

### `npm run build`
Bundles and builds the production package into the `dist/` directory.

### `npm run preview`
Locally previews the production build.

## Routes
- `/dashboard`: Employee identity overview card and attendance statistics.
- `/profile`: Detailed personal, emergency contact, and family records.
- `/attendance`: Monthly attendance metrics and detailed day-by-day attendance log.
- `/policies`: Official company policy guidelines and working hour rules.
