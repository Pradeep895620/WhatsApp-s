const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const Message = require("./models/Message");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

mongoose.connect("mongodb://127.0.0.1:27017/chatdb");

app.use(express.static("public"));

let users = [];

io.on("connection",(socket)=>{

	socket.on("join",(username)=>{
		users.push(username);
		io.emit("users",users);
	});

	socket.on("typing",(name)=>{
		socket.broadcast.emit("typing",name);
	});

	socket.on("chat message", async(data)=>{

		const time = new Date().toLocaleTimeString();

		const msg = new Message({
			username:data.username,
			message:data.message,
			time:time
		});

		await msg.save();

		io.emit("chat message",{
			username:data.username,
			message:data.message,
			time:time
		});

	});

	socket.on("disconnect",()=>{
		users.pop();
		io.emit("users",users);
	});

});

server.listen(3000,()=>{
	console.log("Server running http://localhost:3000");
});
