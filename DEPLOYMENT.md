# Deployment Guide

## Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications. Follow these steps:

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? Select your account
   - Link to existing project? **No**
   - What's your project's name? **jumbo** (or your preferred name)
   - In which directory is your code located? **./**
   - Want to modify settings? **No**

5. Your app will be deployed! You'll get a URL like `https://your-project.vercel.app`

### Option 2: Deploy via GitHub (Recommended for Assignment Submission)

1. Initialize git repository (if not done already):
```bash
git init
git add .
git commit -m "Initial commit: User Management Dashboard"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/your-username/your-repo.git
git branch -M main
git push -u origin main
```

4. Go to [Vercel](https://vercel.com/):
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

5. Your app will be live in minutes!

### Option 3: Deploy via Vercel Dashboard

1. Go to [Vercel](https://vercel.com/)
2. Sign up or log in
3. Click "Add New Project"
4. Choose "Import Git Repository" or "Upload files"
5. If uploading files:
   - Zip your project folder (exclude `node_modules` and `.next`)
   - Upload the zip
6. Vercel will automatically detect Next.js and configure everything
7. Click "Deploy"

## Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod
```

4. Follow the prompts and your site will be live!

## Environment Variables

This project doesn't require environment variables by default since it uses the public JSONPlaceholder API. If you want to use a different API:

1. Create a `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=https://your-api.com
```

2. Update `lib/axios.ts` to use `process.env.NEXT_PUBLIC_API_URL`

3. Add environment variables in your deployment platform:
   - **Vercel**: Settings → Environment Variables
   - **Netlify**: Site settings → Build & deploy → Environment

## Post-Deployment Checklist

- [ ] Test all features on the deployed site
- [ ] Check dark mode persistence
- [ ] Test user CRUD operations
- [ ] Verify pagination works
- [ ] Check responsive design on mobile
- [ ] Test user detail pages
- [ ] Verify activity log is working

## Troubleshooting

### Build Errors

If you encounter build errors:

1. Clear cache and rebuild:
```bash
rm -rf .next node_modules
npm install
npm run build
```

2. Check for TypeScript errors:
```bash
npm run lint
```

### API Issues

If the API is not working:
- Check if JSONPlaceholder is accessible
- Verify axios configuration in `lib/axios.ts`
- Check browser console for CORS errors

### Dark Mode Not Persisting

- Ensure localStorage is enabled in browser
- Check if Zustand persistence is working
- Clear browser cache and try again

## Custom Domain

### Vercel

1. Go to your project settings on Vercel
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Netlify

1. Go to "Domain settings"
2. Click "Add custom domain"
3. Update your DNS records as instructed

## Performance Optimization

The app is already optimized with:
- Next.js App Router for automatic code splitting
- React Query for data caching
- Optimistic updates for instant UI feedback
- TailwindCSS for minimal CSS bundle size

## Monitoring

Consider adding these services:
- **Vercel Analytics** - Built-in analytics for Vercel deployments
- **Sentry** - Error tracking and monitoring
- **Google Analytics** - User behavior tracking

## Support

If you encounter any issues during deployment:
1. Check the deployment logs in your platform's dashboard
2. Verify all dependencies are installed correctly
3. Ensure Node.js version is compatible (18.x or higher)
