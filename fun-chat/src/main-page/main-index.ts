import { WebSocketClient } from "../websocket";

const username = localStorage.getItem('username');

if (!username) {
    window.location.href = 'index.html';
} else {
    const userDisplay = document.querySelector('.username');
    if (userDisplay) {
        userDisplay.textContent = `User: ${username}`;
    }
    const wsClient = new WebSocketClient(username);


    function sendChatMessage(text: string) {
        const message = {
            type: 'CHAT_MESSAGE',
            payload: {
                username,
                text,
                timestamp: new Date().toISOString(),
            },
        };

        wsClient.sendMessage(message);
    }

    // const input = document.createElement('input');
    // input.placeholder = 'Type a message...';
    // document.body.appendChild(input);
    // input.addEventListener('keypress', (e) => {
    //     if (e.key === 'Enter' && input.value.trim() !== '') {
    //         sendChatMessage(input.value);
    //         input.value = '';
    //     }
    // });


    const logoutBtn = document.querySelector('.log-out-btn') as HTMLButtonElement;
    logoutBtn.addEventListener('click', () => {
        wsClient.closeConnection();
        localStorage.removeItem('username');
        window.location.href = 'index.html';
    });
}


const infoBtn = document.getElementById('info-btn');
const infoMessage = document.getElementById('infoMessage');
infoBtn?.addEventListener('click', () => {
    if (infoMessage) {
        const isVisible = infoMessage.style.display === 'flex';
        infoMessage.style.display = isVisible ? 'none' : 'flex';
    }

})