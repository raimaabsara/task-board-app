// Add new task
document.querySelector('#taskForm').addEventListener('submit', async (e) => {
    e.preventDefault(); //prevent form submission

    // Create a task object from the form input values
    const newTask = {
        title: document.querySelector('#title').value.trim(),
        assignee: document.querySelector('#assignee').value.trim(),
        status: document.querySelector('#status').value
    };

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });

        const result = await response.json();

        if (response.status === 201) {
            alert('Task added successfully!');
            document.querySelector('#taskForm').reset();
        } else {
            alert('Error: ' + (result.error || 'Add failed.'));
        }

    } catch (error) {
        console.error('Error adding task:', error);
    }
});
