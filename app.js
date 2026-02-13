const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const list = document.getElementById("list");

const updateLocalStorage = () => localStorage.setItem("tasks", JSON.stringify(tasks));

function createList() {
    list.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.id = "task-" + index;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");
        checkbox.dataset.id = index;

        const span = document.createElement("span");
        span.textContent = task;
        span.classList.add("task-text");

        const bt = document.createElement("button");
        bt.textContent = "X";
        bt.dataset.id = index;
        bt.classList.add("delete-btn");

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(bt);
        list.appendChild(li);
    });
}
createList();

// Event Delegation - one listener for all delete buttons
list.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        const index = e.target.dataset.id;
        tasks.splice(index, 1);
        updateLocalStorage();
        createList(); // Refresh list to fix index issue
    }
});

function addTask() {
    const task = document.getElementById("task").value;
    if (task) {
        tasks.push(task);
    }
    updateLocalStorage();
    document.getElementById("task").value = "";
    createList();
}

document.getElementById("addtask").addEventListener("click", addTask);

document.getElementById("task").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

document.getElementById("clear").addEventListener("click", function () {
    tasks.length = 0;
    updateLocalStorage();
    list.innerHTML = "";
});
