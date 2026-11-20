// ==========================================================================
// INM320 Dashboard — js/dashboard.js
// - Sales Overview line chart (Chart.js, teal + dark navy lines, Jan–Dec)
// - Active Users bar chart (Chart.js, white bars inside the dark panel)
// - Header search filters the Projects table live
// - New Project modal form adds a row to the Projects table + shows a toast
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // --- Sales Overview ------------------------------------------------------
  // Upper teal line peaks ~470 in June, dips in July, ends ~430 in Nov–Dec.
  // Lower dark-navy line stays below it. Y axis 0–500.
  const salesCanvas = document.getElementById("salesChart");
  if (salesCanvas && window.Chart) {
    const ctx = salesCanvas.getContext("2d");
    const tealFill = ctx.createLinearGradient(0, 0, 0, 260);
    tealFill.addColorStop(0, "rgba(79, 209, 197, 0.35)");
    tealFill.addColorStop(1, "rgba(79, 209, 197, 0)");

    new Chart(salesCanvas, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        datasets: [
          {
            label: "Sales",
            data: [500, 200, 210, 350, 360, 470, 380, 320, 360, 220, 410, 430],
            borderColor: "#4FD1C5",
            backgroundColor: tealFill,
            fill: true,
            tension: 0.45,
            borderWidth: 3,
            pointRadius: 0,
            pointHoverRadius: 5,
          },
          {
            label: "Target",
            data: [200, 230, 170, 280, 210, 260, 230, 140, 110, 170, 180, 130],
            borderColor: "#171E37",
            backgroundColor: "transparent",
            fill: false,
            tension: 0.45,
            borderWidth: 3,
            pointRadius: 0,
            pointHoverRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 500, ticks: { stepSize: 100 }, grid: { color: "#EDF2F7" } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  // --- Active Users (dark panel) -------------------------------------------
  // ~9 white rounded bars, tallest in the middle-right, with teal markers.
  const usersCanvas = document.getElementById("activeUsersChart");
  if (usersCanvas && window.Chart) {
    new Chart(usersCanvas, {
      type: "bar",
      data: {
        labels: ["", "", "", "", "", "", "", "", ""],
        datasets: [
          {
            label: "Active users",
            data: [300, 170, 120, 260, 470, 420, 430, 280, 170],
            backgroundColor: "#FFFFFF",
            borderRadius: 6,
            barPercentage: 0.55,
            categoryPercentage: 0.8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          y: { min: 0, max: 500, ticks: { stepSize: 100, color: "rgba(255,255,255,0.7)" }, grid: { color: "rgba(255,255,255,0.08)" }, border: { display: false } },
          x: { grid: { display: false }, ticks: { display: false } },
        },
      },
    });
  }

  // --- Header search: filter Projects table live ---------------------------
  const searchInput = document.getElementById("projectSearch");
  const tableBody = document.querySelector("#projectsTable tbody");
  const noResults = document.getElementById("noProjectsMsg");
  if (searchInput && tableBody) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      let visible = 0;
      tableBody.querySelectorAll("tr").forEach((row) => {
        const match = row.textContent.toLowerCase().includes(query);
        row.classList.toggle("d-none", !match);
        if (match) visible += 1;
      });
      if (noResults) noResults.classList.toggle("d-none", visible !== 0);
    });
  }

  // --- New Project form ------------------------------------------------------
  const form = document.getElementById("newProjectForm");
  const completionInput = document.getElementById("projectCompletion");
  const completionOutput = document.getElementById("completionOutput");
  if (completionInput && completionOutput) {
    completionInput.addEventListener("input", () => {
      completionOutput.textContent = `${completionInput.value}%`;
    });
  }

  if (form && tableBody) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      const name = document.getElementById("projectName").value.trim();
      const company = document.getElementById("projectCompany").value.trim();
      const budget = document.getElementById("projectBudget").value.trim() || "Not set";
      const completion = Number(completionInput.value);
      const initials = company
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

      const row = document.createElement("tr");
      row.innerHTML = `
        <td><span class="d-flex align-items-center gap-2"><span class="company-icon" aria-hidden="true">${initials}</span><span class="fw-semibold small">${name}</span></span></td>
        <td><span class="member-avatar bg-primary" title="You">O</span></td>
        <td class="small fw-semibold">${budget}</td>
        <td><span class="small fw-semibold text-primary">${completion}%</span><div class="progress progress-thin mt-1" role="progressbar" aria-label="${name} completion" aria-valuenow="${completion}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-primary" style="width: ${completion}%"></div></div></td>`;
      tableBody.appendChild(row);

      // Close the modal, reset the form, show the toast.
      const modalEl = document.getElementById("newProjectModal");
      const modal = window.bootstrap.Modal.getInstance(modalEl);
      if (modal) modal.hide();
      form.reset();
      form.classList.remove("was-validated");
      completionOutput.textContent = "60%";

      const toastEl = document.getElementById("projectToast");
      if (toastEl && window.bootstrap) {
        window.bootstrap.Toast.getOrCreateInstance(toastEl).show();
      }
    });
  }
});
