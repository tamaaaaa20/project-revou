
const todoInput = document.querySelector(".input-group input[type='text']");
const dateInput = document.querySelector(".input-group input[type='date']");
const addBtn = document.querySelector(".add");
const deleteAllBtn = document.querySelector(".delete");
const filterBtn = document.querySelector(".filter");
const tbody = document.querySelector("tbody");


let filterMode = "all";


let todos = JSON.parse(localStorage.getItem("todos")) || [];


function saveToLocalStorage() {
    localStorage.setItem("todos", JSON.stringify(todos));
}


function renderTodos() {
    tbody.innerHTML = "";

    let filteredTodos = todos;

    if (filterMode === "completed") {
        filteredTodos = todos.filter(t => t.completed);
    } else if (filterMode === "pending") {
        filteredTodos = todos.filter(t => !t.completed);
    }

    if (filteredTodos.length === 0) {
        tbody.innerHTML = `
        <tr><td class="empty" colspan="4">No task found</td></tr>`;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const realIndex = todos.indexOf(todo);

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${todo.text}</td>
            <td>${todo.date || "-"}</td>
            <td>${todo.completed ? "Completed" : "Pending"}</td>
            <td>
                <button class="toggle-status" data-index="${realIndex}">
                    ${todo.completed ? "Undo" : "Done"}
                </button>
                <button class="delete-btn" data-index="${realIndex}">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}


addBtn.addEventListener("click", () => {
    const text = todoInput.value.trim();
    const date = dateInput.value;

    if (text === "") return alert("Tama, isi dulu tugasnya!");

    todos.push({
        text,
        date,
        completed: false
    });

    todoInput.value = "";
    dateInput.value = "";

    saveToLocalStorage();
    renderTodos();
});


tbody.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    if (index === undefined) return;

    
    if (e.target.classList.contains("toggle-status")) {
        todos[index].completed = !todos[index].completed;
    }

   
    if (e.target.classList.contains("delete-btn")) {
        todos.splice(index, 1);
    }

    saveToLocalStorage();
    renderTodos();
});


deleteAllBtn.addEventListener("click", () => {
    if (todos.length === 0) return;

    if (confirm("Hapus semua tugas?")) {
        todos = [];
        saveToLocalStorage();
        renderTodos();
    }
});


filterBtn.addEventListener("click", () => {
    if (filterMode === "all") filterMode = "completed";
    else if (filterMode === "completed") filterMode = "pending";
    else filterMode = "all";

    filterBtn.innerText =
        filterMode === "all"
            ? "FILTER: ALL"
            : filterMode === "completed"
            ? "FILTER: DONE"
            : "FILTER: PENDING";

    renderTodos();
});


renderTodos();
