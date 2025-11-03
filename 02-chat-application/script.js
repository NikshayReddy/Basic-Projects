// Chat Application State
class ChatApp {
    constructor() {
        this.currentUser = null;
        this.currentRoom = null;
        this.rooms = new Map();
        this.users = new Map();
        this.messages = new Map();
        this.formatState = {
            bold: false,
            italic: false
        };
        
        this.initializeDefaultRooms();
        this.setupEventListeners();
    }

    // Initialize default chat rooms
    initializeDefaultRooms() {
        const defaultRooms = [
            {
                id: 'general',
                name: 'General',
                description: 'General discussion for everyone',
                users: new Set()
            },
            {
                id: 'tech',
                name: 'Technology',
                description: 'Discuss the latest in tech',
                users: new Set()
            },
            {
                id: 'random',
                name: 'Random',
                description: 'Random conversations and fun',
                users: new Set()
            }
        ];

        defaultRooms.forEach(room => {
            this.rooms.set(room.id, room);
            this.messages.set(room.id, []);
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Message form
        document.getElementById('messageForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.sendMessage();
        });

        // Create room button
        document.getElementById('createRoomBtn').addEventListener('click', () => {
            this.showCreateRoomModal();
        });

        // Create room form
        document.getElementById('createRoomForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createRoom();
        });

        // Leave room button
        document.getElementById('leaveRoomBtn').addEventListener('click', () => {
            this.leaveRoom();
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Modal close
        document.querySelector('.close').addEventListener('click', () => {
            this.hideCreateRoomModal();
        });

        // Format buttons
        document.querySelectorAll('.format-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.toggleFormat(btn.dataset.format);
            });
        });

        // Message input for real-time features
        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
    }

    // Handle user login
    handleLogin() {
        const username = document.getElementById('usernameInput').value.trim();
        
        if (!username) {
            alert('Please enter a username');
            return;
        }

        // Check if username is already taken
        if (Array.from(this.users.values()).some(user => user.name === username)) {
            alert('Username is already taken. Please choose another one.');
            return;
        }

        // Create user
        const userId = 'user_' + Date.now();
        this.currentUser = {
            id: userId,
            name: username,
            joinTime: new Date()
        };

        this.users.set(userId, this.currentUser);

        // Show chat interface
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('chatInterface').classList.remove('hidden');

        // Update UI
        this.updateUserInfo();
        this.updateRoomsList();
        this.updateUsersList();

        // Auto-join general room
        this.joinRoom('general');
    }

    // Update user info display
    updateUserInfo() {
        document.getElementById('currentUsername').textContent = this.currentUser.name;
        document.getElementById('userInitial').textContent = this.currentUser.name.charAt(0).toUpperCase();
    }

    // Update rooms list
    updateRoomsList() {
        const roomsList = document.getElementById('roomsList');
        roomsList.innerHTML = '';

        this.rooms.forEach((room, roomId) => {
            const roomElement = document.createElement('div');
            roomElement.className = 'room-item';
            roomElement.dataset.roomId = roomId;
            
            if (this.currentRoom && this.currentRoom.id === roomId) {
                roomElement.classList.add('active');
            }

            roomElement.innerHTML = `
                <div class="room-name">${room.name}</div>
                <div class="room-description">${room.description}</div>
                <div class="room-users">${room.users.size} users</div>
            `;

            roomElement.addEventListener('click', () => {
                this.joinRoom(roomId);
            });

            roomsList.appendChild(roomElement);
        });
    }

    // Update online users list
    updateUsersList() {
        const usersList = document.getElementById('usersList');
        usersList.innerHTML = '';

        this.users.forEach(user => {
            const userElement = document.createElement('div');
            userElement.className = 'user-item';
            userElement.innerHTML = `
                <div class="user-status"></div>
                <span>${user.name}</span>
            `;
            usersList.appendChild(userElement);
        });
    }

    // Join a chat room
    joinRoom(roomId) {
        const room = this.rooms.get(roomId);
        if (!room) return;

        // Leave current room if any
        if (this.currentRoom) {
            this.currentRoom.users.delete(this.currentUser.id);
        }

        // Join new room
        room.users.add(this.currentUser.id);
        this.currentRoom = room;

        // Update UI
        document.getElementById('currentRoomName').textContent = room.name;
        document.getElementById('messageInputArea').classList.remove('hidden');
        document.getElementById('leaveRoomBtn').classList.remove('hidden');
        document.getElementById('messageInput').disabled = false;
        document.getElementById('sendBtn').disabled = false;

        // Load and display messages
        this.displayMessages();
        this.updateRoomsList();

        // Add join message
        this.addSystemMessage(`${this.currentUser.name} joined the room`);

        // Focus message input
        document.getElementById('messageInput').focus();
    }

    // Leave current room
    leaveRoom() {
        if (!this.currentRoom) return;

        // Add leave message
        this.addSystemMessage(`${this.currentUser.name} left the room`);

        // Remove user from room
        this.currentRoom.users.delete(this.currentUser.id);
        this.currentRoom = null;

        // Update UI
        document.getElementById('currentRoomName').textContent = 'Select a room to start chatting';
        document.getElementById('messageInputArea').classList.add('hidden');
        document.getElementById('leaveRoomBtn').classList.add('hidden');
        document.getElementById('messageInput').disabled = true;
        document.getElementById('sendBtn').disabled = true;

        // Clear messages display
        const messagesContainer = document.getElementById('messagesContainer');
        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <h3>Welcome to ChatApp!</h3>
                <p>Select a room from the sidebar to start chatting with other users.</p>
            </div>
        `;

        this.updateRoomsList();
    }

    // Send a message
    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const messageText = messageInput.value.trim();

        if (!messageText || !this.currentRoom) return;

        // Apply formatting
        let formattedText = messageText;
        if (this.formatState.bold) {
            formattedText = `<strong>${formattedText}</strong>`;
        }
        if (this.formatState.italic) {
            formattedText = `<em>${formattedText}</em>`;
        }

        // Convert URLs to links
        formattedText = this.convertUrlsToLinks(formattedText);

        // Create message object
        const message = {
            id: 'msg_' + Date.now(),
            userId: this.currentUser.id,
            username: this.currentUser.name,
            content: formattedText,
            timestamp: new Date(),
            roomId: this.currentRoom.id
        };

        // Add message to room
        const roomMessages = this.messages.get(this.currentRoom.id);
        roomMessages.push(message);

        // Display message
        this.displayMessage(message);

        // Clear input and reset formatting
        messageInput.value = '';
        this.resetFormatting();

        // Scroll to bottom
        this.scrollToBottom();

        // Simulate other users' responses (for demo purposes)
        setTimeout(() => {
            this.simulateResponse();
        }, 1000 + Math.random() * 2000);
    }

    // Display all messages for current room
    displayMessages() {
        const messagesContainer = document.getElementById('messagesContainer');
        messagesContainer.innerHTML = '';

        if (!this.currentRoom) return;

        const roomMessages = this.messages.get(this.currentRoom.id);
        roomMessages.forEach(message => {
            this.displayMessage(message);
        });

        this.scrollToBottom();
    }

    // Display a single message
    displayMessage(message) {
        const messagesContainer = document.getElementById('messagesContainer');
        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        
        if (message.userId === this.currentUser.id) {
            messageElement.classList.add('own');
        }

        const timeString = message.timestamp.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        messageElement.innerHTML = `
            <div class="message-header">
                <span class="message-author">${message.username}</span>
                <span class="message-time">${timeString}</span>
            </div>
            <div class="message-bubble">
                <div class="message-content">${message.content}</div>
            </div>
        `;

        messagesContainer.appendChild(messageElement);
    }

    // Add system message
    addSystemMessage(text) {
        if (!this.currentRoom) return;

        const message = {
            id: 'sys_' + Date.now(),
            userId: 'system',
            username: 'System',
            content: text,
            timestamp: new Date(),
            roomId: this.currentRoom.id,
            isSystem: true
        };

        const roomMessages = this.messages.get(this.currentRoom.id);
        roomMessages.push(message);

        const messagesContainer = document.getElementById('messagesContainer');
        const messageElement = document.createElement('div');
        messageElement.className = 'message system';
        messageElement.innerHTML = `
            <div style="text-align: center; color: #6c757d; font-style: italic; margin: 0.5rem 0;">
                ${text}
            </div>
        `;

        messagesContainer.appendChild(messageElement);
        this.scrollToBottom();
    }

    // Enhanced simulation with more realistic responses
    simulateResponse() {
        if (!this.currentRoom || Math.random() > 0.4) return;

        const responses = {
            general: [
                "That's really interesting! 🤔",
                "I totally agree with you on that point.",
                "Thanks for sharing your thoughts!",
                "What's your take on the latest tech news?",
                "Great discussion everyone! 👍",
                "Has anyone tried the new JavaScript framework?",
                "I'm working on a cool project, want to hear about it?",
                "Coffee break anyone? ☕",
                "The weather is amazing today! 🌞",
                "Anyone up for a virtual game night?"
            ],
            tech: [
                "Just deployed my app to production! 🚀",
                "Anyone familiar with Docker containers?",
                "The new React 18 features are amazing!",
                "I'm learning machine learning, any tips?",
                "Cloud computing is the future! ☁️",
                "Just fixed a nasty bug in my code 🐛",
                "TypeScript vs JavaScript - what's your preference?",
                "AI is changing everything we know about coding",
                "Microservices architecture is so powerful",
                "DevOps practices have improved my workflow"
            ],
            random: [
                "Just finished watching an amazing movie! 🎬",
                "Anyone else love pizza as much as I do? 🍕",
                "Planning a weekend hiking trip 🥾",
                "Music recommendations anyone? 🎵",
                "Just adopted a cute puppy! 🐶",
                "Gaming session tonight, who's in? 🎮",
                "Trying out a new recipe today 👨‍🍳",
                "Book club meeting tomorrow! 📚",
                "Yoga class was intense today 🧘‍♀️",
                "Photography walk in the park 📸"
            ]
        };

        const botUsers = [
            { name: 'Alex Chen', avatar: '👨‍💻' },
            { name: 'Sarah Kim', avatar: '👩‍🔬' },
            { name: 'Mike Johnson', avatar: '👨‍🎨' },
            { name: 'Emma Wilson', avatar: '👩‍💼' },
            { name: 'David Brown', avatar: '👨‍🏫' },
            { name: 'Lisa Garcia', avatar: '👩‍⚕️' }
        ];

        const randomUser = botUsers[Math.floor(Math.random() * botUsers.length)];
        const roomResponses = responses[this.currentRoom.id] || responses.general;
        const randomResponse = roomResponses[Math.floor(Math.random() * roomResponses.length)];

        const message = {
            id: 'bot_' + Date.now(),
            userId: 'bot_' + randomUser,
            username: randomUser,
            content: randomResponse,
            timestamp: new Date(),
            roomId: this.currentRoom.id
        };

        const roomMessages = this.messages.get(this.currentRoom.id);
        roomMessages.push(message);
        this.displayMessage(message);
        this.scrollToBottom();
    }

    // Convert URLs to clickable links
    convertUrlsToLinks(text) {
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        return text.replace(urlRegex, '<a href="$1" target="_blank">$1</a>');
    }

    // Toggle text formatting
    toggleFormat(format) {
        const btn = document.querySelector(`[data-format="${format}"]`);
        
        if (format === 'link') {
            this.insertLink();
            return;
        }

        this.formatState[format] = !this.formatState[format];
        btn.classList.toggle('active', this.formatState[format]);
    }

    // Insert link
    insertLink() {
        const url = prompt('Enter URL:');
        if (url) {
            const messageInput = document.getElementById('messageInput');
            const linkText = prompt('Enter link text:', url);
            const link = `<a href="${url}" target="_blank">${linkText || url}</a>`;
            messageInput.value += link;
        }
    }

    // Reset formatting
    resetFormatting() {
        this.formatState.bold = false;
        this.formatState.italic = false;
        document.querySelectorAll('.format-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    }

    // Show create room modal
    showCreateRoomModal() {
        document.getElementById('createRoomModal').style.display = 'block';
    }

    // Hide create room modal
    hideCreateRoomModal() {
        document.getElementById('createRoomModal').style.display = 'none';
        document.getElementById('createRoomForm').reset();
    }

    // Create new room
    createRoom() {
        const roomName = document.getElementById('roomNameInput').value.trim();
        const roomDesc = document.getElementById('roomDescInput').value.trim();

        if (!roomName) {
            alert('Please enter a room name');
            return;
        }

        // Check if room name already exists
        const existingRoom = Array.from(this.rooms.values()).find(room => 
            room.name.toLowerCase() === roomName.toLowerCase()
        );

        if (existingRoom) {
            alert('A room with this name already exists');
            return;
        }

        // Create new room
        const roomId = 'room_' + Date.now();
        const newRoom = {
            id: roomId,
            name: roomName,
            description: roomDesc || 'Custom room',
            users: new Set(),
            creator: this.currentUser.id
        };

        this.rooms.set(roomId, newRoom);
        this.messages.set(roomId, []);

        // Update UI
        this.updateRoomsList();
        this.hideCreateRoomModal();

        // Auto-join the new room
        this.joinRoom(roomId);
    }

    // Scroll messages to bottom
    scrollToBottom() {
        const messagesContainer = document.getElementById('messagesContainer');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Logout user
    logout() {
        if (confirm('Are you sure you want to logout?')) {
            // Leave current room
            if (this.currentRoom) {
                this.leaveRoom();
            }

            // Remove user
            this.users.delete(this.currentUser.id);
            this.currentUser = null;

            // Show login screen
            document.getElementById('chatInterface').classList.add('hidden');
            document.getElementById('loginScreen').classList.remove('hidden');

            // Reset form
            document.getElementById('loginForm').reset();
        }
    }
}

// Initialize the chat application
document.addEventListener('DOMContentLoaded', () => {
    new ChatApp();
});

// Handle window close/refresh
window.addEventListener('beforeunload', (e) => {
    if (window.chatApp && window.chatApp.currentUser) {
        e.preventDefault();
        e.returnValue = '';
    }
});