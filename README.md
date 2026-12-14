# Abhay Singh — Portfolio

A personal portfolio website showcasing my projects, skills, achievements, and contact information. Built with React + Vite + Tailwind CSS and deployed on GitHub Pages.

🔗 **Live:** [abhays0406-byte.github.io/portfolio](https://abhays0406-byte.github.io/portfolio/)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 8 |
| Styling | Tailwind CSS + custom CSS |
| Animations | Framer Motion |
| 3D / Background | Three.js + React Three Fiber |
| Contact Form | EmailJS |
| Icons | React Icons |
| Deployment | GitHub Pages |

---

## Project Structure

```
portfolio/
├── public/
│   ├── Abhay_Singh_Resume.pdf   ← your resume goes here
│   └── _headers                 ← security headers (Netlify / CF Pages)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ...
│   ├── hooks/
│   │   └── useGitHub.js         ← fetches live GitHub repos
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                         ← your secrets (never commit this)
├── .env.example                 ← template for .env
├── .gitignore
├── index.html
├── vite.config.js
└── package.json
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env and fill in your EmailJS credentials (see below)

# 3. Start the dev server
npm run dev

# 4. Build for production
npm run build
```

---

## Environment Variables

All secrets live in `.env` — **never commit this file**. Use `.env.example` as a reference.

```env
# Required — EmailJS (contact form)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Optional — GitHub token (raises API rate limit from 60 to 5000 req/hr)
VITE_GITHUB_TOKEN=your_github_token
```

---

## Setting Up EmailJS (Contact Form)

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Add an Email Service (e.g. Gmail) → copy the **Service ID**
3. Create an Email Template → copy the **Template ID**
4. Go to **Account → API Keys** → copy your **Public Key**
5. Paste all three values into your `.env` file

The template should use these variables:
- `{{from_name}}` — sender's name
- `{{from_email}}` — sender's email
- `{{subject}}` — message subject
- `{{message}}` — message body

---

## Adding Your Resume

Place your resume PDF inside the `public/` folder and name it exactly:

```
public/Abhay_Singh_Resume.pdf
```

The Resume button in the navbar and hero section will automatically serve and download it. To use a different filename, update the `href` and `download` attributes in `Navbar.jsx` and `Hero.jsx`.

---

## Adding Your Photo

1. Place your photo inside `public/` (e.g. `public/profile.jpg`)
2. Open `src/components/About.jsx` and uncomment this line:
   ```jsx
   <img src="/portfolio/profile.jpg" alt="Abhay Singh" className="w-full h-full object-cover" />
   ```
3. Remove the placeholder `<div>` below it

---

## GitHub API (Projects Section)

Projects are fetched live from the GitHub API using `src/hooks/useGitHub.js`. The page automatically stays up to date when you push new repos.

- Unauthenticated: 60 requests/hr per IP
- With `VITE_GITHUB_TOKEN` set: 5,000 requests/hr

To pin specific repos to the top of the grid, add their names to the `PINNED` array in `src/components/Projects.jsx`.

---

## Deploying to GitHub Pages

```bash
# Install gh-pages once
npm install --save-dev gh-pages

# Add these scripts to package.json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

The `vite.config.js` already has `base: '/portfolio/'` set for GitHub Pages.

> **If you switch to Netlify or Cloudflare Pages**, remove the `base` option and rename `public/_headers` to `_headers` at the project root so the security headers are served by the host.

---

## Security Notes

- EmailJS credentials are stored in `.env` and injected at build time via `import.meta.env` — they are **not** hardcoded in source files.
- `.env` is listed in `.gitignore` and will never be committed.
- The contact form enforces a client-side rate limit of 3 submissions per 10 minutes.
- Security headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy) are set via `<meta>` tags in `index.html` and via `public/_headers` for supported hosts.
- All dependencies are kept up to date — run `npm audit` to check.

---

## License

This project is open source. Feel free to use it as a template for your own portfolio — just replace the content with your own details.
