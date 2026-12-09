# Deployment Guide (GitHub & Vercel)

Follow these steps to publish your portfolio online for free using GitHub and Vercel.

## Step 1: Push Your Project to GitHub

1. Create a new repository on [GitHub](https://github.com/new) (for example: `jahid-portfolio`). Do **not** initialize it with a README since `D:\PORTFOLIO` already has one.
2. Open a terminal inside `D:\PORTFOLIO` and run:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/jahid-0071/jahid-portfolio.git
git push -u origin main
```

*(Replace `jahid-portfolio` with your chosen repository name.)*

## Step 2: Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) using your GitHub account.
2. Click **Add New → Project** and import your `jahid-portfolio` repository.
3. Vercel automatically detects **Next.js**. Keep the default build settings (`npm run build`).
4. Add Environment Variables (under **Settings → Environment Variables**):
   - `NEXT_PUBLIC_SITE_URL`: Your deployed URL (e.g. `https://jahid-portfolio.vercel.app`) — used for `sitemap.xml`, `robots.txt`, and Open Graph previews.
   - *(Optional for Contact Form Email Delivery)*:
     - `RESEND_API_KEY`: Your API key from [Resend](https://resend.com).
     - `CONTACT_RECIPIENT_EMAIL`: Your personal inbox email.
     - `CONTACT_FROM_EMAIL`: Verified sender address (or `Portfolio Contact <onboarding@resend.dev>` for testing).
5. Click **Deploy**.

## Step 3: Custom Domain (Optional)

1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Add your custom domain (e.g., `jahidhasan.dev`) and follow Vercel's DNS instructions.
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables to match your custom domain and redeploy.

## Step 4: Updating Your Live Website

Whenever you edit `src/data/projects.ts`, `src/data/certificates.ts`, or add new assets:

```bash
git add .
git commit -m "Add new project and certificate"
git push
```

Vercel will automatically rebuild and publish your changes in ~1 minute.
