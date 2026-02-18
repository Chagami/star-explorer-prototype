const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    socket.on('movement', (data) => socket.broadcast.emit('movement', { ...data, id: socket.id }));
    socket.on('spawn-planet', (data) => socket.broadcast.emit('spawn-planet', { ...data, id: socket.id }));
    socket.on('teleport', (data) => socket.broadcast.emit('teleport', { ...data, id: socket.id }));
});

http.listen(3000, () => console.log('Space Terminal Running at http://localhost:3000'));