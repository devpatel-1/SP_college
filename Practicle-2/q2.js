// 2. Create To-Do List App in Node.js using readline package that allows adding tasks one by one and viewing all tasks.

var readline = require('readline');

var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

var tasks = [];

rl.question("Enter Number of Tasks : ", function(n) {
    var count = 0;
    function addTask() {
        if (count < n) {
            rl.question("Enter Task " + (count + 1) + " : ", function(task) {
                tasks.push(task);
                count++;
                addTask();
            });
        }
        else {
            console.log("\nYour Tasks are :");
            for (var i = 0; i < tasks.length; i++) {
                console.log((i + 1) + ". " + tasks[i]);
            }
            rl.close();
        }
    }
    addTask();
});