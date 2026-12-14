// Load dashboard content from data.json and render it into the page

const projectsBody = document.getElementById("projectsBody");
const ordersList = document.getElementById("ordersList");

function renderProjects(projects) {
  projects.forEach((project) => {
    const avatars = project.members
      .map((member) => `<span class="member-avatar ${member.colorClass}" title="${member.name}">${member.initial}</span>`)
      .join("");

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><span class="d-flex align-items-center gap-2"><span class="company-icon" aria-hidden="true">${project.initials}</span><span class="fw-semibold small">${project.name}</span></span></td>
      <td>${avatars}</td>
      <td class="small fw-semibold">${project.budget}</td>
      <td><span class="small fw-semibold text-primary">${project.completion}%</span><div class="progress progress-thin mt-1" role="progressbar" aria-label="${project.name} completion" aria-valuenow="${project.completion}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-primary" style="width: ${project.completion}%"></div></div></td>
    `;
    projectsBody.appendChild(row);
  });
}

function renderOrders(orders) {
  orders.forEach((order) => {
    const item = document.createElement("li");
    item.className = "timeline-item";
    item.innerHTML = `
      <span class="timeline-icon ${order.colorClass}" aria-hidden="true"><i class="bi ${order.icon}"></i></span>
      <p class="fw-semibold small mb-0">${order.title}</p>
      <p class="text-secondary small mb-0">${order.date}</p>
    `;
    ordersList.appendChild(item);
  });
}

fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    renderProjects(data.projects);
    renderOrders(data.orders);
  })
  .catch((error) => {
    console.error("Could not load data.json:", error);
  });