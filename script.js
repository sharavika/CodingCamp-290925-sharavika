const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");
const filterBtn = document.getElementById("filterBtn");
const filterMenu = document.getElementById("filterMenu");

const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modalMessage");
const cancelBtn = document.getElementById("cancelBtn");
const confirmBtn = document.getElementById("confirmBtn");

let tasks = [];
let currentFilter = "all";
let modalAction = null;
let modalIndex = null;

// Tambah tugas
addBtn.addEventListener("click", () => {
  const title = taskInput.value.trim();
  const date = taskDate.value;
  if (title !== "") {
    tasks.push({ title, date, status: "todo" }); // default: Belum dikerjakan
    taskInput.value = "";
    taskDate.value = "";
    render();
  }
});

// Render
function render() {
  taskList.innerHTML = "";
  let filtered = tasks.filter(task => {
    if (currentFilter === "todo") return task.status === "todo";
    if (currentFilter === "progress") return task.status === "progress";
    if (currentFilter === "done") return task.status === "done";
    if (currentFilter === "today") {
      const today = new Date().toISOString().split("T")[0];
      return task.date === today;
    }
    if (currentFilter === "week") {
      if (!task.date) return false;
      const now = new Date();
      const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      const taskDateObj = new Date(task.date);
      return taskDateObj >= startOfWeek && taskDateObj <= endOfWeek;
    }
    return true;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
      <span class="title">${task.title}</span>
      ${task.date ? `<span class="date">${task.date}</span>` : ""}
      <span class="badge ${task.status}">
        ${task.status === "todo" ? "⏳ Belum" : task.status === "progress" ? "🚧 Proses" : "✅ Selesai"}
      </span>
      <div class="actions">
        <button class="action-btn">🔄 Ubah Status</button>
        <button class="action-btn">🗑 Hapus</button>
      </div>
    `;

    // Ubah status
    li.querySelectorAll(".action-btn")[0].addEventListener("click", () => {
      openModal("Ubah status tugas ini?", "status", index);
    });

    // Hapus
    li.querySelectorAll(".action-btn")[1].addEventListener("click", () => {
      openModal("Yakin mau hapus tugas ini?", "delete", index);
    });

    taskList.appendChild(li);
  });

  count.textContent = `${filtered.length} tugas`;
}

// Modal logic
function openModal(message, action, index) {
  modalMessage.textContent = message;
  modal.classList.remove("hidden");
  modalAction = action;
  modalIndex = index;
}

cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

confirmBtn.addEventListener("click", () => {
  if (modalAction === "delete") {
    tasks.splice(modalIndex, 1);
  }
  if (modalAction === "status") {
    const st = tasks[modalIndex].status;
    if (st === "todo") tasks[modalIndex].status = "progress";
    else if (st === "progress") tasks[modalIndex].status = "done";
    else tasks[modalIndex].status = "todo";
  }
  modal.classList.add("hidden");
  render();
});

// Filter dropdown
filterBtn.addEventListener("click", () => {
  filterMenu.classList.toggle("hidden");
});

filterMenu.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterBtn.textContent = "Filter: " + btn.textContent;
    filterMenu.classList.add("hidden");
    render();
  });
});

render();
