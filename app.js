// Renders the "All work" page from data/work-items.json.
// This is the starting point of the assignment: change anything you like.

const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};


const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDue(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙 Dark mode";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️ Light mode";
  }
});

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function renderRow(item, today) {
  const done = item.status === "done";
  const overdue = !done && item.due < today;
  //   return `
  //     <tr class="${done ? "is-done" : ""}">
  //       <td class="id">${escapeHtml(item.id)}</td>
  //       <td class="title">${escapeHtml(item.title)}</td>
  //       <td class="client">${escapeHtml(item.client)}</td>
  //       <td class="brand-cell">${escapeHtml(item.brand)}</td>
  //       <td class="type">${escapeHtml(item.type)}</td>
  //       <td><span class="status ${item.status === "todo" ? "todo" : done ? "done" : ""}">${STATUS_LABELS[item.status]}</span></td>
  //       <td><span class="priority ${item.priority}">${escapeHtml(item.priority)}</span></td>
  //       <td class="owners">${item.owners.map(escapeHtml).join(" · ")}</td>
  //       <td class="due ${overdue ? "is-overdue" : ""}">${formatDue(item.due)}</td>
  //     </tr>`;

  // }
  return `
    <tr class="${done ? "is-done" : ""}">
      <td class="id">${escapeHtml(item.id)}</td>
      <td class="title">${escapeHtml(item.title)}</td>
      <td class="client">${escapeHtml(item.client)}</td>
      <td class="brand-cell">${escapeHtml(item.brand)}</td>
      <td class="type">${escapeHtml(item.type)}</td>
      <td><span class="status ${item.status}">${STATUS_LABELS[item.status]}</span></td>
      <td><span class="priority ${item.priority}">${escapeHtml(item.priority)}</span></td>
      <td class="owners">${item.owners.map(escapeHtml).join(" · ")}</td>
      <td class="due ${overdue ? "is-overdue" : ""}">${formatDue(item.due)}</td>
    </tr>`;

}

async function main() {
  const res = await fetch("data/work-items.json");
  // const { today, items } = await res.json();
  const { today, items: originalItems } = await res.json();
  let items = originalItems;
  function updateSummary() {
    const overdueTasks = items.filter((item) => {
      return item.due < today && item.status !== "done";
    });

    const blockedTasks = items.filter((item) => {
      return item.status === "blocked";
    });

    document.getElementById("overdue-count").textContent =
      overdueTasks.length;

    document.getElementById("blocked-count").textContent =
      blockedTasks.length;
  }
  // document.getElementById("overdue-count").textContent =
  //   overdueTasks.length;

  // document.getElementById("blocked-count").textContent =
  //   blockedTasks.length;
  const priorityFilter = document.getElementById("priority-filter");
  const dueFilter = document.getElementById("due-filter");
  const statusFilter = document.getElementById("status-filter");
  const ownerFilter = document.getElementById("owner-filter");
  const dataState = document.getElementById("data-state");

  function updateOwners() {
    const owners = [...new Set(items.flatMap((item) => item.owners))];

    ownerFilter.innerHTML = '<option value="all">All owners</option>';

    ownerFilter.innerHTML += owners
      .map((owner) => `<option value="${escapeHtml(owner)}">${escapeHtml(owner)}</option>`)
      .join("");
  }
  function changeDataState() {
    const selectedState = dataState.value;

    if (selectedState === "normal") {
      items = originalItems;
    } else if (selectedState === "empty") {
      items = [];
    } else if (selectedState === "overloaded") {
      items = Array.from({ length: 5 }, (_, index) =>
        originalItems.map((item) => ({
          ...item,
          id: `${item.id}-copy-${index + 1}`,
        }))
      ).flat();
    }

    // Reset filters when the data changes
    priorityFilter.value = "all";
    dueFilter.value = "all";
    statusFilter.value = "all";
    ownerFilter.value = "all";

    updateOwners();
    updateSummary();

    const clients = [...new Set(items.map((item) => item.client))];

    document.getElementById("subtitle").textContent =
      `${items.length} items across ${clients.length} clients`;

    document.getElementById("client-links").innerHTML = clients
      .map((client) => `<a class="nav-link" href="#">${escapeHtml(client)}</a>`)
      .join("");

    applyFilters();
  }

  function applyFilters() {
    const selectedPriority = priorityFilter.value;
    const selectedDue = dueFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedOwner = ownerFilter.value;


    const filteredItems = items.filter((item) => {
      const priorityMatches =
        selectedPriority === "all" || item.priority === selectedPriority;

      const dueMatches =
        selectedDue === "all" ||
        (selectedDue === "overdue" && item.due < today && item.status !== "done") ||
        (selectedDue === "today" && item.due === today) ||
        (selectedDue === "week" && item.due > today && item.due <= getWeekEnd(today)) ||
        (selectedDue === "upcoming" && item.due > getWeekEnd(today));
      const statusMatches =
        selectedStatus === "all" || item.status === selectedStatus;

      const ownerMatches =
        selectedOwner === "all" || item.owners.includes(selectedOwner);
      return priorityMatches && dueMatches && statusMatches && ownerMatches;
    });

    const rows = document.getElementById("rows");

    if (filteredItems.length === 0) {
      rows.innerHTML = `
    <tr>
      <td colspan="9" class="empty-state">
        ${items.length === 0
          ? "No work items available."
          : "No tasks match your filters."}
      </td>
    </tr>`;
    } else {
      rows.innerHTML = filteredItems
        .map((item) => renderRow(item, today))
        .join("");
    }
  }

  priorityFilter.addEventListener("change", applyFilters);
  dueFilter.addEventListener("change", applyFilters);
  statusFilter.addEventListener("change", applyFilters);
  ownerFilter.addEventListener("change", applyFilters);
  dataState.addEventListener("change", changeDataState);

  function getWeekEnd(today) {
    const date = new Date(today + "T00:00:00");
    const day = date.getDay();
    const daysUntilSunday = 7 - day;

    date.setDate(date.getDate() + daysUntilSunday);

    return date.toISOString().split("T")[0];
  }

  const clients = [...new Set(items.map((i) => i.client))];
  document.getElementById("subtitle").textContent = `${items.length} items across ${clients.length} clients`;
  document.getElementById("client-links").innerHTML = clients
    .map((c) => `<a class="nav-link" href="#">${escapeHtml(c)}</a>`)
    .join("");
  // document.getElementById("rows").innerHTML = items.map((item) => renderRow(item, today)).join("");
  changeDataState();
  console.log(items[0]);
  console.log(items[0].status);
}

main();
