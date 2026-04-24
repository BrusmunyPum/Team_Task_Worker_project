const pageTitle = document.body.dataset.pageTitle || "Workspace";
const activePage = document.body.dataset.activePage || "";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", href: "dashboard.html" },
  { id: "projects", label: "Projects", icon: "workspaces", href: "projects.html" },
  { id: "tasks", label: "Tasks", icon: "task_alt", href: "task-board.html" },
  { id: "members", label: "Members", icon: "groups", href: "members.html" },
];

const chrome = document.querySelector("[data-layout='app']");

if (chrome) {
  chrome.insertAdjacentHTML(
    "afterbegin",
    `
      <aside class="sidebar app-sidebar" aria-label="Primary navigation">
        <a class="brand" href="../index.html" aria-label="TeamTask Pro home">
          <span class="brand-mark material-symbols-outlined" aria-hidden="true">hub</span>
          <span>
            <strong>TeamTask Pro</strong>
            <small>Project Management</small>
          </span>
        </a>
        <nav class="nav-list">
          ${navItems
            .map(
              (item) => `
                <a href="${item.href}" class="${activePage === item.id ? "active" : ""}">
                  <span class="material-symbols-outlined" aria-hidden="true">${item.icon}</span>${item.label}
                </a>
              `,
            )
            .join("")}
        </nav>
        <div class="sidebar-note">
          <span class="material-symbols-outlined" aria-hidden="true">home</span>
          <div>
            <p><a href="../index.html">Website Home</a></p>
            <p><a href="login.html">Logout</a> · <a href="../README.md">Help</a></p>
          </div>
        </div>
      </aside>
      <main class="content app-content">
        <header class="app-topbar">
          <div>
            <p class="eyebrow">Acme Workspace</p>
            <h1>${pageTitle}</h1>
          </div>
          <a class="secondary-action" href="../index.html">
            <span class="material-symbols-outlined" aria-hidden="true">home</span>
            Home
          </a>
        </header>
      </main>
    `,
  );

  const content = chrome.querySelector(".app-content");
  const pageContent = document.querySelector("#pageContent");
  if (content && pageContent) {
    content.append(...pageContent.childNodes);
    pageContent.remove();
  }
}

document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.querySelector(trigger.dataset.modalOpen);
    if (modal) modal.hidden = false;
  });
});

document.querySelectorAll("[data-modal-close]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = trigger.closest(".modal-backdrop");
    if (modal) modal.hidden = true;
  });
});

document.querySelectorAll(".modal-backdrop").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
  });
});

const boardSearch = document.querySelector("#boardSearch");
const boardCards = Array.from(document.querySelectorAll("[data-task-card]"));
const boardEmpty = document.querySelector("#boardEmptyState");

if (boardSearch) {
  boardSearch.addEventListener("input", () => {
    const query = boardSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    boardCards.forEach((card) => {
      const isVisible = !query || card.dataset.taskCard.includes(query);
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (boardEmpty) boardEmpty.hidden = visibleCount > 0;
  });
}
