# Chat Application

A real-time chat application built with HTML, CSS, and JavaScript that simulates a modern messaging platform with multiple chat rooms and user management.

## Features

- **User Authentication**: Simple username-based login system
- **Multiple Chat Rooms**: Create and join different chat rooms
- **Real-time Messaging**: Instant message delivery simulation
- **User Management**: 
  - Online user list
  - User avatars with initials
  - User status indicators
- **Room Management**:
  - Create new chat rooms
  - Join/leave rooms
  - Room descriptions
- **Message Features**:
  - Text formatting options (bold, italic, links)
  - Message timestamps
  - User identification in messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technologies Used

- **HTML5**: Semantic structure for chat interface
- **CSS3**: Modern styling with Flexbox, animations, and responsive design
- **JavaScript**: Real-time chat simulation and user interaction
- **Local Storage**: Persistent user data and chat history

## File Structure

```
02-chat-application/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript chat functionality
└── README.md           # Project documentation
```

## Key Components

### Login System
- Username input validation
- User session management
- Welcome screen with branding

### Chat Interface
- **Sidebar**: 
  - User profile display
  - Chat rooms list
  - Online users list
  - Room creation button
- **Main Chat Area**:
  - Chat header with room info
  - Messages container with scrolling
  - Message input with formatting options
  - Send button with keyboard shortcuts

### Room Management
- Create new rooms with descriptions
- Join/leave room functionality
- Room-specific message history
- Room member management

### Message System
- Real-time message display
- User identification with avatars
- Timestamp for each message
- Message formatting (bold, italic, links)

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Enter a username to join the chat
4. Create or join chat rooms to start messaging

## How to Use

1. **Login**: Enter your desired username
2. **Create Room**: Click the "+" button to create a new chat room
3. **Join Room**: Click on any room in the sidebar to join
4. **Send Messages**: Type in the message input and press Enter or click Send
5. **Format Messages**: Use formatting buttons for bold, italic, or links
6. **Leave Room**: Click "Leave Room" to exit current room

## Customization

- **Styling**: Modify colors and layout in `styles.css`
- **Features**: Add new functionality in `script.js`
- **Rooms**: Pre-populate default rooms by modifying the rooms array
- **User System**: Extend user profiles with additional information

## Simulation Features

This is a client-side simulation that includes:
- Simulated real-time messaging
- Persistent chat history using localStorage
- Multiple user simulation
- Room-based message organization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- WebSocket integration for real real-time messaging
- File sharing capabilities
- Emoji support and reactions
- Private messaging
- User roles and permissions
- Message search functionality
- Push notifications