# Vraj Shah — Developer Portfolio

A responsive, animated React portfolio built with Vite, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy free on Render

1. Create a GitHub repository and upload this project.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Set **Build Command** to `npm install && npm run build`.
4. Set **Publish Directory** to `dist`.
5. Click **Create Static Site**. Render will provide a public `onrender.com` URL.

This is a frontend-only portfolio. The contact links open the visitor's email app; no backend or form service is required.

## Personal details to verify before publishing

- LinkedIn currently links to the LinkedIn homepage because a profile URL was not present in the supplied resume. Replace it with your profile URL in `src/main.jsx`.
- The CrossAgile role is shown as September 2026 — Present, based on the resume's September 2026 entry. Confirm the exact start date/status before publishing.
- Add public project/demo URLs if you want the project cards to link to live work.
