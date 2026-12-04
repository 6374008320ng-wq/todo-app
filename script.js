/* ===== CSS Variables: light / dark ===== */
:root {
  color-scheme: light dark;
  --bg: #ffffff;
  --surface: #f1f5fb;
  --text: #16233b;
  --muted: #4a5a75;
  --brand: #2463c7;
  --brand-contrast: #ffffff;
  --border: #d5deee;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --surface: #1e293b;
    --text: #e6edf8;
    --muted: #a8b5cc;
    --brand: #6ea8ff;
    --brand-contrast: #0f172a;
    --border: #334155;
  }
}

body {
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
a { color: var(--brand); }

/* ===== Mobile-first base (Flexbox) ===== */
.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-block: 0.75rem;
}
.menu-toggle { display: block; }
.nav-links {
  display: none;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  list-style: none;
  margin: 0;
  padding: 0;
}
.nav-links.is-open { display: flex; }

.actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.button {
  display: inline-block;
  padding: 0.7rem 1.2rem;
  border-radius: 0.6rem;
  background: var(--brand);
  color: var(--brand-contrast);
  text-decoration: none;
  font-weight: 600;
}
.button-outline {
  background: transparent;
  color: var(--brand);
  border: 2px solid var(--brand);
}

/* ===== CSS Grid for page layout ===== */
main {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding-block: 2rem;
}
.hero, .section {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 1rem;
  padding: 1.5rem;
}
.site-footer {
  background: var(--surface);
  color: var(--muted);
  padding-block: 1.5rem;
  text-align: center;
}

/* ===== Tablet ===== */
@media (min-width: 768px) {
  .menu-toggle { display: none; }
  .nav-links {
    display: flex;
    flex-direction: row;
    width: auto;
    gap: 1.5rem;
  }
  .hero { grid-column: 1 / -1; padding: 2.5rem; }
}

/* ===== Desktop ===== */
@media (min-width: 1024px) {
  main { grid-template-columns: repeat(2, 1fr); gap: 2.5rem; }
}