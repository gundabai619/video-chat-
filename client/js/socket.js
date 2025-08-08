// Socket.IO connection and event handling
class SocketManager {
    constructor() {
        this.socket = null;
        this.connected = false;
        this.currentRoom = null;
        this.partnerId = null;
    }

    connect() {
        this.socket = io();
        
this.socket.on('connect', () => {
    console.log('Connected to server');
    this.connected = true;
    this.updateStatus('Waiting for stranger...');
});

        this.socket.on('disconnect', () => {
            console.log('Disconnected from server');
            this.connected = false;
            this.updateStatus('Disconnected');
            this.handleDisconnect();
        });

        this.socket.on('matched', (data) => {
            console.log('Matched with partner:', data);
            this.currentRoom = data.roomId;
            this.partnerId = data.partnerId;
            this.hideLoading();
            this.updateStatus('Connected to stranger');
            this.enableChat();
            app.onMatched();
        });

        this.socket.on('waiting', () => {
            console.log('Waiting for partner');
            this.updateStatus('Waiting for stranger...');
            this.showLoading();
        });

        this.socket.on('partner-disconnected', () => {
            console.log('Partner disconnected');
            this.updateStatus('Partner disconnected');
            this.handlePartnerDisconnect();
        });

        this.socket.on('receive-message', (data) => {
            console.log('Received message:', data);
            this.addMessage(data.message, 'received');
        });

        this.socket.on('next-ready', () => {
            console.log('Ready for next partner');
            this.hideLoading();
            this.updateStatus('Searching for new partner...');
            this.socket.emit('join');
        });
    }

    startChat() {
        if (this.connected) {
            this.socket.emit('join');
        }
    }

    nextPartner() {
        if (this.connected && this.currentRoom) {
            this.socket.emit('next');
            this.clearMessages();
            this.disableChat();
            this.updateStatus('Finding next partner...');
        }
    }

    disconnect() {
        if (this.connected) {
            this.socket.emit('disconnect');
            this.handleDisconnect();
        }
    }

    sendMessage(message) {
        if (this.connected && this.currentRoom) {
            this.socket.emit('send-message', {
                roomId: this.currentRoom,
                message: message
            });
            this.addMessage(message, 'sent');
        }
    }

    addMessage(message, type) {
        const messagesContainer = document.getElementById('messagesContainer');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    clearMessages() {
        const messagesContainer = document.getElementById('messagesContainer');
        messagesContainer.innerHTML = '';
    }

    updateStatus(status) {
        document.getElementById('statusText').textContent = status;
    }

    showLoading() {
        document.getElementById('loadingOverlay').classList.remove('hidden');
    }

    hideLoading() {
        document.getElementById('loadingOverlay').classList.add('hidden');
    }

    enableChat() {
        document.getElementById('messageInput').disabled = false;
        document.getElementById('sendBtn').disabled = false;
        document.getElementById('nextBtn').disabled = false;
        document.getElementById('disconnectBtn').disabled = false;
    }

    disableChat() {
        document.getElementById('messageInput').disabled = true;
        document.getElementById('sendBtn').disabled = true;
        document.getElementById('nextBtn').disabled = true;
        document.getElementById('disconnectBtn').disabled = true;
    }

    handleDisconnect() {
        this.currentRoom = null;
        this.partnerId = null;
        this.clearMessages();
        this.disableChat();
        this.updateStatus('Disconnected');
        app.onDisconnect();
    }

    handlePartnerDisconnect() {
        this.addMessage('Stranger has disconnected. Click "Next" to find a new partner.', 'system-message');
        this.disableChat();
        document.getElementById('nextBtn').disabled = false;
    }
}

// Create global socket manager instance
const socketManager = new SocketManager();
