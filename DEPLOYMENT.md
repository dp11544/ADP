# Deployment & Local Setup Guide

## Running Locally

To run this portfolio locally on your machine:

1. **Install Dependencies**: Make sure you have Node JS installed. Open a terminal in the `portfolio` folder and run:
   ```bash
   npm install
   ```
2. **Start the Development Server**:
   ```bash
   npm run dev
   ```
3. **View in Browser**: Open the link provided in your terminal (usually `http://localhost:5173` or `http://localhost:5174`).

---

## Deploying to Vercel

Vercel is the easiest and best platform for React/Vite applications. It is free for personal portfolios and offers automatic deployments.

### Option 1: Quick Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** globally on your computer:
   ```bash
   npm i -g vercel
   ```
2. **Login to Vercel**:
   ```bash
   vercel login
   ```
   *Follow the prompts in your browser to log in.*

3. **Deploy the Project**:
   Ensure you are in the `portfolio` directory, then run:
   ```bash
   vercel
   ```
4. **Follow the On-Screen Prompts**:
   - Set up and deploy `~\portfolio`? **[Y]**
   - Which scope do you want to deploy to? **[Select your account]**
   - Link to existing project? **[N]**
   - What's your project's name? **[portfolio]**
   - In which directory is your code located? **[./]**
   - Want to modify these settings? **[N]**

Vercel will build and deploy your app. Once tested, build for production by running:
```bash
vercel --prod
```

### Option 2: Deploy via GitHub

1. Create a new repository on your GitHub account.
2. Initialize this folder as a Git repository and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo-name.git
   git push -u origin main
   ```
3. Go to [Vercel.com](https://vercel.com/) and click **Add New Panel > Project**.
4. Import your newly created GitHub repository.
5. Vercel will automatically detect `Vite` as the framework.
6. Click **Deploy**. In under a minute, your portfolio will be live!

### Notes
- We have already included a `vercel.json` file in this project, which ensures that dynamic routing works seamlessly if you expand the site in the future!
