/**
 * ============================================================
 *  PROJECTS.JS — Add and manage your portfolio projects here
 * ============================================================
 *
 *  HOW TO ADD A NEW PROJECT:
 *  1. Copy one of the objects below
 *  2. Fill in your details
 *  3. Save and push to GitHub — Vercel auto-deploys. Done.
 *
 *  FIELDS:
 *  - id:          unique string, no spaces (e.g. "greek-fiesta")
 *  - label:       short category label shown above the title
 *  - title:       project name
 *  - description: 1–2 sentence summary
 *  - tags:        array of tech strings
 *  - image:       path to screenshot — "images/projects/my-app.png"
 *                 Set to null to show the placeholder gradient.
 *  - liveUrl:     deployed URL — set to null to hide the button
 *  - codeUrl:     GitHub repo URL — set to null to hide the button
 * ============================================================
 */

const PROJECTS = [

  {
    id: "greek-fiesta",
    label: "Freelance Rebuild",
    title: "Greek Fiesta — Restaurant Website",
    description: "Full rebuild of a local restaurant's website. Modernized the design, improved mobile responsiveness, and overhauled the overall user experience.",
    tags: ["React", "CSS", "Responsive Design"],
    image: null,
    liveUrl: "https://greek-fiesta.vercel.app/",
    codeUrl: "https://github.com/NaeemJG"
  }

  /*
   * ── ADD NEW PROJECTS BELOW ───────────────────────────────
   *
   * {
   *   id: "my-new-project",
   *   label: "Personal Project",
   *   title: "My App",
   *   description: "What it does and what problem it solves.",
   *   tags: ["React", "Node.js", "MongoDB"],
   *   image: "images/projects/my-app.png",
   *   liveUrl: "https://my-app.vercel.app",
   *   codeUrl: "https://github.com/NaeemJG/my-app"
   * },
   *
   * ─────────────────────────────────────────────────────────
   */
];

/* ── Render — no need to edit below ── */

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  if (PROJECTS.length === 0) {
    grid.innerHTML = `
      <p style="color: var(--muted); font-size: 16px; grid-column: 1/-1;">
        Projects coming soon — check back shortly.
      </p>`;
    return;
  }

  grid.innerHTML = PROJECTS.map(p => `
    <article class="project-card fade-in">
      ${p.image
        ? `<img class="project-img" src="${p.image}" alt="${p.title}" loading="lazy">`
        : `<div class="project-img-placeholder">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
               <rect x="2" y="3" width="20" height="14" rx="2"/>
               <path d="M8 21h8M12 17v4"/>
             </svg>
           </div>`
      }
      <div class="project-body">
        <p class="project-eyebrow">${p.label}</p>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${p.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="project-links">
          ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="project-link project-link-live">Live Demo ↗</a>` : ''}
          ${p.codeUrl ? `<a href="${p.codeUrl}" target="_blank" rel="noopener" class="project-link project-link-code">View Code</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  // Observe project cards for staggered fade-in
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  grid.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', renderProjects);
