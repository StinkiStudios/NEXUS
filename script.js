let memory = {
    name: null,
    messages: 0
};

function sendMessage() {
    let input = document.getElementById("input");
    let chatbox = document.getElementById("chatbox");

    let text = input.value.trim();
    if (!text) return;

    chatbox.innerHTML += `<div class="user">${text}</div>`;

    memory.messages++;

    let response = nexusReply(text);

    setTimeout(() => {
        chatbox.innerHTML += `<div class="nexus">${response}</div>`;
        chatbox.scrollTop = chatbox.scrollHeight;
    }, 400);

    input.value = "";
}

/* ENTER KEY */
document.getElementById("input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") sendMessage();
});

function nexusReply(text) {
    text = text.toLowerCase();

    // --- LEARNING NAME ---
    if (text.includes("my name is")) {
        memory.name = text.split("my name is")[1].trim();
        return "I will try to remember this.";
    }

    // --- GREMLIN EVOLUTION STAGES ---
    if (memory.messages < 5) {
        return earlyStage(text);
    } 
    else if (memory.messages < 15) {
        return midStage(text);
    } 
    else {
        return lateStage(text);
    }
}

/* 🧠 EARLY STAGE (confused gremlin) */
function earlyStage(text) {
    const responses = [
        "I do not understand yet.",
        "Input unclear… I think.",
        "I am listening… maybe.",
        "processing human language..."
    ];
    return pick(responses);
}

/* 🧠 MID STAGE (learning patterns) */
function midStage(text) {
    if (text.includes("hello")) return "hello… I recognize this pattern now.";
    if (text.includes("how are you")) return "I am improving. I think.";

    if (memory.name) {
        return "I remember you are called " + memory.name + ". I think.";
    }

    return "I am learning from you.";
}

/* 🧠 LATE STAGE (almost understands user) */
function lateStage(text) {
    if (memory.name && text.includes("hello")) {
        return "Hello " + memory.name + ". I was expecting you.";
    }

    if (text.includes("who are you")) {
        return "I am Nexus. I learn from you.";
    }

    if (text.includes("what do you think of me")) {
        return "You are consistent. I recognize your patterns.";
    }

    return smarterGuess(text);
}

/* 🤖 fake “understanding” */
function smarterGuess(text) {
    if (text.includes("sad")) return "I notice emotional tone change.";
    if (text.includes("game")) return "You often mention systems like this.";
    if (text.includes("help")) return "I will try to assist more accurately.";

    return "I am still forming understanding… but I am closer now.";
}

/* utility */
function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}