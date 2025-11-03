# Memory Card Game

A classic memory card matching game built with HTML, CSS, and JavaScript featuring multiple difficulty levels, scoring system, and engaging animations.

## Features

- **Multiple Difficulty Levels**:
  - Easy: 4x4 grid (16 cards, 8 pairs)
  - Medium: 4x6 grid (24 cards, 12 pairs)
  - Hard: 6x6 grid (36 cards, 18 pairs)
- **Game Mechanics**:
  - Card flip animations
  - Match detection and validation
  - Move counter and timer
  - Score calculation based on performance
- **Interactive Controls**:
  - New game functionality
  - Pause/resume capability
  - Difficulty selection
  - Game statistics tracking
- **Visual Feedback**:
  - Smooth card flip animations
  - Match highlighting
  - Progress indicators
  - Celebration effects on completion

## Technologies Used

- **HTML5**: Semantic game structure
- **CSS3**: Advanced animations, transitions, and responsive design
- **JavaScript**: Game logic, state management, and user interaction
- **CSS Grid/Flexbox**: Responsive card layout system

## File Structure

```
05-memory-card-game/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript game logic
└── README.md           # Project documentation
```

## Key Components

### Game Header
- Game title and branding
- Real-time statistics display:
  - Move counter
  - Timer (minutes:seconds)
  - Current score

### Game Controls
- Difficulty selector dropdown
- New Game button for fresh start
- Pause/Resume functionality
- Reset and restart options

### Game Board
- Dynamic grid generation based on difficulty
- Responsive card layout
- Smooth flip animations
- Visual feedback for matches and mismatches

### Modals
- **Game Over Modal**: 
  - Celebration message
  - Final statistics
  - Performance rating
  - Play again and share options
- **Pause Modal**: 
  - Game pause functionality
  - Resume and restart options

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Select your preferred difficulty level
4. Click "New Game" to start playing

## How to Play

1. **Start Game**: Select difficulty and click "New Game"
2. **Flip Cards**: Click on cards to reveal hidden images
3. **Find Matches**: Remember card positions and find matching pairs
4. **Complete Game**: Match all pairs to win
5. **Track Progress**: Monitor moves, time, and score
6. **Improve Performance**: Try to complete with fewer moves for higher scores

## Scoring System

- **Base Points**: 100 points per matched pair
- **Time Bonus**: Extra points for faster completion
- **Move Penalty**: Points deducted for excessive moves
- **Difficulty Multiplier**:
  - Easy: 1x base score
  - Medium: 1.5x base score
  - Hard: 2x base score

### Performance Ratings
- **Excellent**: < 20 moves (Easy), < 30 moves (Medium), < 45 moves (Hard)
- **Great**: < 25 moves (Easy), < 40 moves (Medium), < 60 moves (Hard)
- **Good**: < 35 moves (Easy), < 55 moves (Medium), < 80 moves (Hard)
- **Keep Practicing**: Above thresholds

## Game Features

### Card System
- Unique emoji-based card designs
- Smooth flip animations with 3D effects
- Visual feedback for matched/unmatched pairs
- Responsive card sizing for different screen sizes

### Timer System
- Accurate time tracking
- Pause functionality preserves time
- Display in MM:SS format
- Time-based scoring bonuses

### Move Counter
- Tracks every card flip attempt
- Two cards flipped = one move
- Move-based performance evaluation
- Efficiency scoring system

## Customization

### Card Themes
Modify the card symbols in `script.js`:

```javascript
const cardSymbols = [
    '🎮', '🎯', '🎨', '🎭', '🎪', '🎸',
    '🚀', '🌟', '💎', '🔥', '⚡', '🌈'
];
```

### Difficulty Levels
Add custom difficulty settings:

```javascript
const difficulties = {
    custom: { rows: 5, cols: 4, name: 'Custom (5x4)' }
};
```

### Styling
- Update colors and themes in `styles.css`
- Modify card flip animations
- Customize modal appearances
- Change typography and spacing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Efficient DOM manipulation
- CSS-based animations for smooth performance
- Responsive design for various screen sizes
- Optimized event handling

## Accessibility Features

- Keyboard navigation support
- Screen reader friendly
- High contrast mode compatibility
- Focus indicators for interactive elements

## Future Enhancements

- Sound effects and background music
- Additional card themes and designs
- Multiplayer functionality
- Online leaderboards
- Achievement system
- Custom card upload feature
- Advanced statistics and analytics
- Progressive difficulty adjustment
- Offline gameplay capability