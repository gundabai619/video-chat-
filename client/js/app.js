// Main application controller
class ChatlyApp {
    constructor() {
        this.isInitialized = false;
        this.isInChat = false;
        this.currentRoom = null;
    }

    async init() {
        if (this.isInitialized) return;

        console.log('Initializing Chatly...');
        
        // Connect socket
        socketManager.connect();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize UI
        this.setupUI();
        
        this.isInitialized = true;
        console.log('Chatly initialized successfully');
    }

    setupEventListeners() {
        // Start button
        document.getElementById('startBtn').addEventListener('click', () => {
            this.startChat();
        });

        // Next button
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextPartner();
        });

        // Disconnect button
        document.getElementById('disconnectBtn').addEventListener('click', () => {
            this.disconnect();
        });

        // Send message
        document.getElementById('sendBtn').addEventListener('click', () => {
            this.sendMessage();
        });

        // Enter key for message
        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Video controls
        document.getElementById('muteBtn').addEventListener('click', () => {
            webrtcManager.toggleAudio();
        });

        document.getElementById('videoBtn').addEventListener('click', () => {
            webrtcManager.toggleVideo();
        });
    }

    setupUI() {
        // Set initial states
        this.updateControls('disconnected');
    }

    async startChat() {
        console.log('Starting chat...');
        
        // Show loading overlay
        const overlay = document.getElementById('loadingOverlay');
        if (overlay.classList.contains('hidden')) {
            overlay.classList.remove('hidden');
        }
        
        // Initialize media
        const mediaSuccess = await webrtcManager.initializeMedia();
        if (!mediaSuccess) {
            alert('Could not access camera/microphone. Please check permissions.');
            overlay.classList.add('hidden');
            return;
        }

        // Create peer connection
        await webrtcManager.createPeerConnection();
        
        // Start socket connection
        socketManager.startChat();
        
        this.updateControls('connecting');
    }

    nextPartner() {
        console.log('Finding next partner...');
        socketManager.nextPartner();
        this.updateControls('connecting');
    }

    disconnect() {
        console.log('Disconnecting...');
        socketManager.disconnect();
        webrtcManager.cleanup();
        this.updateControls('disconnected');
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (message) {
            socketManager.sendMessage(message);
            input.value = '';
        }
    }

    updateControls(state) {
        const startBtn = document.getElementById('startBtn');
        const nextBtn = document.getElementById('nextBtn');
        const disconnectBtn = document.getElementById('disconnectBtn');
        
        switch (state) {
            case 'disconnected':
                startBtn.disabled = false;
                nextBtn.disabled = true;
                disconnectBtn.disabled = true;
                break;
            case 'connecting':
                startBtn.disabled = true;
                nextBtn.disabled = true;
                disconnectBtn.disabled = false;
                break;
            case 'connected':
                startBtn.disabled = true;
                nextBtn.disabled = false;
                disconnectBtn.disabled = false;
                break;
        }
    }

    onMatched() {
        this.isInChat = true;
        this.updateControls('connected');
    }

    onDisconnect() {
        this.isInChat = false;
        this.updateControls('disconnected');
    }

    onPartnerDisconnect() {
        this.isInChat = false;
        this.updateControls('disconnected');
    }
}

// Create global app instance
const app = new ChatlyApp();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (app.isInChat) {
        app.disconnect();
    }
});
