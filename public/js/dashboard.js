// Dashboard scripts (GET)

document.addEventListener("DOMContentLoaded", function() {
    loadDashboard();
});

async function loadDashboard() {
    try {
        // Fetch the list of tasks from the server API
        const response = await fetch("/api/tasks");

        if (response.status !== 200) {
            console.error("Error loading tasks. Status:", response.status);
            return;
        }

        const tasks = await response.json();

        const total = tasks.length;
        const todo = tasks.filter(t => t.status === "To Do").length;
        const inProgress = tasks.filter(t => t.status === "In Progress").length;
        const done = tasks.filter(t => t.status === "Done").length;

        document.getElementById("total").textContent = total;
        document.getElementById("todo").textContent = todo;
        document.getElementById("inProgress").textContent = inProgress;
        document.getElementById("done").textContent = done;

    } catch (error) {
        console.error("Error loading dashboard:", error);
    }
}
