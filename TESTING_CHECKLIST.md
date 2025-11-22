# Testing Checklist

## Before You Deploy - Test Everything!

Open http://localhost:3000 and verify:

### Initial Load
- [ ] Page loads without errors
- [ ] User table displays with 10 users
- [ ] Navbar shows first user (Leanne Graham) as logged in
- [ ] Activity log sidebar is visible (empty initially)
- [ ] Dark mode toggle is present in navbar

### User Table Features
- [ ] **Search**: Type "Ervin" - should filter to show Ervin Howell
- [ ] **Company Filter**: Select "Romaguera-Crona" - should show 1 user
- [ ] **Sort**: Click "Email A→Z" button - should toggle to "Z→A" and reverse order
- [ ] **Pagination**: Should show "Showing 1 to 10 of 10 results"
- [ ] **Row Click**: Click on any user row (avatar or name) - should navigate to detail page

### Add User
- [ ] Click "Add User" button
- [ ] Modal dialog opens
- [ ] Fill in form:
  - Name: "John Doe"
  - Email: "john@example.com"
  - Phone: "555-1234"
  - Company: "Acme Corp"
- [ ] Click "Add" button
- [ ] User appears in table immediately (optimistic update)
- [ ] Activity log shows "Added John Doe"
- [ ] Success! ✅

### Edit User
- [ ] Click "Edit" button on John Doe
- [ ] Modal opens with pre-filled data
- [ ] Change name to "Jane Doe"
- [ ] Click "Update" button
- [ ] Name updates in table immediately
- [ ] Activity log shows "Edited Jane Doe"
- [ ] Success! ✅

### Delete User
- [ ] Click "Delete" button on Jane Doe
- [ ] Confirmation dialog appears
- [ ] Click "Delete" button
- [ ] User disappears from table immediately
- [ ] Activity log shows "Deleted Jane Doe"
- [ ] Success! ✅

### User Detail Page
- [ ] Click on "Leanne Graham" in the table
- [ ] Should navigate to `/users/1`
- [ ] Page shows:
  - Large avatar with initials "LG"
  - Name: Leanne Graham
  - Email: Sincere@april.biz
  - Phone number
  - Company: Romaguera-Crona
  - Full address
- [ ] Click "← Back" button - returns to main page
- [ ] Success! ✅

### Dark Mode
- [ ] Click dark mode toggle in navbar
- [ ] Entire UI switches to dark theme instantly
- [ ] Toggle back to light mode - switches back
- [ ] Refresh page - theme persists (stays in current mode)
- [ ] Check activity log - shows all previous actions still there
- [ ] Success! ✅

### Pagination (If you have >10 users)
- [ ] Add more users until you have 11+
- [ ] "Next" button should become enabled
- [ ] Click "Next" - shows users 11-20
- [ ] Click "Previous" - shows users 1-10
- [ ] Page number updates correctly
- [ ] Success! ✅

### Responsive Design
- [ ] Open Chrome DevTools (F12)
- [ ] Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
- [ ] Select "iPhone 12 Pro"
- [ ] Table should be horizontally scrollable
- [ ] Activity log should be below the table (not sidebar)
- [ ] All buttons should be full-width on mobile
- [ ] Search and filters should stack vertically
- [ ] Success! ✅

### Activity Log Persistence
- [ ] Add/Edit/Delete a few users
- [ ] Refresh the page (F5)
- [ ] Activity log should still show all previous actions
- [ ] Success! ✅

## Browser Compatibility

Test in at least 2 browsers:
- [ ] Chrome / Edge
- [ ] Firefox
- [ ] Safari (if on Mac)

## Production Build Test

Before deploying, test the production build:

```bash
npm run build
npm start
```

- [ ] Build completes without errors
- [ ] Production server starts successfully
- [ ] Open http://localhost:3000
- [ ] All features work as in development

## Common Issues & Solutions

### Issue: Dark mode doesn't persist
**Solution**: Clear browser cache and localStorage, try again

### Issue: Users not loading
**Solution**: Check browser console for errors, verify API is accessible

### Issue: Activity log empty after refresh
**Solution**: Check localStorage in DevTools → Application → Local Storage

### Issue: Styles not loading
**Solution**: Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)

## Ready for Deployment?

If all checkboxes are ✅, you're ready to:
1. Push to GitHub
2. Deploy to Vercel
3. Test again on the deployed URL
4. Record your Loom video
5. Submit!

Good luck! 🚀
