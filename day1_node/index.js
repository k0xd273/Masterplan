// index.js - Day 1 Node.js Hello World

const http = require('http');

const server = http.createServer((req, res)=>{
if(req.url === "/greet"){
res.end('Greetings from Node.js!');
} else {
res.end('Hello world from Node.js Day 1');
}
});

server.listen(3000, () =>{
console.log('Server running at http://localhost:3000/greet');
});
