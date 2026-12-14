var http = require('http');
var url = require('url');
var fs = require('fs');

http.createServer(function (req, res) {
    var client_req = url.parse(req.url, true);

    if (client_req.pathname == "/") {
        fs.readFile('reversed.html', function(err, data) {

            res.writeHead(200, {'content-type': 'text/html'})
            res.write(data)
            res.end()
        })
    }

    else if (client_req.pathname == "/reverse") {
        var text = client_req.query.text;

        var reverse = text.split("").reverse().join("");

        res.writeHead(200, {'content-type' : 'text/html'})

        res.write("<h2>Original String : " + text + "</h2>");
        res.write("<h2>Reversed String : " + reverse + "</h2>");
        res.end()
    }
    else {
        res.writeHead(404, {'content-type' : 'text/html'})
        res.write("<h1>404 Page Not Found</h1>")
        res.end()
    }
}).listen(3001)

console.log("Server running at http://localhost:3001/")