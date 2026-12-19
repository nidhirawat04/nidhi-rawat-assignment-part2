# Wyrd — Unified Workspace

A unified workspace for Wyrd Media Labs that brings Projects, Clients, Finance, Hiring and Sales together into a single, consistent application.

## Overview

The application addresses the problem of fragmented workflows, where team members frequently switch between multiple tools with different interfaces and navigation patterns.

Wyrd Workspace provides a centralized experience built around a shared design system, role-based navigation and actionable information.

## Key Features

### Unified Navigation

- Five connected modules: Projects, Clients, Finance, Hiring and Sales.
- Consistent navigation and interface patterns across all modules.
- Responsive sidebar for desktop and mobile devices.

### Role-Based Workspace

Two fictional user profiles demonstrate different workspace permissions:

| Role | Accessible modules |
|---|---|
| Producer | Projects, Clients, Finance, Hiring, Sales |
| Editor | Projects, Clients |

Switching roles updates navigation, dashboard statistics, accessible records and meeting agenda topics.

### Home Dashboard

- Consolidated pending work across accessible modules.
- Clear distinction between items waiting on the client and items waiting on the internal team.
- Overdue and due-today indicators.
- Search, module filters, deadline filters and responsibility filters.
- Quick access to upcoming client calls.

### Before the Client Call

A consolidated client workspace designed to help team members prepare for upcoming meetings.

- Latest client message positioned near the top of the page.
- Upcoming meeting information and agenda.
- Client contact information.
- Outstanding actions and responsibilities.
- Connected project, finance, hiring and sales records.
- Role-aware information display.

### Design System

A dedicated design system page documents the visual foundations and reusable interface components.

**Foundations**

- Colour palette
- Typography scale
- Spacing system
- Light and dark themes

**Core components**

1. Button
2. Input
3. Table Row
4. Status Tag
5. Card
6. Tabs
7. Empty State
8. Alert

These components are reused throughout the application to maintain visual and functional consistency.

## Design Decisions

- **Unified visual language:** A shared set of design tokens ensures consistency across all five modules.
- **Responsibility-first interface:** Explicit labels distinguish work waiting on the client from work waiting on the internal team.
- **Actionable dashboard:** Pending work is prioritized by deadline and priority rather than relying solely on aggregate statistics.
- **Contextual client workspace:** Related information is consolidated using shared client identifiers, reducing the need to navigate between modules before a meeting.
- **Reusable architecture:** All five module pages use a shared, configuration-driven component.
- **Progressive disclosure:** Role-based navigation reduces unnecessary information for users with limited workspace requirements.

## Tech Stack

- React
- Vite
- JavaScript
- React Router
- CSS
- Lucide React
- LocalStorage

## Project Structure

```text
src/
├── components/
│   ├── layout/
│   └── ui/
├── context/
│   └── WorkspaceContext.jsx
├── data/
│   ├── clients.js
│   ├── projects.js
│   ├── finance.js
│   ├── hiring.js
│   ├── sales.js
│   ├── meetings.js
│   ├── navigation.js
│   ├── moduleConfig.js
│   └── workspace.js
├── pages/
│   ├── Home.jsx
│   ├── ModulePage.jsx
│   ├── ClientDetail.jsx
│   └── DesignSystem.jsx
├── styles/
│   ├── tokens.css
│   ├── global.css
│   ├── layout.css
│   └── components.css
├── App.jsx
└── main.jsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Home dashboard |
| `/projects` | Project management |
| `/clients` | Client directory |
| `/clients/CL001` | Bloom Studio client workspace |
| `/finance` | Financial records |
| `/hiring` | Recruitment and resource requirements |
| `/sales` | Sales opportunities |
| `/design-system` | Design system documentation |

## How to Explore

1. Open the Home dashboard.
2. Explore the five workspace modules as a Producer.
3. Use the responsibility filters to identify pending actions.
4. Click **Prepare for call** to explore Bloom Studio's consolidated client workspace.
5. Switch to the Editor role to experience restricted navigation and information access.
6. Visit the Design System page to explore the shared components.
7. Toggle between light and dark themes.

## Scope and Limitations

This application is a frontend prototype developed for an assignment.

- All business records and user profiles are fictional.
- Role-based access is simulated on the frontend.
- Meeting times and deadlines use demonstration values.
- User role and theme preferences are persisted using LocalStorage.
- Backend authentication, live APIs and full record management are outside the current scope.

## Author

Nidhi Rawat

Developed as part of a Frontend Developer Internship assignment.
