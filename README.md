# Task Manager

A modern, multi-page Task Manager and Notes web application built with **React**, **Vite**, **Tailwind CSS**, and **React Router**, featuring persistent `localStorage` state and deployed on **GitHub Pages**.

🔗 **Live Demo:** [https://mrinalhalder.github.io/task-manager-app/](https://mrinalhalder.github.io/task-manager-app/)

---

## Features

- **Task Management Views:** Navigate across dedicated views (`Home`, `Pending`, `Completed`, `Starred`, `Search`, and `Notes`) using `HashRouter`.
- **Interactive Task Workflow:** Create, edit inline, toggle completion, star important tasks, and filter tasks effortlessly.
- **Search & Filtering:** Live search filtering with typo/suggestion support for quick task discovery.
- **Notes Module:**
  - Create, read, update (edit), and delete notes.
  - Pin important notes to keep them prioritized at the top.
  - Synchronized edit state with composer reset on save or cancel.
- **Persistent Storage:** Automatically saves tasks and notes in browser `localStorage` so data stays intact across reloads.
- **Responsive UI:** Styled with Tailwind CSS for clean layouts across mobile and desktop screens.

---

## Tech Stack

- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Routing:** `react-router-dom` (`HashRouter`)
- **State & Persistence:** React Hooks (`useState`, `useEffect`, custom `localStorage` hook)
- **Deployment:** GitHub Pages (`gh-pages`)

---

## Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/mrinalhalder/task-manager-app.git](https://github.com/mrinalhalder/task-manager-app.git)
   cd task-manager-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

---

## Deployment to GitHub Pages

This project uses `gh-pages` to publish the built `dist` directory to the `gh-pages` branch:

```bash
npm run deploy
```

Make sure `base` in `vite.config.js` and `homepage` in `package.json` match your repository URL (`/task-manager-app/`).

---

## Future Improvements

- Due dates, priorities, and category filters for tasks
- Backend API & cloud sync support
- AI-assisted task breakdown and smart reminders