// 1. Create an HTTP server using core modules that responds with different messages based on URL paths:
// a. Respond with "Home Page" for /
// b. Respond with a formatted HTML table for /exam
// c. Respond with a 404 message for any other path.

var http = require('http');

http.createServer(function (req, res) {

    var client_req = req.url;

    if (client_req == '/') {

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write("<center><h1>Home Page</h1></center>");
        res.end();

    }

    else if (client_req == '/exam') {

        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.write(`
            <center>
            <h1>Exam Details</h1>

            <table border="1" cellpadding="10">
                <tr>
                    <th>Sr. No</th>
                    <th>Name</th>
                </tr>

                <tr>
                    <td>1</td>
                    <td>John</td>
                </tr>

                <tr>
                    <td>2</td>
                    <td>Smith</td>
                </tr>

                <tr>
                    <td>3</td>
                    <td>Peter</td>
                </tr>

                <tr>
                    <td>4</td>
                    <td>David</td>
                </tr>

                <tr>
                    <td>5</td>
                    <td>James</td>
                </tr>
            </table>
            </center>
        `);

        res.end();
    }

    else {

        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.write('<h1>404 - Page Not Found</h1>');
        res.end();
    }

}).listen(3001);

console.log("Server running at http://localhost:3001/");