let tasks = [
    {
        title: "gym",
        date: "5/2/2026",
        done: false
    },
    {
        title: "study",
        date: "3/2/2026",
        done: false
    },
    {
        title: "reading",
        date: "1/2/2026",
        done: false
    }
];

function getTasks(){
    let retrievedTasks = JSON.parse(localStorage.getItem("tasks"));
    tasks = retrievedTasks ?? tasks;
}

getTasks();

function fillpage() {
    const container = document.getElementById("tasks");
    container.innerHTML = "";

    let index = 0;

    for (let task of tasks) {

        let content = `
            <div class="task ${task.done ? 'done' : ''}">
                
                <div class="info">
                    <h2 class="h2">${task.title}</h2>

                    <div class="History">
                        <span class="material-symbol-outlined">calendar_month</span>
                        <span>${task.date}</span>
                    </div>
                </div>

                <div class="actions">
                    <button onclick="deleteTask(${index})" class="button2">
                        <span class="material-symbol-outlined">delete</span> 
                    </button>

                    ${
                        task.done
                        ? `<button onclick="toggleTaskComplete(${index})" class="button3No">
                                <span class="material-symbol-outlined">cancel</span>
                           </button>`
                        : `<button onclick="toggleTaskComplete(${index})" class="button3">
                                <span class="material-symbol-outlined">check circle</span>
                           </button>`
                    }

                    <button onclick="editTask(${index})" class="button4">
                        <span class="material-symbol-outlined">edit</span> 
                    </button>                
                </div>

            </div>
        `;

        container.innerHTML += content;
        index++;
    }
}

fillpage();

document.getElementById("add").addEventListener("click", function(){
    let present = new Date();
    let date = present.getDate() + "/" + (present.getMonth()+1) + "/" + present.getFullYear();

    let TaskName = prompt("Insert new task");

    if (TaskName === null || TaskName.trim() === ""){
        return;
    }

    let TaskObj = {
        title: TaskName.trim(),
        date: date,
        done: false
    };

    tasks.push(TaskObj);
    storeTasks();
    fillpage();
});

function deleteTask(index){
    let task = tasks[index];

    let isConfirmed = confirm("Are you sure you want to delete: " + task.title);

    if (isConfirmed){
        tasks.splice(index, 1);
        storeTasks();
        fillpage();
    }
}


function editTask(index){
    let task = tasks[index];

    let newTask = prompt("Insert new Task name", task.title);

    if (newTask === null || newTask.trim() === ""){
        return;
    }

    task.title = newTask.trim();
    storeTasks();
    fillpage();
}

function toggleTaskComplete(index){
    tasks[index].done = !tasks[index].done;
    storeTasks();
    fillpage();
}


function storeTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}