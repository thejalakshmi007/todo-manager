const fs = require('fs');
let command = process.argv[2];
if (command === "add") {
fs.readFile('tasks.json', 'utf8', (err, data) => {
    if (err) {
        console.log(err);
    }
    else {
            let tasks = JSON.parse(data);
            let newTask = {
                id: tasks.length + 1,
                title: process.argv[3],
                completed: false
            };
            tasks.push(newTask);
            let updatedData = JSON.stringify(tasks);
            fs.writeFile('tasks.json', updatedData, (err) => {
                if (err) {
                    console.log(err);
                }
                else {
                    console.log("Task successfully saved!");
                }

            });
        }

    });
}
else if(command==="list"){
    fs.readFile('tasks.json', 'utf8', (err, data) => {
    if (err) {
        console.log(err);
    }
    else {
    console.log("displaying all task:");
        let task=JSON.parse(data);
        console.log(task);
    }
})
}
else if (command === "get") {
    fs.readFile('tasks.json', 'utf8', (err, data) => {
        if (err) {
            console.log(err);
        }
        else {
            let tasks = JSON.parse(data);
            let Id = Number(process.argv[3]);
            let foundTask = tasks.find(task => task.id === Id);
            if (foundTask) {
                console.log(foundTask);
            }
            else {
                console.log("Task not found");
            }
        }
    });
}
else if (command === "update") {
    fs.readFile('tasks.json', 'utf8', (err, data) => {
        if (err) {
            console.log(err);
        }
        else {
            let tasks = JSON.parse(data);

            let requestedId = Number(process.argv[3]);

            let foundTask = tasks.find(task => task.id === requestedId);

            if (foundTask) {
                foundTask.title = process.argv[4];

                let updatedData = JSON.stringify(tasks);

                fs.writeFile('tasks.json', updatedData, (err) => {
                    if (err) {
                        console.log(err);
                    }
                    else {
                        console.log("Task updated successfully!");
                    }
                });
            }
            else {
                console.log("Task not found");
            }
        }
    });
}
else if (command === "done") {
    fs.readFile('tasks.json', 'utf8', (err, data) => {
        if (err) {
            console.log(err);
        }
        else {
            let tasks = JSON.parse(data);

            let id = Number(process.argv[3]);

            let foundTask = tasks.find(task => task.id === id);

            if (foundTask) {
                foundTask.completed = true;

                let updatedData = JSON.stringify(tasks);

                fs.writeFile('tasks.json', updatedData, (err) => {
                    if (err) {
                        console.log(err);
                    }
                    else {
                        console.log("Task successfully completed!");
                    }
                });
            }
            else {
                console.log("Task not found");
            }
        }
    });
}
else if (command === "delete") {
    fs.readFile('tasks.json', 'utf8', (err, data) => {
        if (err) {
            console.log(err);
        }
        else {
            let tasks = JSON.parse(data);

            let id = Number(process.argv[3]);

            let index = tasks.findIndex(task => task.id === id);

            if (index !== -1) {
                tasks.splice(index, 1);

                let updatedData = JSON.stringify(tasks);

                fs.writeFile('tasks.json', updatedData, (err) => {
                    if (err) {
                        console.log(err);
                    }
                    else {
                        console.log("Task successfully deleted!");
                    }
                });
            }
            else {
                console.log("Task not found");
            }
        }
    });
}