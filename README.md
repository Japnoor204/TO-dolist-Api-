📌 Project Description — To-Do List API (Basic CRUD – Mini Version)
📘 Overview
This project is a simple RESTful To-Do List API built using Node.js and Express.js, designed to demonstrate fundamental CRUD (Create, Read, Update, Delete) operations.
It uses an in-memory JavaScript array to store tasks, making it lightweight, fast, and perfect for beginners learning how APIs work.

🎯 Objective
The objective of this mini-project is to implement a minimal backend API that performs the following:

Store tasks in an array

Retrieve all tasks

Add new tasks

Update the status of a task

Demonstrate basic REST API development using Express.js

This fulfills the requirement of implementing Basic CRUD functionality in a simple and clean manner.

🧩 Technologies Used
Node.js – Runtime environment

Express.js – Web application framework

NPM – Package manager

JavaScript (ES5/ES6)

No database is used; the project works entirely on an in-memory array.

📦 Data Structure
The API stores tasks using this format:

javascript
Copy code
let todos = [
  { id: 1, task: "Learn Node", done: false }
];
id → unique identifier

task → description of the task

done → task completion status

🛠️ API Endpoints
1. GET /todos
Retrieve the list of all tasks.

Response Example:

json
Copy code
[
  { "id": 1, "task": "Learn Node", "done": false }
]
2. POST /todos
Add a new task.

Request Body:

json
Copy code
{ "task": "Practice Express" }
Response:

json
Copy code
{
  "message": "Task created",
  "todo": { "id": 2, "task": "Practice Express", "done": false }
}
3. PATCH /todos/:id
Mark a task as complete (set done = true).

Example:
Request:
PATCH /todos/1

Expected Response:

json
Copy code
{
  "message": "Task updated",
  "todo": { "id": 1, "task": "Learn Node", "done": true }
}
🚀 How to Run
Install dependencies
bash
Copy code
npm install express
Start the server
bash
Copy code
node todo-api.js
The API runs on:

arduino
Copy code
http://localhost:3000
📚 Summary
This project demonstrates how to build a basic REST API using Express.js.
It covers essential backend concepts such as:

Routing

HTTP methods (GET, POST, PATCH)

Request/response handling

Working with in-memory data

JSON body parsing

Simple error handling

It is a perfect beginner-level backend project and meets the requirements for Task 2 – Basic CRUD Implementation.

