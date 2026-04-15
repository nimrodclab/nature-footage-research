// ===== STATE =====
const state = {
  search: "",
  activeCategory: "all",
};

// ===== DOM =====
const $ = (sel) => document.querySelector(sel);
const grid = $("#toolsGrid");
const searchInput = $("#searchInput");
const resetBtn = $("#resetBtn");
const resultCount = $("#resultCount");
const emptyState = $("#emptyState");
const pillsContainer = $("#categoryPills");
const toolCountEl = $("#toolCount");
const statsEl = $("#stats");

// ===== INIT =====
function init() {
  toolCountEl.textContent = TOOLS_DATA.length;
  renderStats();
  renderPills();
  render();

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.toLowerCase().trim();
    render();
  });

  resetBtn.addEventListener("click", () => {
    state.search = "";
    state.activeCategory = "all";
    searchInput.value = "";
    renderPills();
    render();
  });
}

// ===== RENDER STATS =====
function renderStats() {
  const freeCount = TOOLS_DATA.filter(
    (t) => t.category === "free" || t.category === "publicdomain" || t.category === "space" && t.pricing === "חינם"
  ).length;
  const paidCount = TOOLS_DATA.length - freeCount;
  const aiCount = TOOLS_DATA.filter((t) => t.category === "ai").length;
  const recommendedCount = TOOLS_DATA.filter((t) => t.recommended).length;

  statsEl.innerHTML = `
    <div class="stat">📦 סה"כ כלים: <span class="stat-value">${TOOLS_DATA.length}</span></div>
    <div class="stat">🆓 חינמיים: <span class="stat-value">${freeCount}</span></div>
    <div class="stat">💰 בתשלום: <span class="stat-value">${paidCount}</span></div>
    <div class="stat">🤖 AI: <span class="stat-value">${aiCount}</span></div>
    <div class="stat">⭐ מומלצים: <span class="stat-value">${recommendedCount}</span></div>
  `;
}

// ===== RENDER PILLS =====
function renderPills() {
  const counts = {};
  TOOLS_DATA.forEach((t) => {
    counts[t.category] = (counts[t.category] || 0) + 1;
  });

  const allPill = `
    <button class="pill ${state.activeCategory === "all" ? "active" : ""}" data-cat="all">
      הכל <span class="count">${TOOLS_DATA.length}</span>
    </button>
  `;

  const catPills = Object.entries(CATEGORIES)
    .map(([key, cat]) => {
      const count = counts[key] || 0;
      if (count === 0) return "";
      return `
        <button class="pill ${state.activeCategory === key ? "active" : ""}" data-cat="${key}">
          <span>${cat.icon}</span>
          ${cat.label}
          <span class="count">${count}</span>
        </button>
      `;
    })
    .join("");

  pillsContainer.innerHTML = allPill + catPills;

  pillsContainer.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.activeCategory = pill.dataset.cat;
      renderPills();
      render();
    });
  });
}

// ===== FILTER =====
function filterTools() {
  return TOOLS_DATA.filter((tool) => {
    if (state.activeCategory !== "all" && tool.category !== state.activeCategory) {
      return false;
    }
    if (state.search) {
      const haystack = [
        tool.name,
        tool.pricing,
        tool.license,
        tool.notes,
        tool.resolution,
        CATEGORIES[tool.category]?.label || "",
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(state.search)) return false;
    }
    return true;
  });
}

// ===== RENDER CARDS =====
function render() {
  const filtered = filterTools();

  resultCount.textContent = `${filtered.length} תוצאות`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  // Sort: recommended first, then by category
  const sorted = [...filtered].sort((a, b) => {
    if (a.recommended && !b.recommended) return -1;
    if (!a.recommended && b.recommended) return 1;
    return 0;
  });

  grid.innerHTML = sorted
    .map((tool) => {
      const cat = CATEGORIES[tool.category];
      const notesIsWarning = tool.notes && (tool.notes.includes("⚠️") || tool.notes.includes("❌"));
      return `
        <article class="tool-card ${tool.recommended ? "recommended" : ""}">
          <div class="tool-header">
            <h3 class="tool-name">
              <a href="${tool.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(tool.name)}</a>
            </h3>
            <span class="tool-category">${cat.icon} ${cat.label}</span>
          </div>

          <div class="tool-field">
            <span class="field-label">💰 תמחור</span>
            <span class="field-value">${escapeHtml(tool.pricing)}</span>
          </div>

          <div class="tool-field">
            <span class="field-label">📺 רזולוציה</span>
            <span class="field-value muted">${escapeHtml(tool.resolution)}</span>
          </div>

          <div class="tool-field">
            <span class="field-label">📜 רישיון</span>
            <span class="field-value muted">${escapeHtml(tool.license)}</span>
          </div>

          ${
            tool.notes
              ? `<div class="tool-notes ${notesIsWarning ? "warning" : ""}">${escapeHtml(tool.notes)}</div>`
              : ""
          }

          <a class="tool-link" href="${tool.url}" target="_blank" rel="noopener noreferrer">${formatUrl(tool.url)}</a>
        </article>
      `;
    })
    .join("");
}

// ===== HELPERS =====
function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatUrl(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

// ===== START =====
document.addEventListener("DOMContentLoaded", init);
