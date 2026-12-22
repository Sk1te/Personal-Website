const sendButton = document.getElementById("sendButton");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");

function sendMessage() {
    const text = messageInput.value.trim();
    const file = fileInput.files[0];

    if (!text && !file) return;

    const message = document.createElement("div");
    message.className = "message";
    const sender = document.createElement("strong");
    sender.className = "messageSender";
    sender.textContent = currentUser.name+":";

    message.append(sender, text);

    if (file) {
        const link = document.createElement("a");

        link.href = URL.createObjectURL(file);
        link.download = file.name;
        link.textContent = "📎 " + file.name;

        message.appendChild(link);
    }

    const row = document.createElement("div");
    row.className = "messageRow";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.title = currentUser.name;

    const initial = Array.from(currentUser.name)[0].toUpperCase();
    avatar.textContent = initial;

    if (currentUser.photo) {
        const img = new Image();

        img.alt = currentUser.name;
        img.onerror = () => {
            avatar.textContent = initial;
        };

        img.src = currentUser.photo;
        avatar.replaceChildren(img);
    }

    row.append(avatar, message);
    messages.appendChild(row);

    messageInput.value = "";
    clearFile();

    messageInput.focus();
    messages.scrollTop = messages.scrollHeight;
}

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        sendMessage();
        emojiPicker.hidden = true;
    }
});

const linkButton = document.getElementById("linkButton");
const fileInput = document.getElementById("fileInput");
const removeFile = document.getElementById("removeFile");

linkButton.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];

    removeFile.hidden = !file;

    if (file) {
        removeFile.textContent = "Remove attachment: " + file.name;
    }

    messageInput.focus();
});

function clearFile() {
    fileInput.value = "";
    removeFile.hidden = true;
}

removeFile.addEventListener("click", clearFile);

const emojiButton = document.getElementById("emojiButton");
const emojiPicker = document.getElementById("emojiPicker");

emojiButton.addEventListener("click", () => {
    emojiPicker.hidden = !emojiPicker.hidden;
});

const emojis = ["😀", "😂", "😍", "😭", "👍", "❤️", "🔥", "💀"];

for (const emoji of emojis) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = emoji;

    button.addEventListener("click", () => {
        messageInput.setRangeText(
            emoji,
            messageInput.selectionStart,
            messageInput.selectionEnd,
            "end",
        );

        messageInput.focus();
    });

    emojiPicker.appendChild(button);
}
