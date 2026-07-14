const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = -1;

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = "task";

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-info">
                <h3>${task.name}</h3>
                <p>📅 ${task.date} &nbsp;&nbsp; 🕒 ${task.time}</p>
            </div>

            <div class="buttons">

                <button class="complete" onclick="toggleComplete(${index})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

// Add / Update Task
addBtn.addEventListener("click", () => {

    const name = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if(name === ""){

        alert("Please enter a task.");

        return;

    }

    if(editIndex === -1){

        tasks.push({
            name,
            date,
            time,
            completed:false
        });

    }
    else{

        tasks[editIndex].name = name;
        tasks[editIndex].date = date;
        tasks[editIndex].time = time;

        editIndex = -1;

        addBtn.textContent = "Add Task";

    }

    saveTasks();

    clearInputs();

});

// Edit
function editTask(index){

    taskInput.value = tasks[index].name;
    taskDate.value = tasks[index].date;
    taskTime.value = tasks[index].time;

    editIndex = index;

    addBtn.textContent = "Update Task";

}

// Delete
function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

    }

}

// Complete
function toggleComplete(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

}

// Save
function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}

// Clear Inputs
function clearInputs(){

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

}

// Initial Load
displayTasks();