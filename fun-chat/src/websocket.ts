export class WebSocketClient {
    private socket: WebSocket;
    private username: string;

    constructor(username: string) {
        this.username = username;
        this.socket = new WebSocket('ws://localhost:4000');

        this.socket.addEventListener('open', () => {
            console.log('WebSocket connection opened');

            this.sendMessage({
                type: 'USER_LOGIN',
                payload: {
                    username: this.username,
                },
            });
        });

        this.socket.addEventListener('message', (event) => {
            const message = JSON.parse(event.data);
            console.log('Received message:', message);
        });

        this.socket.addEventListener('close', () => {
            console.log('WebSocket connection closed');
        });

        this.socket.addEventListener('error', (error) => {
            console.error('WebSocket error:', error);
        });
    }

    sendMessage(message: any) {
        if (this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(message));
        } else {
            console.warn('WebSocket not open. Message not sent.');
        }
    }

    closeConnection() {
        this.socket.close();
    }
}
