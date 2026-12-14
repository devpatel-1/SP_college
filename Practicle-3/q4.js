const fs = require('fs');

// Synchronous file reading

console.log("Synchronous Reading Starts.....")

const syncData = fs.readFileSync("file2.txt", "utf8")

console.log(syncData)

console.log("Synchronous Reading Completed.")


// Asynchronous file reading

console.log("\nAsynchronous Reading Starts.....")

fs.readFile("file2.txt", "utf8", (err, asyncData) => {
    if (err) {
        console.log("Error: ", err)
        return 
    }

    console.log(asyncData)
    console.log("Asynchronous Reading Completed.")
})

console.log("This line executes before asynchronous read finishes.");