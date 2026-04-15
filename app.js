/* ============================================================
   TASK DATA — Stage 0 hard-coded values
   ============================================================ */
const task = {
  id: "task-001",
  title: "Finalize Design System Tokens",
  description:
    "Review the full spacing scale, audit color contrast ratios, and update all component-level CSS variables before the next sprint review.",
  priority: "High",
  status: "In Progress",
  dueDate: new Date("2026-05-01T18:00:00Z"),
  tags: [
    { id: "work",   label: "Work"   },
    { id: "urgent", label: "Urgent" },
    { id: "design", label: "Design" },
  ],
  completed: false,
};

/* ============================================================
   ELEMENT REFERENCES
   ============================================================ */
const card      = document.querySelector('[data-testid="test-todo-card"]');
const checkbox  = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const titleEl   = document.querySelector('[data-testid="test-todo-title"]');
const statusEl  = document.querySelector('[data-testid="test-todo-status"]');
const timeEl    = document.getElementById("time-remaining");
const editBtn   = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');

/* ============================================================
   UTILITY — slugify status for CSS class
   ============================================================ */
function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, "-");
}

/* ============================================================
   TIME REMAINING LOGIC
   ============================================================ */

/**
 * Returns a human-readable time-remaining string.
 * @param {Date|string} dueDate
 * @returns {string}
 */
function getTimeRemaining(dueDate) {
  const now    = Date.now();
  const due    = new Date(dueDate).getTime();
  const diffMs = due - now;

  if (diffMs <= 0) {
    const absMs    = Math.abs(diffMs);
    const overMins  = Math.round(absMs / 60_000);
    const overHours = Math.round(absMs / 3_600_000);
    const overDays  = Math.round(absMs / 86_400_000);

    if (overMins  < 2)  return "Due now!";
    if (overHours < 1)  return `Overdue by ${overMins} minute${overMins  > 1 ? "s" : ""}`;
    if (overDays  < 1)  return `Overdue by ${overHours} hour${overHours  > 1 ? "s" : ""}`;
    return `Overdue by ${overDays} day${overDays > 1 ? "s" : ""}`;
  }

  const diffMins  = Math.round(diffMs / 60_000);
  const diffHours = Math.round(diffMs / 3_600_000);
  const diffDays  = Math.round(diffMs / 86_400_000);

  if (diffMins  < 2)  return "Due now!";
  if (diffHours < 1)  return `Due in ${diffMins} minute${diffMins  > 1 ? "s" : ""}`;
  if (diffHours < 24) return `Due in ${diffHours} hour${diffHours  > 1 ? "s" : ""}`;
  if (diffDays  === 1) return "Due tomorrow";
  return `Due in ${diffDays} days`;
}

/**
 * Refreshes the time-remaining element's text and color state.
 */
function updateTimeRemaining() {
  const text = getTimeRemaining(task.dueDate);
  timeEl.textContent = text;

  // Reset classes
  timeEl.classList.remove("time-remaining--overdue", "time-remaining--due-now");

  if (text === "Due now!") {
    timeEl.classList.add("time-remaining--due-now");
  } else if (text.startsWith("Overdue")) {
    timeEl.classList.add("time-remaining--overdue");
  }
}

// Run immediately, then refresh every 60 seconds
updateTimeRemaining();
const timeInterval = setInterval(updateTimeRemaining, 60_000);

/* ============================================================
   CHECKBOX TOGGLE — complete / un-complete
   ============================================================ */
checkbox.addEventListener("change", () => {
  const done = checkbox.checked;

  // Update in-memory state
  task.completed = done;

  // Title: strike-through + muted color when done
  if (done) {
    titleEl.classList.add("todo-title--done");
  } else {
    titleEl.classList.remove("todo-title--done");
  }

  // Status badge: swap text and CSS modifier class
  const newStatus = done ? "Done" : task.status;
  const newSlug   = done ? "done" : slugify(task.status);

  statusEl.textContent = newStatus;
  statusEl.className   = `badge badge--status badge--${newSlug}`;
  statusEl.setAttribute("aria-label", `Status: ${newStatus}`);

  // Card root: add/remove completed modifier for general styling hooks
  card.classList.toggle("todo-card--completed", done);
});

/* ============================================================
   EDIT BUTTON — Stage 0 stub
   ============================================================ */
editBtn.addEventListener("click", () => {
  console.log("[todo] edit clicked for task:", task.id);
  // Stage 1+: open an edit modal or inline form
});

/* ============================================================
   DELETE BUTTON — Stage 0 stub
   ============================================================ */
deleteBtn.addEventListener("click", () => {
  const confirmed = window.confirm(`Delete task "${task.title}"?`);
  if (confirmed) {
    console.log("[todo] delete confirmed for task:", task.id);
    // Stage 1+: remove card from DOM / call API
  }
});
