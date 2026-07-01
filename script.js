const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {

    const task = taskInput.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "task-text";
    span.innerText = task;

    span.addEventListener("click", function(){
        span.classList.toggle("completed");
    });

    const buttonDiv = document.createElement("div");
    buttonDiv.className = "buttons";

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function(){

        const newTask = prompt("Edit Task", span.innerText);

        if(newTask !== null && newTask.trim() !== ""){
            span.innerText = newTask;
        }

    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function(){
        taskList.removeChild(li);
    };

    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();

}

taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        addTask();
    }

});