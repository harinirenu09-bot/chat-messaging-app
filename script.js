let users = [
"Harini",
"Renita",
"Roweena",
"Priya",
"Anu",
"Lilly",
"Amy",
"John",
"Karthick",
"Dinesh",
"Peter",
"Gokul"
];

let groups = {
"Family":["Mom","Dad","Sister","Brother"],
"Project Team":["Harini","Karthick","Dinesh"],
"College Friends":["Renita","Roweena","Priya","Anu"]
};

let userList=document.getElementById("userList");
let groupList=document.getElementById("groupList");

let currentChat="";

/* load users */

users.forEach(user=>{

let li=document.createElement("li");

let icon=user.charAt(0);

li.innerHTML="<span class='icon'>"+icon+"</span>"+user+" <span class='badge'>1</span>";

li.onclick=function(){

openChat(user);

li.querySelector(".badge").style.display="none";

};

userList.appendChild(li);

});

/* load groups */

for(let group in groups){

let li=document.createElement("li");

li.innerHTML="Group - "+group;

li.onclick=function(){

openGroupChat(group);

};

groupList.appendChild(li);

}

function openChat(name){

currentChat=name;

document.getElementById("chatHeader").textContent=name;

document.getElementById("chat-box").innerHTML="";

}

/* group chat */

function openGroupChat(group){

currentChat=group;

document.getElementById("chatHeader").textContent=group;

let chatBox=document.getElementById("chat-box");

chatBox.innerHTML="";

groups[group].forEach(member=>{

let msg=document.createElement("p");

msg.innerHTML="<b>"+member+":</b> Hi";

chatBox.appendChild(msg);

});

}

/* send message */

function sendMessage(){

let message=document.getElementById("message").value;

if(message==="") return;

let chatBox=document.getElementById("chat-box");

let time=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});

let msg=document.createElement("p");

msg.innerHTML="<b>You:</b> "+message+" <small>"+time+"</small> "+
"<button onclick='editMsg(this)'>Edit</button> "+
"<button onclick='deleteMsg(this)'>Delete</button>";

chatBox.appendChild(msg);

document.getElementById("message").value="";

chatBox.scrollTop=chatBox.scrollHeight;

/* typing indicator */

document.getElementById("typing").textContent=currentChat+" is typing...";

setTimeout(function(){

document.getElementById("typing").textContent="";

let botReply="Okay";

let msgLower=message.toLowerCase();

if(msgLower.includes("hi")){
botReply="Hello";
}

else if(msgLower.includes("hello")){
botReply="Hi";
}

else if(msgLower.includes("how are you")){
botReply="I’m fine";
}

else if(msgLower.includes("how was your day")){
botReply="Very good";
}

else if(msgLower.includes("had breakfast")){
botReply="Yes";
}

else if(msgLower.includes("good morning")){
botReply="Good morning";
}

else if(msgLower.includes("good night")){
botReply="Good night";
}

else if(msgLower.includes("bye")){
botReply="Bye see you";
}

let reply=document.createElement("p");

reply.innerHTML="<b>"+currentChat+":</b> "+botReply;

chatBox.appendChild(reply);

chatBox.scrollTop=chatBox.scrollHeight;

},2000);

}

/* search */

function searchUser(){

let input=document.getElementById("search").value.toLowerCase();

let items=document.querySelectorAll("#userList li");

items.forEach(li=>{

if(li.textContent.toLowerCase().includes(input))
li.style.display="";
else
li.style.display="none";

});

}

/* delete */

function deleteMsg(btn){

btn.parentElement.remove();

}

/* edit */

function editMsg(btn){

let msg=btn.parentElement;

let text=prompt("Edit message:",msg.textContent);

if(text){

msg.innerHTML="<b>You:</b> "+text+
" <button onclick='editMsg(this)'>Edit</button>"+
" <button onclick='deleteMsg(this)'>Delete</button>";

}

}