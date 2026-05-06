# Auth Task Manager — Frontend

React.js frontend for the Auth Task Manager application with JWT authentication and task management UI.

## Tech Stack

- React.js (Vite)
- React Router DOM
- Redux Toolkit
- Axios
- Bootstrap 5
- React Hook Form + Yup
- React Toastify + SweetAlert2

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

App runs on **http://localhost:5173**

## Environment Variables

Create a `.env` file:

```env
VITE_APP_API_KEY = "AUTHTASK"
VITE_APP_BASE_URL = "http://localhost:8028/api/v1/"
VITE_APP_NAME = "Auth Task Manager"
VITE_APP_SUCCESS = 200
VITE_APP_UNAUTHORIZED = 401
VITE_APP_ERROR = 400
VITE_APP_DUPLICATE_VALUE = 409
VITE_APP_NOT_FOUND = 404
VITE_APP_INTERNAL_SERVER = 500
```

## Features

- User registration and login with form validation
- JWT token stored in sessionStorage
- Protected routes (redirects to login if not authenticated)
- Guest routes (redirects to dashboard if already logged in)
- Task dashboard with stats cards
- Create, edit, delete, and toggle task completion
- Search tasks by title
- Filter tasks by status (All / Completed / Pending)
- Pagination for task list
- Responsive design with Bootstrap 5

## Project Structure

```
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # App entry (Redux, Router, Toast)
    ├── App.jsx                   # Route definitions
    ├── index.css                 # Global styles
    ├── app.config.jsx            # Env variable exports
    ├── api/
    │   ├── apiClient.jsx         # Axios instance + interceptors
    │   ├── apiHandler.jsx        # Auth + Task API functions
    │   └── commonService.jsx     # Toast & SweetAlert helpers
    ├── components/
    │   └── Navbar.jsx            # Navigation bar
    ├── pages/
    │   ├── auth/
    │   │   ├── Login.jsx         # Login page
    │   │   └── Register.jsx      # Register page
    │   ├── tasks/
    │   │   └── TaskDashboard.jsx # Task management UI
    │   └── common/
    │       ├── Protected.jsx     # Auth route guard
    │       ├── GuestRoute.jsx    # Guest route guard
    │       ├── NotFound.jsx      # 404 page
    │       └── RedirectPathMange.jsx
    └── store/
        ├── index.js              # Redux store
        └── slice/loginSlice.js   # Login state slice
```

## Pages

| Route | Page | Access |
|-------|------|--------|
| `/login` | Login | Guest only |
| `/register` | Register | Guest only |
| `/` | Task Dashboard | Authenticated |
| `/tasks` | Task Dashboard | Authenticated |
| `*` | 404 Not Found | Public |
