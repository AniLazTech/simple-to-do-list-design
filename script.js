let todos = [];
let filter = "ALL";

const todoList = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("modal");
const noteInput = document.getElementById("noteInput");
const searchInput = document.getElementById("searchInput");

const addBtn = document.getElementById("addBtn");
const applyBtn = document.getElementById("applyBtn");
const cancelBtn = document.getElementById("cancelBtn");
const filterAllBtn = document.getElementById("filterAll");
const themeToggle = document.getElementById("themeToggle");


addBtn.onclick = () => {
  modal.classList.remove("hidden");
  noteInput.focus();
};

cancelBtn.onclick = closeModal;

function closeModal() {
  modal.classList.add("hidden");
  noteInput.value = "";
}

function addHandler() {
  const text = noteInput.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false
  });

  closeModal();
  renderTodos();
}

applyBtn.onclick = addHandler;


/* ------------------------
   RENDER TODOS
------------------------- */
function renderTodos() {
  todoList.innerHTML = "";

  let filtered = [...todos];

  // SEARCH
  const search = searchInput.value.toLowerCase();
  if (search) {
    filtered = filtered.filter(t =>
      t.text.toLowerCase().includes(search)
    );
  }

  // FILTER
  if (filter === "ACTIVE") {
    filtered = filtered.filter(t => !t.completed);
  } else if (filter === "COMPLETED") {
    filtered = filtered.filter(t => t.completed);
  }

  // EMPTY STATE
  emptyState.style.display = filtered.length ? "none" : "block";

  filtered.forEach(todo => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.onchange = () => toggleTodo(todo.id);

const span = document.createElement("span");
span.textContent = todo.text;


    const del = document.createElement("button");
    del.textContent = "✕";
    del.onclick = () => deleteTodo(todo.id);

const actions = document.createElement("div");
actions.className = "actions";

const edit = document.createElement("button");
edit.innerHTML = "✏️";
edit.onclick = () => editTodo(todo.id);

actions.append(edit, del);
li.append(checkbox, span, actions);

    todoList.appendChild(li);
  });
}


function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.completed = !todo.completed;
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  renderTodos();
}

/* ------------------------
   SEARCH
------------------------- */
searchInput.oninput = renderTodos;

/* ------------------------
   FILTER BUTTONS
------------------------- */
filterAllBtn.onclick = () => {
  filter = "ALL";
  setActiveFilter(filterAllBtn);
  renderTodos();
};

function setActiveFilter(btn) {
  document.querySelectorAll(".controls button")
    .forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

/* ------------------------
   THEME TOGGLE
------------------------- */
const themeIcon = document.getElementById("themeIcon");

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeIcon.src = "assets/light.svg";
  } else {
    themeIcon.src = "assets/dark.svg";
  }
};

function editTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;

  modal.classList.remove("hidden");
  noteInput.value = todo.text;

  applyBtn.onclick = () => {
    const newText = noteInput.value.trim();
    if (!newText) return;

    todo.text = newText;
    closeModal();
    applyBtn.onclick = addHandler; 
    renderTodos();
  };
}
