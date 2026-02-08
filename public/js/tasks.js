// Tasks scripts (GET + DELETE)

document.addEventListener("DOMContentLoaded", function() {
    loadTasks();
});

// load all tasks (then display them)
async function loadTasks() {
    try {
        const response = await fetch('/api/tasks');
        const tasks = await response.json();
        displayTasks(tasks, 'taskList');
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

// show all tasks
function displayTasks(tasks, containerId) {
    const container = document.querySelector('#' + containerId);

    if (tasks.length === 0) {
        container.innerHTML = '<p>No tasks found.</p>';
        return;
    }

    let taskHTMLStr = '';

    tasks.map(task => {
        taskHTMLStr += `
            <li class="taskItem status-${task.status.replace(" ", "").toLowerCase()}">
                <span>${task.title} | ${task.assignee} (${task.status})</span>
                <button class="button danger" onclick="deleteTask(${task.id})">Delete</button>
            </li>
        `;
    });

    container.innerHTML = taskHTMLStr;
}


// Delete task
async function deleteTask(id) {
    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        });

        if (response.status === 200) {
            alert('Task deleted successfully!');
            loadTasks(); // Refresh the list
        } else {
            const result = await response.json();
            alert('Error: ' + (result.error || 'Delete failed.'));
        }

    } catch (error) {
        console.error('Error deleting task:', error);
    }
}
