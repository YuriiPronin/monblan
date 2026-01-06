# Frontend Test Task (React)

## Description
Single-page application built according to the provided design.
The project demonstrates layout implementation, component structure, and basic UI interactions without business logic.

## Demo
Live demo is available here:  
https://monblan.vercel.app/

## Tech Stack
- React (Create React App)
- JavaScript (ES6)
- styled-components
- react-datepicker

## Features
- Responsive layout (desktop / tablet / mobile)
- Page-level header with decorative elements
- Toggle between two gallery views:
  - Rows (list view)
  - Tiles (grid view)
- Static mock data (no backend integration)
- Date pickers (UI only, no filtering logic)
- "Load more" button (visual only, non-functional)

## Project Structure
- `pages` – page-level components
- `shared/ui` – reusable UI components (cards, icons)
- `mock` – mock data used for rendering content
- `images` – static assets

## Notes
- All data is hardcoded as requested.
- No routing or backend communication is implemented.
- The project focuses on UI and layout accuracy rather than functionality.

## Getting Started
```bash
npm install
npm start
The app will be available at http://localhost:3000.

Build
npm run build