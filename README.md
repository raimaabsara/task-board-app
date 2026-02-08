# Team Task Board – CPS 630 A1

## Overview

The Team Task Board is a simple multi-page web application designed to help a small team track tasks and their progress. Users can view an overview of all tasks, see tasks grouped by status, add new tasks, and delete existing tasks. The application demonstrates basic client–server communication using a REST API without a database, with data stored in a JSON file on the server.

This project could be extended in the future by adding a database for persistent storage, user authentication, task editing functionality, or a front-end framework such as React to support more complex interactions.

---

## Documentation

### How to Run the Project

1. Ensure Node.js is installed on your machine.
2. Open a terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   node server.js
   ```
5. Open a web browser and navigate to:
   ```
   http://localhost:8080
   ```

### How to Use the Application

- **Home Page (`/`)**
  - Displays a dashboard showing the total number of tasks and the number of tasks in each status category (To Do, In Progress, Done).

- **Tasks Page (`/tasks`)**
  - Displays a list of all tasks.
  - Each task shows its title, assignee, and status.
  - Tasks can be deleted using the Delete button.

- **Add Task Page (`/add`)**
  - Allows users to create a new task by entering a title, assignee, and status.
  - Submitting the form sends a POST request to the server.

### REST API Endpoints

- **GET `/api/tasks`**
  - Returns the list of all tasks (200 OK).

- **POST `/api/tasks`**
  - Adds a new task (201 Created).
  - Returns an error if required fields are missing (400 Bad Request).

- **DELETE `/api/tasks/:id`**
  - Deletes a task by ID (200 OK).
  - Returns an error if the task is not found (404 Not Found).

---

## Reflection

This project consists of a Node.js and Express server, three HTML pages with shared navigation, static CSS and image assets, and a REST API that supports GET, POST, and DELETE requests. Task data is stored in a JSON file on the server instead of using a database.

One challenge we faced was keeping the navigation and styling consistent across multiple pages while maintaining a clean and modular structure. We also needed to be careful with REST API status codes to ensure they matched what was shown in class examples. A major success was creating a clear and user-friendly interface with color-coded task statuses and successfully connecting the front-end JavaScript to the back-end API.

Overall, this project helped us better understand core web development concepts such as routing, RESTful APIs, serving static assets, and client–server communication.
