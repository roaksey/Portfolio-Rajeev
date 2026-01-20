/* ===== Helpers ===== */
function $(sel, parent = document) {
  return parent.querySelector(sel);
}
function $all(sel, parent = document) {
  return Array.from(parent.querySelectorAll(sel));
}

/* ===== Theme (persist in localStorage) ===== */
const themeToggle = $("#themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

(function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) {
    applyTheme(saved);
    return;
  }
  const prefersLight =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(prefersLight ? "light" : "dark");
})();

themeToggle?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ===== Mobile nav ===== */
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");

navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

$all(".nav__link", navLinks).forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

/* ===== Scroll progress bar ===== */
const bar = $("#scrollbarBar");
function updateScrollBar() {
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const height = h.scrollHeight - h.clientHeight;
  const pct = height > 0 ? (scrolled / height) * 100 : 0;
  if (bar) bar.style.width = `${pct}%`;
}
window.addEventListener("scroll", updateScrollBar, { passive: true });
updateScrollBar();

/* ===== Data: Skills + Experience (edit anytime) ===== */
const skillsData = [
  {
    group: "Languages",
    items: ["C#", "SQL", "JavaScript", "jQuery", "TypeScript", "HTML", "Angular 11+", "Azure"],
  },
  {
    group: "Frameworks/Tools",
    items: ["ASP.NET MVC", "ASP.NET Core", "Entity Framework", "GIT", "GitHub", "GitLab", "JIRA"],
  },
  {
    group: "Databases/Software",
    items: ["SQL Server", "MS Access", "SharePoint", "MS Excel", "MS Office"],
  },
  {
    group: "Operating Systems",
    items: ["Windows", "Ubuntu", "Mac"],
  },
  {
    group: "Browsers",
    items: ["Edge", "Safari", "Google Chrome", "Firefox"],
  },
];

const experienceData = [
  {
    company: "Coding Mountain, Lalitpur, Nepal",
    role: "Senior Software Engineer (.NET)",
    dates: "2023 – 2025",
    bullets: [
      "Developed/enhanced frontend & backend features for online sports betting & casino platform.",
      "Implemented responsive UI improvements for desktop and mobile browsers.",
      "Fixed critical admin/user UI defects; improved reliability of premium features.",
      "Performed functional, integration, and regression testing.",
      "Optimized API calls, server responses, and error handling.",
    ],
  },
  {
    company: "Teksewa, Kathmandu, Nepal",
    role: "Senior Software Engineer (.NET)",
    dates: "2021 – 2023",
    bullets: [
      "Designed and implemented software solutions using Microsoft .NET.",
      "Led developers and provided technical guidance.",
      "Built construction reports using Telerik Reporting; improved report performance.",
      "Refactored code and resolved defects to improve maintainability.",
    ],
  },
  {
    company: "Darshantech, Kathmandu, Nepal",
    role: "Mid Software Engineer (.NET)",
    dates: "2020 – 2021",
    bullets: [
      "Developed and enhanced portal features using .NET Core.",
      "Built data access layers with Dapper and Entity Framework.",
      "Resolved complex bugs in data display/submission workflows.",
    ],
  },
  {
    company: "Asteriod Venture Pvt. Ltd, Kathmandu, Nepal",
    role: "Junior Software Engineer (.NET)",
    dates: "2019 – 2020",
    bullets: [
      "Contributed to a loan origination system (workflow and backend modules).",
      "Built backend modules using C# and ADO.NET for secure data operations.",
      "Assisted with debugging and functional testing.",
    ],
  },
];

/* ===== Render skills ===== */
const skillsGrid = $("#skillsGrid");
if (skillsGrid) {
  skillsGrid.innerHTML = skillsData
    .map((s) => {
      const pills = s.items.map((x) => `<span class="pillItem">${escapeHtml(x)}</span>`).join("");
      return `
      <div class="card skillCard">
        <div class="skillCard__top">
          <h3 style="margin:0">${escapeHtml(s.group)}</h3>
          <span class="badge">${s.items.length} items</span>
        </div>
        <div class="pills">${pills}</div>
      </div>
    `;
    })
    .join("");
}

/* ===== Render timeline ===== */
const timeline = $("#timeline");
if (timeline) {
  timeline.innerHTML = experienceData
    .map((e) => {
      const bullets = e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      return `
      <article class="card timelineItem">
        <p class="timelineItem__role">
          <strong>${escapeHtml(e.role)}</strong>
          <span>• ${escapeHtml(e.company)} • ${escapeHtml(e.dates)}</span>
        </p>
        <ul>${bullets}</ul>
      </article>
    `;
    })
    .join("");
}

/* ===== Active section highlighting ===== */
const sectionIds = ["about", "skills", "experience", "projects", "contact"];
const navMap = new Map($all(".nav__link").map((a) => [a.getAttribute("href")?.replace("#", ""), a]));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navMap.forEach((el, key) => {
        el.classList.toggle("is-active", key === id);
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
);

sectionIds.forEach((id) => {
  const el = document.getElementById(id);
  if (el) io.observe(el);
});

/* ===== Contact form -> mailto ===== */
const form = $("#contactForm");
const hint = $("#formHint");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("#name")?.value?.trim() || "";
  const email = $("#email")?.value?.trim() || "";
  const message = $("#message")?.value?.trim() || "";

  if (!name || !email || !message) {
    if (hint) hint.textContent = "Please fill in all fields.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}\n`);
  const to = "roaksey@gmail.com";
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

  if (hint) hint.textContent = "Opening your email app…";
});

/* ===== Footer year ===== */
const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());

/* ===== Safe HTML helper ===== */
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
