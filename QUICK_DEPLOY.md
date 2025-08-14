# Quick Deployment Guide - PulseVote

## Current Setup
- **Backend**: Deployed on Render at `https://live-polling-system-egt7.onrender.com`
- **Frontend**: Deploy to Vercel

## Deploy Frontend to Vercel

### Step 1: Push Changes
1. Commit and push your updated code to GitHub
2. Make sure the backend CORS is updated with your Render URL

### Step 2: Deploy to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: `Create React App`
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

### Step 3: Set Environment Variable
1. In Vercel project settings, go to "Environment Variables"
2. Add:
   - **Key**: `REACT_APP_BACKEND_URL`
   - **Value**: `https://live-polling-system-egt7.onrender.com`
   - **Environment**: Production, Preview, Development

### Step 4: Deploy
1. Click "Deploy"
2. Wait for deployment to complete
3. Copy your Vercel URL

## Test Your Deployment

1. **Test Backend**: Visit `https://live-polling-system-egt7.onrender.com`
   - Should show: `{"message":"PulseVote Backend Server","status":"running",...}`

2. **Test Frontend**: Visit your Vercel URL
   - Should connect to backend automatically
   - Test teacher and student functionality

## Troubleshooting

### Vercel Environment Variable Error
- Make sure to set `REACT_APP_BACKEND_URL` in Vercel dashboard
- Don't use the `@react_app_backend_url` reference

### Backend Connection Issues
- Check that CORS includes your Vercel domain
- Verify the backend URL is correct in frontend environment variables

### Render Backend Errors
- The backend is now configured correctly for API-only deployment
- No more static file serving errors

## Environment Variables Summary

**Frontend (Vercel)**:
```
REACT_APP_BACKEND_URL=https://live-polling-system-egt7.onrender.com
```

**Backend (Render)**:
- No additional environment variables needed
- CORS is configured to allow Vercel domains
