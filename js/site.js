/* Fetches content/site.json + content/projects.json and renders the page.
   Editing those two JSON files (and the images they point to) via /admin
   is all it takes to update the live site -- no rebuild step. */

async function loadContent() {
  const [site, projectsData] = await Promise.all([
    fetch("content/site.json").then((r) => r.json()),
    fetch("content/projects.json").then((r) => r.json()),
  ]);
  return { site, projects: projectsData.projects || [] };
}

function el(tag, className, html) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

function renderHeader(site, root) {
  document.querySelectorAll(".site-header").forEach((header) => {
    header.querySelector(".logo").textContent = site.name;
    const ig = header.querySelector('[data-role="instagram"]');
    const em = header.querySelector('[data-role="email"]');
    if (ig) ig.href = site.instagram;
    if (em) em.href = `mailto:${site.email}`;
  });
}

function tileHTML(p, root) {
  const thumb = p.images && p.images[0];
  const inner = thumb
    ? `<img src="${root}${thumb}" alt="${p.title}" loading="lazy">`
    : `<div class="placeholder"><span>Coming soon</span></div>`;
  return `
    <a class="tile" href="${root}project.html?slug=${encodeURIComponent(p.slug)}">
      ${inner}
      <div class="tile-caption"><span class="tile-title">${p.title}</span><span class="tile-year">${p.year}</span></div>
    </a>`;
}

async function renderHome() {
  const { site, projects } = await loadContent();
  renderHeader(site, "");
  document.title = site.name;

  if (site.cover_image) {
    const cover = document.getElementById("cover");
    cover.style.backgroundImage = `url('${site.cover_image}')`;
    cover.classList.add("has-image");
  }

  document.getElementById("headline").textContent = site.tagline;
  document.getElementById("about-text").textContent = site.about;

  const grid = document.getElementById("grid");
  grid.innerHTML = projects.map((p) => tileHTML(p, "")).join("");
}

async function renderProject() {
  const params = new URLSearchParams(location.search);
  const slug = params.get("slug");
  const { site, projects } = await loadContent();
  renderHeader(site, "");

  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    document.getElementById("project-title").textContent = "Not found";
    document.getElementById("project-gallery").innerHTML =
      '<div class="coming-soon"><p>This gallery does not exist (yet).</p></div>';
    return;
  }

  document.title = `${site.name} - ${project.title}`;
  document.getElementById("project-title").textContent = project.title;

  const gallery = document.getElementById("project-gallery");
  const parts = [];
  (project.videos || []).forEach((v) => {
    parts.push(`<video controls preload="metadata" src="${v}"></video>`);
  });
  (project.images || []).forEach((img) => {
    parts.push(`<img src="${img}" alt="${project.title}" loading="lazy">`);
  });
  gallery.innerHTML = parts.length
    ? parts.join("\n")
    : '<div class="coming-soon"><p>Gallery coming soon.</p></div>';

  const others = projects.filter((p) => p.slug !== slug);
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }
  const suggestions = others.slice(0, 10);
  document.getElementById("also-like-grid").innerHTML = suggestions
    .map((p) => tileHTML(p, ""))
    .join("");
}

async function renderContact() {
  const { site } = await loadContent();
  renderHeader(site, "");
  const form = document.getElementById("contact-form");
  if (form) form.action = `https://formsubmit.co/${site.email}`;
}
