const express   = require("express");
const app       = express();
const path      = require("path");
const fs        = require("fs");

const PORT      = 8080;

// JSON file path (our "database")
const DATA_PATH = path.join(__dirname, "data", "tasks.json");

// lets us read JSON bodies in POST requests
app.use(express.json());

// static files path (middleware)
app.use("/", express.static(path.join(__dirname, "/public")));

// read the JSON list from file
function readTasks() {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    return JSON.parse(raw);
}

// write the JSON list back to file
function writeTasks(tasks) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(tasks, null, 2), "utf-8");
}
// routes
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/index.html"));
});

app.get("/tasks", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/tasks.html"));
});

app.get("/add", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/add.html"));
});

/*************************************************/
/********* Defining (CRUD) API routes ************/

// GET: return list of tasks
app.get("/api/tasks", (req, res) => {
    try {
        const tasks = readTasks();
        res.status(200).json(tasks);
    } catch (error) {
        console.error("Error reading tasks:", error);
        res.status(500).json({ error: "Unable to retrieve tasks" });
    }
});


// POST: add a new task
app.post("/api/tasks", (req, res) => {
    const { title, assignee, status } = req.body;

    if (title && assignee && status) {
        const tasks = readTasks();
        
        // Generate a new ID based on the last task's ID
        const nextId =
            tasks.length === 0
                ? 1
                : tasks[tasks.length - 1].id + 1;

        const newTask = {
            id: nextId,
            title: title,
            assignee: assignee,
            status: status
        };

        tasks.push(newTask);
        writeTasks(tasks);

        res.status(201).json(newTask);
    } else {
        return res.status(400).json({ error: "title, assignee, and status are required" });
        }
    });


// DELETE: delete a task by id
app.delete("/api/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Task not found" });
    }

    const deletedTask = tasks.splice(index, 1)[0];
    writeTasks(tasks);

    res.status(200).json(deletedTask);
});

// start server
app.listen(PORT, () => {console.log("Server started on port: " + PORT)});
