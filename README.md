# User Management App

React v19 interview assignment demonstrating CRUD operations, state management, drag-and-drop, and key JavaScript/React concepts.

## Features

### User Management

- **CRUD Operations** - Create, Read, Update, Delete users with full form validation
- **Drag & Drop Table** - Reorder users in table by dragging rows
- **Debounced Search** - Real-time search by name, email, or username (500ms debounce)
- **Responsive Design** - Mobile-friendly interface with Tailwind CSS
- **Redux Toolkit** - Global state management with Redux slices
- **Error Boundary** - Graceful error handling with fallback UI
- **Loading States** - Smooth loading indicators for async operations
- **Confirmation Modals** - Safe delete operations with user confirmation

### JavaScript Concepts (utils/)

- **Deep Clone** - Three methods with examples (JSON, Recursive, structuredClone)
- **Debounce vs Throttle** - Implementations with detailed comparison
- **Event Delegation** - Performance optimization examples
- **Immutable Updates** - React/Redux state update patterns

### Forms Demo

- **Controlled Forms** - React state controls input values
- **Uncontrolled Forms** - DOM controls values with useRef
- **Side-by-side comparison** - Live examples showing pros/cons

## Tech Stack

- React v19.2.0 + TypeScript
- Redux Toolkit (state management)
- Tailwind CSS (styling)
- @dnd-kit (drag-and-drop)
- Axios (HTTP client)
- Vite (build tool)
- Formik + Yup (form validation)

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev      # http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Usage

### User Management Tab

**Features:**

- **Search** - Search by name, email, or username with 500ms debounce
- **Add User** - Click "+ Add User" to open form modal with validation
- **Edit User** - Click "Edit" button on any row to modify user details
- **Delete User** - Click "Delete" with confirmation modal for safety
- **Drag & Drop** - Drag rows to reorder users in the table
- **User Count** - Shows filtered vs total user count
- **Form Validation** - Formik + Yup validation for all user fields

### Forms Demo Tab

**Demonstrations:**

- **Controlled Forms** - React state manages input values
- **Uncontrolled Forms** - DOM manages values with useRef access
- **Side-by-side comparison** - Interactive examples showing differences
- **Real-time updates** - See how each approach handles data

## Project Structure

```
src/
├── components/
│   ├── ErrorBoundary/         # Error boundary wrapper
│   │   └── ErrorBoundary.tsx
│   ├── Layout/                # Layout components
│   │   ├── Container.tsx      # Page container
│   │   └── Header.tsx         # App header
│   ├── Users/                 # User management
│   │   ├── UserList.tsx       # User table with drag-and-drop
│   │   ├── UserForm.tsx       # Formik form with validation
│   │   └── UserModal.tsx      # Reusable modal component
│   └── FormsDemo.tsx          # Controlled vs Uncontrolled forms demo
├── hooks/
│   └── useDebounce.ts         # Custom debounce hook for search
├── services/
│   ├── api.ts                 # Axios instance configuration
│   └── userService.ts         # User CRUD API calls
├── store/
│   ├── index.ts               # Redux store configuration
│   └── slices/
│       └── usersSlice.ts      # User state management slice
├── types/
│   └── user.ts                # TypeScript interfaces (User, UserFormData)
├── utils/                     # JavaScript concept demonstrations
│   ├── deepClone.ts           # Deep cloning examples
│   ├── debounceThrottle.ts    # Debounce vs Throttle patterns
│   ├── eventDelegation.ts     # Event delegation examples
│   └── immutableUpdates.ts    # Immutable state update patterns
├── App.tsx                    # Main app with tabs
└── main.tsx                   # Entry point
```

## API

Uses **JSONPlaceholder** (`https://jsonplaceholder.typicode.com/users`) as the backend API.

- **GET** `/users` - Fetch all users
- **POST** `/users` - Create new user
- **PUT** `/users/:id` - Update user
- **DELETE** `/users/:id` - Delete user

Note: JSONPlaceholder is a fake API, so actual data persistence is simulated. The app uses Redux to maintain state locally.

## Key Concepts Demonstrated

1. **React v19** - Latest React features and patterns
2. **TypeScript** - Full type safety throughout the application
3. **Redux Toolkit** - Modern Redux with slices and async actions
4. **Drag & Drop** - @dnd-kit for sortable table rows
5. **Form Validation** - Formik + Yup for robust form handling
6. **Custom Hooks** - useDebounce for search optimization
7. **Error Boundaries** - Graceful error handling and recovery
8. **Deep Clone** - Preventing unintended mutations (utils/)
9. **Debounce vs Throttle** - Rate limiting function calls (utils/)
10. **Event Delegation** - Performance optimization patterns (utils/)
11. **Immutable Updates** - React/Redux state management (utils/)
12. **Controlled vs Uncontrolled Forms** - Form handling approaches (FormsDemo)
13. **Responsive Design** - Tailwind CSS utility-first styling
14. **Code Organization** - Clean architecture with separation of concerns

---

React v19 interview assignment by Maneesh.
