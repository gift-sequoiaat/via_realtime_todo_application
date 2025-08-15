# Real-time Todo App

A simple, modern todo application built with React, Vite, and Tailwind CSS. Currently using localStorage for data persistence with placeholder authentication.

## Features

- ✅ Add, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Local data persistence with localStorage
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Clean and simple design
- ✅ Login/Signup pages (placeholder for now)

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Data Storage**: localStorage (temporary)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── TodoList.jsx       # Main todo component
│   ├── Login.jsx          # Login page (placeholder)
│   ├── Signup.jsx         # Signup page (placeholder)
│   └── ProtectedRoute.jsx # Route protection component
├── contexts/
│   └── AuthContext.jsx    # Authentication context (placeholder)
├── App.jsx                # Main app component with routing
├── main.jsx               # App entry point
└── index.css              # Global styles with Tailwind
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Current State

This app is currently using localStorage for data persistence and has placeholder authentication components. The authentication system is ready to be integrated with a backend service like PocketBase.

## Next Steps

To add real authentication and real-time features:

1. Set up PocketBase backend
2. Install Zustand for state management
3. Implement real authentication with PocketBase
4. Add real-time updates using WebSocket or polling

## Contributing

Feel free to submit issues and enhancement requests!
