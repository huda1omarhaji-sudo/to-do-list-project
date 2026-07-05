// R5: Our simple array of objects
let myTasks = [];

// Selecting the parts from your HTML
let taskInput = document.getElementById('taskInput');
let addBtn = document.getElementById('addBtn');
let taskList = document.getElementById('taskList');
let counterText = document.getElementById('remainingCount');
let clearBtn = document.getElementById('clearBtn');

// R1: Function to add a task
addBtn.onclick = function() {
    let val = taskInput.value;
    
    if (val == "") {
        alert("Please type a task first");
        return;
    }

    // Add to array
    myTasks.push({ text: val, done: false });
    taskInput.value = ""; // Clear input
    render();
};

// The "Engine" that draws everything on the screen
function render() {
    taskList.innerHTML = ""; // Clear the list first
    let count = 0;

    for (let i = 0; i < myTasks.length; i++) {
        let task = myTasks[i];
        let li = document.createElement('li');
        li.className = "task-item"; // Matches your CSS

        // R2: If done, add the 'done' class from your CSS
        if (task.done == true) {
            li.classList.add('done');
        } else {
            count++; // R4: Only count if NOT done
        }

        // Add the text and buttons using simple HTML strings
        li.innerHTML = '<span class="task-text">' + task.text + '</span>' +
                       '<button class="done-btn">Done</button>' +
                       '<button class="delete-btn">Delete</button>';

        // R2: Make the Done button work
        li.querySelector('.done-btn').onclick = function() {
            task.done = !task.done;
            render();
        };

        // R3: Make the Delete button work
        li.querySelector('.delete-btn').onclick = function() {
            myTasks.splice(i, 1);
            render();
        };

        taskList.appendChild(li);
    }

    // Update the counter span
    counterText.innerText = count;
}