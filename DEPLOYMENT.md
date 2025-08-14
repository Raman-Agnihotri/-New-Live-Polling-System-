# Deployment Guide - Live Polling System

This guide will help you deploy your Live Polling System to Vercel (Frontend) and Render (Backend).

## Prerequisites

- GitHub account
- Vercel account (free)
- Render account (free)
- Your project pushed to GitHub

## Step 1: Deploy Backend to Render

### Prepare Your Repository

1. Push your code to GitHub if you haven't already
2. Ensure your server folder structure is correct:
   ```
   server/
   ├── index.js
   ├── package.json
   └── (other server files)
   ```

### Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - Name: `live-polling-backend` (or your preferred name)
   - Root Directory: `server` (important!)
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: Free

5. Click "Create Web Service"
6. Wait for deployment (usually 2-3 minutes)
7. Copy your Render URL (e.g., `https://your-app-name.onrender.com`)

### Update CORS Configuration

1. Go to your Render dashboard
2. Find your deployed service
3. Go to "Environment" tab
4. Add environment variable:
   - Key: `FRONTEND_URL`
   - Value: `https://your-frontend-domain.vercel.app` (you'll get this in step 2)

## Step 2: Deploy Frontend to Vercel

### Prepare Frontend

1. Create `.env.local` file in your project root:
   ```bash
   # .env.local
   REACT_APP_BACKEND_URL=https://your-backend-app.onrender.com
   ```

2. Update server CORS (in `server/index.js`):
   ```javascript
   origin: [
     "http://localhost:3000", 
     "http://127.0.0.1:3000",
     "https://your-frontend-domain.vercel.app", // Your Vercel domain
   ]
   ```

### Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: `Create React App`
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

5. Add Environment Variables:
   - Key: `REACT_APP_BACKEND_URL`
   - Value: `https://your-backend-app.onrender.com` (your Render URL)

6. Click "Deploy"
7. Wait for deployment (usually 1-2 minutes)
8. Copy your Vercel URL (e.g., `https://your-app-name.vercel.app`)

### Update Backend CORS

1. Go back to Render dashboard
2. Update your backend CORS with your actual Vercel domain
3. Redeploy the backend if needed

## Step 3: Test Your Deployment

### Test Backend
```bash
# Test your backend API
curl https://your-backend-app.onrender.com/api/status
```

### Test Frontend
1. Open your Vercel URL
2. Check browser console for connection errors
3. Test the polling functionality

## Step 4: Custom Domain (Optional)

### Vercel Custom Domain
1. Go to your Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS settings

### Render Custom Domain
1. Go to your Render service settings
2. Click "Custom Domains"
3. Add your custom domain
4. Update DNS settings

## Troubleshooting

### Common Issues

1. CORS Errors:
   - Ensure your backend CORS includes your frontend domain
   - Check that the domain is exactly correct (including https://)

2. Socket.IO Connection Issues:
   - Verify your backend URL is correct in frontend environment variables
   - Check that WebSocket connections are allowed on your hosting platform

3. Build Errors:
   - Ensure all dependencies are in package.json
   - Check that build commands are correct

4. Environment Variables:
   - Verify environment variables are set correctly
   - Remember to redeploy after changing environment variables

### Debug Steps

1. Check Render logs for backend errors
2. Check Vercel logs for frontend build errors
3. Check browser console for connection issues
4. Test API endpoints directly

## Environment Variables Reference

### Frontend (.env.local)
```bash
REACT_APP_BACKEND_URL=https://your-backend-app.onrender.com
```

### Backend (Render Environment Variables)
```bash
FRONTEND_URL=https://your-frontend-domain.vercel.app
NODE_ENV=production
```

## Updating Your Deployment

### Frontend Updates
1. Push changes to GitHub
2. Vercel will automatically redeploy

### Backend Updates
1. Push changes to GitHub
2. Render will automatically redeploy

## Tips

1. Use environment variables for all URLs and API keys
2. Test locally before deploying
3. Monitor your deployment logs for errors
4. Keep your dependencies updated
5. Use HTTPS for all production URLs

## Support

If you encounter issues:
1. Check the deployment logs
2. Verify all environment variables are set
3. Test the application locally first
4. Check the troubleshooting section above

---

**Happy Deploying!**
