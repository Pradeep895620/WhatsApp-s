const socket = io();

const username = localStorage.getItem("username");

socket.emit("join",username);

const input = document.getElementById("msg");

input.addEventListener("keypress",()=>{
	socket.emit("typing",username);
});

function sendMsg(){

	const msg = input.value;

	socket.emit("chat message",{
		username:username,
		message:msg
	});

	input.value="";
}

socket.on("chat message",(data)=>{

	const li=document.createElement("li");

	li.textContent=data.username+" : "+data.message+" ("+data.time+")";

	document.getElementById("messages").appendChild(li);

});

socket.on("users",(users)=>{

	const list=document.getElementById("users");

	list.innerHTML="";

	users.forEach(u=>{

		const li=document.createElement("li");

		li.textContent=u;

		list.appendChild(li);

	});

});

socket.on("typing",(name)=>{

	document.getElementById("typing").innerText=name+" typing...";

	setTimeout(()=>{

		document.getElementById("typing").innerText="";

	},1000);

});
