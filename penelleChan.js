const input = document.getElementById("myInput");
let history = [];

input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        sendMessage();
    }
});

function sendMessage(){
    if(input.value.trim() === "") return;

    const userMessage = input.value;
    const aiMessage = "konnichiwa";

    
    history.push({sender:"user", text:userMessage});
    history.push({sender:"ai", text:aiMessage});

    
    appendMessage(userMessage, "user");
    appendMessage(aiMessage, "ai");

    input.value = "";
}

function appendMessage(text, sender){
    const divMessage = document.getElementById("messages");
    const divMsg = document.createElement("div");

    divMsg.textContent = text;
    divMsg.className = sender;

    divMessage.appendChild(divMsg);

    divMessage.scrollTop = divMessage.scrollHeight;
}
