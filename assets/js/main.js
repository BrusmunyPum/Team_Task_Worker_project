const navLinks = Array.from(document.querySelectorAll(".nav-list a[href^='#']"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const screenSearchInput = document.querySelector("#screenSearch");
const screenCards = Array.from(document.querySelectorAll(".module-card"));
const screenEmptyState = document.querySelector("#emptyState");

const taskSearchInput = document.querySelector("#taskSearch");
const taskSortSelect = document.querySelector("#taskSort");
const statusButtons = Array.from(document.querySelectorAll(".segmented-control button[data-status]"));
const taskRows = Array.from(document.querySelectorAll(".task-table tbody tr"));
const taskBody = document.querySelector(".task-table tbody");
const taskEmptyState = document.querySelector("#taskEmptyState");
const taskModal = document.querySelector("#taskModal");
const openTaskModal = document.querySelector("#openTaskModal");
const closeTaskModal = document.querySelector("#closeTaskModal");
const cancelTaskModal = document.querySelector("#cancelTaskModal");

let activeTaskStatus = "all";

function updateActiveNav() {
  const scrollPosition = window.scrollY + 160;
  let currentSectionId = sections[0]?.id;

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
  });
}

function filterScreens() {
  if (!screenSearchInput) return;

  const query = screenSearchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  screenCards.forEach((card) => {
    const text = card.dataset.title.toLowerCase();
    const isVisible = !query || text.includes(query);
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (screenEmptyState) {
    screenEmptyState.hidden = visibleCount > 0;
  }
}

function filterTasks() {
  if (!taskSearchInput) return;

  const query = taskSearchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  taskRows.forEach((row) => {
    const matchesStatus = activeTaskStatus === "all" || row.dataset.status === activeTaskStatus;
    const matchesSearch = !query || row.dataset.search.includes(query);
    const isVisible = matchesStatus && matchesSearch;

    row.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (taskEmptyState) {
    taskEmptyState.hidden = visibleCount > 0;
  }
}

function sortTasks() {
  if (!taskSortSelect || !taskBody) return;

  const sortValue = taskSortSelect.value;
  const sortedRows = [...taskRows].sort((firstRow, secondRow) => {
    if (sortValue === "due") {
      return firstRow.dataset.due.localeCompare(secondRow.dataset.due);
    }

    if (sortValue === "priority") {
      return Number(secondRow.dataset.priority) - Number(firstRow.dataset.priority);
    }

    return taskRows.indexOf(firstRow) - taskRows.indexOf(secondRow);
  });

  sortedRows.forEach((row) => taskBody.appendChild(row));
}

statusButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeTaskStatus = button.dataset.status;
    statusButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterTasks();
  });
});

if (screenSearchInput) {
  screenSearchInput.addEventListener("input", filterScreens);
}

if (taskSearchInput) {
  taskSearchInput.addEventListener("input", filterTasks);
}

if (taskSortSelect) {
  taskSortSelect.addEventListener("change", sortTasks);
}

if (openTaskModal && taskModal) {
  openTaskModal.addEventListener("click", () => {
    taskModal.hidden = false;
  });
}

[closeTaskModal, cancelTaskModal].forEach((button) => {
  if (button && taskModal) {
    button.addEventListener("click", () => {
      taskModal.hidden = true;
    });
  }
});

if (taskModal) {
  taskModal.addEventListener("click", (event) => {
    if (event.target === taskModal) {
      taskModal.hidden = true;
    }
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();
