// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyCAsCm1YcsAjHwyvIzxyMrBmZPLw2hlo18",
    authDomain: "truechats-8dac9.firebaseapp.com",
    projectId: "truechats-8dac9",
    appId: "1:685374771914:web:81bf491264c1bb09061a33"
};
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const socket = io("https://truechat-mqgq.onrender.com");

let currentTarget = null; // Ee variable lo select chesina user details untayi

// Sample Data for Testing
const contacts = [
    { id: "123", name: "Ravi", phone: "+919876543210" },
    { id: "456", name: "Suresh", phone: "+918887776665" }
];

// Load Contacts
window.onload = () => {
    const list = document.getElementById('contacts-list');
    contacts.forEach(contact => {
        const div = document.createElement('div');
        div.className = 'contact-item';
        div.innerHTML = `<strong>${contact.name}</strong>`;
        div.onclick = () => selectContact(contact);
        list.appendChild(div);
    });
};

function selectContact(contact) {
    currentTarget = contact;
    document.getElementById('chat-welcome-screen').classList.add('hidden');
    document.getElementById('active-chat-window').classList.remove('hidden');
    document.getElementById('target-name').innerText = contact.name;
    document.getElementById('chat-messages').innerHTML = ""; // Clear old messages
}

function handleSendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value;
    
    if (text && currentTarget) {
        const msgData = {
            sender: firebase.auth().currentUser ? firebase.auth().currentUser.phoneNumber : "Me",
            receiver: currentTarget.phone, 
            text: text,
            createdAt: new Date().toISOString()
        };
        
        // Display locally
        displayMessage(text, 'sent');
        
        socket.emit('send_msg', msgData);
        input.value = "";
    }
}

function displayMessage(text, type) {
    const chatBox = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function handleKeyPress(e) {
    if (e.key === 'Enter') handleSendMessage();
}

function changeTheme() {
    const theme = document.getElementById('theme-selector').value;
    document.body.className = theme;
}

// WebRTC logic simplified
async function startCall(type) {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: type === 'video', 
            audio: true 
        });
        document.getElementById('localVideo').srcObject = stream;
        document.getElementById('call-screen').classList.remove('hidden');
    } catch (err) {
        alert("Camera permission denied!");
    }
}

function endCall() {
    const stream = document.getElementById('localVideo').srcObject;
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    document.getElementById('call-screen').classList.add('hidden');
}
