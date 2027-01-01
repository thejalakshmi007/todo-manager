# todo-manager
A command-line To-Do management application built using Node.js
# Todo Manager

This is a simple To-Do Manager CLI project built using JavaScript and Node.js.

I created this project to learn and practise Node.js concepts and understand how a command-line application works.

## Features
- Add a task
- View all tasks
- Get a task using its ID
- Update a task
- Mark a task as completed
- Delete a task

## Concepts Used
- Node.js
- JavaScript
- File System (`fs`)
- JSON
- `process.argv`
- Callbacks
- Array methods

## How to Run

```bash
node index.js add "Complete assignment"
node index.js list
node index.js get 1
node index.js update 1 "Learn Node.js"
node index.js done 1
node index.js delete 1
```

## Storage

All tasks are stored in a `tasks.json` file.

## About

This is one of my practice projects where I explored Node.js and learned how to work with files, JSON data and command-line arguments.
