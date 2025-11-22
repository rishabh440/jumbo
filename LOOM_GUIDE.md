# Loom Video Guide (5-10 minutes)

Use this guide to create your Loom video walkthrough of the project.

## Introduction (30 seconds)

"Hi! I'm [Your Name], and I've built this User Management Dashboard as part of the Jumbo React assignment. This is a full-featured application using Next.js, TypeScript, TailwindCSS, Radix UI, React Query, Axios, and Zustand."

## Feature Walkthrough (4-5 minutes)

### 1. Overview (30 seconds)
- Show the main dashboard with the user table
- Point out the navbar with logged-in user and dark mode toggle
- Show the activity log sidebar

### 2. User Table Features (1 minute)
- **Search**: Type in the search box to filter by name
- **Company Filter**: Use the dropdown to filter by company
- **Sort**: Click the "Email A→Z" button to toggle sorting
- **Pagination**: Show how pagination works with Prev/Next buttons
- Mention: "The table shows 10 users per page and maintains state across filters"

### 3. Add User (1 minute)
- Click "Add User" button
- Fill out the form (Name, Email, Phone, Company)
- Submit and show optimistic update
- Point out: "Notice how the user appears immediately - that's optimistic updates in action"
- Show activity log updated with "Added [User Name]"

### 4. Edit User (45 seconds)
- Click "Edit" on a user row
- Modify some fields
- Save and show the update
- Point out activity log entry

### 5. Delete User (45 seconds)
- Click "Delete" on a user
- Show the confirmation dialog
- Confirm deletion
- Show optimistic removal and activity log

### 6. User Detail Page (45 seconds)
- Click on a user row to navigate to detail page
- Show all user information including address
- Click back button to return

### 7. Dark Mode (30 seconds)
- Toggle dark mode in navbar
- Show how the entire UI changes
- Mention: "Dark mode preference is persisted in localStorage"
- Refresh the page to show persistence

### 8. Responsive Design (30 seconds)
- Resize browser window or use mobile view
- Show how table becomes scrollable
- Show how activity log moves on mobile

## Code Structure & Architecture (2-3 minutes)

### 1. Folder Structure (1 minute)
Open the project in your editor and explain:

```
"The project follows a clean, organized structure:

- app/ - Contains all our pages using Next.js App Router
  - layout.tsx sets up providers
  - page.tsx is our main dashboard
  - users/[id]/page.tsx is our dynamic user detail page

- components/ - All reusable React components
  - Navbar, UserTable, UserDialog, DeleteDialog, ActivityLog

- store/ - Zustand store for global state
  - Manages dark mode, logged-in user, and activity logs
  - Uses localStorage persistence

- lib/ - Configuration and utilities
  - axios.ts configures our HTTP client
  - queryClient.ts sets up React Query
  - utils.ts has helper functions like getInitials

- types/ - TypeScript interfaces
  - Strong typing for User, ActivityLog, etc."
```

### 2. Key Technical Decisions (1-2 minutes)

Open a component (like UserTable.tsx) and explain:

**State Management:**
"I used Zustand for global state because it's lightweight and has great TypeScript support. Dark mode and activity logs persist across sessions using localStorage middleware."

**Data Fetching:**
"React Query handles all API calls with automatic caching and optimistic updates. When you add or delete a user, the UI updates immediately before the server responds - this gives a snappy feel."

**Component Library:**
"I chose Radix UI because it provides accessible, unstyled primitives. The Dialog, Select, and AlertDialog components are production-ready and accessible."

**Styling:**
"TailwindCSS with dark mode support. I'm using the 'dark' class strategy with Zustand to toggle between themes."

### 3. Code Quality (30 seconds)

"All code is fully typed with TypeScript. I've used proper component composition, custom hooks where appropriate, and followed React best practices. The code is clean, readable, and maintainable."

## Improvements & Future Work (1 minute)

"If I had more time, I would add:

1. **User avatars** - Image upload and display
2. **Advanced filtering** - Multi-select filters, date ranges
3. **Bulk operations** - Select multiple users for bulk actions
4. **Export functionality** - Export to CSV or PDF
5. **Real-time updates** - WebSocket integration for collaborative editing
6. **Testing** - Unit tests with Jest and E2E tests with Playwright
7. **Performance monitoring** - Integration with Sentry or similar
8. **Accessibility audit** - Comprehensive WCAG compliance check

The architecture is set up to easily accommodate these features."

## Closing (30 seconds)

"That's the User Management Dashboard! The app is deployed at [your-vercel-url], and the code is on GitHub at [your-github-url]. All the features from the assignment are implemented - search, filter, sort, pagination, CRUD operations with optimistic updates, dark mode, activity log, and a responsive design. Thanks for watching!"

## Tips for Recording

1. **Before Recording:**
   - Close unnecessary browser tabs
   - Clear browser console
   - Restart dev server for clean logs
   - Prepare a test user to add (e.g., "John Doe", "john@example.com")

2. **During Recording:**
   - Speak clearly and at a moderate pace
   - Show your cursor when clicking things
   - Zoom in on code when explaining architecture
   - Keep it under 10 minutes (aim for 7-8 minutes)

3. **Recording Order:**
   - Start with browser (features walkthrough)
   - Then switch to code editor (architecture)
   - End with browser again (closing remarks)

4. **Practice Run:**
   - Do a quick practice run before the actual recording
   - Time yourself to ensure you stay within 10 minutes
   - Make sure your audio is clear

## Screen Recording Setup

- Use Loom desktop app or Chrome extension
- Select "Screen + Camera" or "Screen Only"
- Choose "Full Desktop" or specific window
- Check audio input is working
- Click "Start Recording"

Good luck with your recording!
