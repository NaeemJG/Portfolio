# Jamil Naeem — Portfolio

Clean, fast, zero-dependency portfolio site.

## Local Preview

Open `index.html` directly in your browser. No build step needed.

## Adding a New Project

Open `js/projects.js` and add an object to the `PROJECTS` array:

```js
{
  id: "my-project",
  label: "Personal Project",
  title: "My App",
  description: "One or two sentences about what it does.",
  tags: ["React", "Node.js", "Tailwind"],
  image: "images/projects/my-app.png",  // or null for placeholder
  liveUrl: "https://my-app.vercel.app", // or null
  codeUrl: "https://github.com/NaeemJG/my-app"
}
```

Add screenshots to `images/projects/` (recommended: 1280×720px PNG).

## Deploying to Vercel

1. Push this folder to a GitHub repo (e.g. `portfolio`)
2. Go to vercel.com → New Project → import your repo → Deploy
3. Done — live at `yourname.vercel.app`

## Connecting jagordyn.com

1. Vercel dashboard → your project → Settings → Domains → Add `jagordyn.com`
2. Copy the two DNS records Vercel gives you (A record + CNAME)
3. In GoDaddy → DNS Management → add those records
4. Propagates in 5–30 minutes. Cancel Hostinger hosting after that.

## File Structure

```
portfolio/
├── index.html              ← Main page (HTML structure)
├── resume.pdf              ← Drop your resume PDF here
├── css/
│   └── style.css           ← All styles — tweak :root variables to retheme
├── js/
│   ├── projects.js         ← ADD YOUR PROJECTS HERE
│   └── main.js             ← Typing animation, nav, scroll, form
└── images/
    ├── home-bg.jpg         ← Hero background image
    └── projects/           ← Project screenshots go here
```
