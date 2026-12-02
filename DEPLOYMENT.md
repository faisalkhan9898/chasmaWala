# Deploying ChashmaWala by Sai Optical (Render + Vercel)

Follow these two quick steps to deploy your backend on **Render** and your frontend on **Vercel**.

---

## 1. Deploy Backend on Render

1. Go to [https://dashboard.render.com](https://dashboard.render.com) → **New +** → **Web Service** (or **Blueprint** to auto-import `render.yaml`).
2. Connect your GitHub repository: `faisalkhan9898/chasmaWala`.
3. Configure the service:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/health`
4. Add these **Environment Variables** in Render:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = *(your MongoDB Atlas connection string from `backend/.env`)*
   - `JWT_SECRET` = *(a strong random secret string)*
   - `CLIENT_URL` = *(your Vercel URL once deployed, e.g. `https://chasmawala.vercel.app`)*
5. Click **Create Web Service**.
   - Once live, test `https://<your-render-service>.onrender.com/api/health` — it should return `"status": "healthy"` and `"database": "connected"`.
   - **Important**: In **MongoDB Atlas → Network Access**, make sure `0.0.0.0/0` (Allow Access from Anywhere) is enabled so Render's dynamic IPs can reach your Atlas cluster.

---

## 2. Deploy Frontend on Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new) and import `faisalkhan9898/chasmaWala`.
2. Configure the project:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add this **Environment Variable** in Vercel:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`
4. Click **Deploy**.
   - `frontend/vercel.json` is already configured so React Router routes (`/shop`, `/product/...`, `/account`, `/admin`) work seamlessly on direct page loads and refreshes.
5. After Vercel gives you your live domain (e.g. `https://chasmawala.vercel.app`), add it as `CLIENT_URL` in Render's Environment Variables (note: `*.vercel.app` origins are already permitted automatically by CORS).
