const sidebar = document.getElementById("sidebar");
const mainContent = document.querySelector(".main-content");
const toggleMobile = document.getElementById("toggleSidebarMobile");
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const userTable = document.getElementById("userTable");

toggleMobile.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  mainContent.classList.toggle("full");
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});

searchInput.addEventListener("keyup", () => {
  const filter = searchInput.value.toLowerCase();
  Array.from(userTable.rows).forEach(row => {
    const name = row.cells[0].textContent.toLowerCase();
    const email = row.cells[1].textContent.toLowerCase();
    row.style.display = name.includes(filter) || email.includes(filter) ? "" : "none";
  });
});

const ctx = document.getElementById("myChart").getContext("2d");
new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [{
      label: "Revenue",
      data: [12000, 19000, 3000, 5000, 20000],
      backgroundColor: "#3498db"
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  }
});
