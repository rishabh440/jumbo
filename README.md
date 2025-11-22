# User Management Dashboard

A modern, full-featured user management dashboard built with Next.js, TypeScript, TailwindCSS, and more.

## Features

- **User Management**: View, add, edit, and delete users with optimistic updates
- **Advanced Filtering**: Search by name, filter by company, and sort by email
- **Pagination**: Smooth pagination with 10 users per page
- **User Details**: Dedicated page for each user with full information
- **Dark Mode**: Toggle between light and dark themes with persistence
- **Activity Log**: Track all user operations (add, edit, delete)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives (Dialog, Select, Switch, AlertDialog)
- **TanStack React Query** - Data fetching and caching with optimistic updates
- **Axios** - HTTP client for API requests
- **Zustand** - Lightweight state management with persistence

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page with user table
│   ├── globals.css         # Global styles
│   └── users/
│       └── [id]/
│           └── page.tsx    # User detail page
├── components/
│   ├── Navbar.tsx          # Navigation with dark mode toggle
│   ├── UserTable.tsx       # Main table with search, filter, sort
│   ├── UserDialog.tsx      # Add/Edit user modal
│   ├── DeleteDialog.tsx    # Delete confirmation modal
│   └── ActivityLog.tsx     # Activity log sidebar
├── store/
│   └── useStore.ts         # Zustand store (dark mode, user, logs)
├── lib/
│   ├── axios.ts            # Axios instance configuration
│   ├── queryClient.ts      # React Query configuration
│   └── utils.ts            # Helper functions
└── types/
    └── user.ts             # TypeScript interfaces
```

## Key Features Explained

### Optimistic Updates

All mutations (add, edit, delete) use optimistic updates, meaning the UI updates immediately before the server responds, providing a snappy user experience.

### Dark Mode

Dark mode preference is stored in localStorage and persists across sessions. The toggle is accessible in the navbar.

### Activity Log

Every user operation is logged with timestamps and displayed in the sidebar. Logs are persisted in localStorage.

### Pagination

The table shows 10 users per page with Previous/Next buttons. Pagination state is maintained when filtering and searching.

### Search & Filter

- **Search**: Real-time search by user name
- **Filter**: Dropdown to filter by company
- **Sort**: Toggle between A-Z and Z-A sorting by email

## API

The app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock API:

- GET `/users` - Fetch all users
- GET `/users/:id` - Fetch single user
- POST `/users` - Add new user
- PUT `/users/:id` - Update user
- DELETE `/users/:id` - Delete user

## Future Improvements

- Add user avatars with image upload
- Implement role-based access control
- Add more filter options (by email, phone)
- Export users to CSV/PDF
- Add user analytics dashboard
- Implement real-time collaboration
- Add keyboard shortcuts

## License

MIT
