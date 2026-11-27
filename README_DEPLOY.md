# Deployment Guide for Datum Website

This guide provides step-by-step instructions for deploying your MERN stack application.

## 1. Backend Deployment (Render)

We recommend using [Render](https://render.com/) for the backend.

### Steps:
1. Create a new **Web Service** on Render.
2. Connect your GitHub repository.
3. Set the following configuration:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Add the following **Environment Variables** in the Render dashboard:
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `JWT_SECRET`: A long, random string for security.
   - `PORT`: `8080` (or any port, Render usually handles this automatically).

## 2. Frontend Deployment (Vercel)

We recommend using [Vercel](https://vercel.com/) for the React frontend.

### Steps:
1. Create a new project on Vercel.
2. Connect your GitHub repository.
3. Set the following configuration:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `.` (leave as default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add the following **Environment Variable**:
   - `VITE_API_BASE_URL`: The URL of your deployed Render backend (e.g., `https://your-backend.onrender.com/api`).

## 3. Database (MongoDB Atlas)

Ensure your MongoDB Atlas cluster allows connections from your deployment platforms:
1. Go to **Network Access** in MongoDB Atlas.
2. Add `0.0.0.0/0` (allow access from anywhere) or specifically add the IP addresses of your Render service.

> [!CAUTION]
> Render's filesystem is ephemeral. Any files uploaded to the `uploads` folder will be deleted when the service restarts or redeploys. For a production environment, we recommend using a cloud storage service like [Cloudinary](https://cloudinary.com/) or AWS S3.

## 4. Verification

Once deployed:
1. Visit your Vercel URL.
2. Check if the frontend loads.
3. Verify that the admin login and other features work properly.
