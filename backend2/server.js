require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dns = require('dns');
const http = require('http');
const socketio = require('socket.io');
const userRouter = require('./routes/userRoutes');
const groupRouter = require('./routes/groupRoutes');
const messageRouter = require('./routes/messageRoutes');  
const socketIo = require('./socket');



dns.setServers(['8.8.8.8','8.8.4.4']);

const app = express();

const server = http.createServer(app);
const io = socketio(server, {
    origin : ["http://localhost:5173"],
    methods : ['GET', 'POST'],
    credentials : true,
});

app.use(cors());
app.use(express.json());

// Connect Database

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log('MongoDB Connected');
}).catch((e)=>{
    console.log(e);
});


// initialize

socketIo(io);

// Our Routes

app.use('/api/users', userRouter);
app.use('/api/groups', groupRouter);
app.use('/api/messages', messageRouter);


// start the server

const port = process.env.PORT || 5000;

server.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});