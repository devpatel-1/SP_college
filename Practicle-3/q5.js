const fs = require("fs");

// File Name
const fileName = "file_info.txt";

// Read the file
fs.readFile(fileName, "utf8", (err, data) => {

    if (err) {

        console.log("Error Reading File:", err);

        return;

    }

    console.log("File Content:\n");
    console.log(data);œœ

    // Get File Information
    fs.stat(fileName, (err, stats) => {

        if (err) {

            console.log("Error Getting File Info:", err);

            return;

        }

        // Log Data
        const logData =
`==========================================
            FILE INFORMATION
==========================================

File Name              : ${fileName}
File Size (bytes)      : ${stats.size}
Creation Date & Time   : ${stats.birthtime}
Modified Date & Time   : ${stats.mtime}

==========================================
`;

        // Create Log File
        fs.writeFile("file_info.log", logData, (err) => {

            if (err) {

                console.log("Error Creating Log File:", err);

                return;

            }

            console.log("\nLog File 'file_info.log' Created Successfully.");

        });

    });

}); 