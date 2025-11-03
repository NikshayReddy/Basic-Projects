# Interactive Quiz

A comprehensive quiz application built with HTML, CSS, and JavaScript featuring multiple difficulty levels, various question types, and detailed result analysis.

## Features

- **Multiple Difficulty Levels**: Easy, Medium, and Hard questions
- **Diverse Question Categories**:
  - General Knowledge
  - Science & Technology
  - History & Culture
  - Arts & Literature
  - Sports & Entertainment
- **Interactive Elements**:
  - Progress tracking with visual progress bar
  - Timer functionality
  - Hint system for challenging questions
  - Score calculation and performance analysis
- **Comprehensive Results**:
  - Detailed score breakdown
  - Performance evaluation
  - Answer review with explanations
  - Social sharing capabilities
- **Responsive Design**: Optimized for all device sizes

## Technologies Used

- **HTML5**: Semantic structure for quiz interface
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript**: Quiz logic, scoring system, and user interaction
- **Local Storage**: Save progress and high scores

## File Structure

```
04-interactive-quiz/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript quiz functionality
└── README.md           # Project documentation
```

## Key Components

### Welcome Screen
- Quiz introduction and rules
- Difficulty level selection
- Category overview
- Start quiz button

### Quiz Interface
- **Header**: Question counter, timer, and current score
- **Progress Bar**: Visual indication of quiz completion
- **Question Display**: 
  - Question text with category and difficulty tags
  - Multiple choice answers
  - Optional question images
- **Navigation**: Previous/Next buttons and hint system
- **Hint System**: Contextual hints for difficult questions

### Results Screen
- **Score Circle**: Visual percentage display
- **Performance Stats**: 
  - Total points earned
  - Correct answers count
  - Time taken
  - Performance rating
- **Action Buttons**: Review answers, retake quiz, share results

### Review Screen
- Detailed answer breakdown
- Correct/incorrect answer highlighting
- Explanations for each question
- Performance insights

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Select your preferred difficulty level
4. Click "Start Quiz" to begin

## How to Use

1. **Select Difficulty**: Choose Easy, Medium, or Hard on the welcome screen
2. **Answer Questions**: Click on your chosen answer for each question
3. **Use Hints**: Click the hint button if you need help (optional)
4. **Navigate**: Use Previous/Next buttons to review answers
5. **Complete Quiz**: Finish all questions to see your results
6. **Review Answers**: Check your performance and learn from mistakes
7. **Share Results**: Share your score on social media

## Scoring System

- **Points per Question**: 10 points for each correct answer
- **Time Bonus**: Additional points for quick answers
- **Difficulty Multiplier**: 
  - Easy: 1x points
  - Medium: 1.5x points
  - Hard: 2x points
- **Performance Ratings**:
  - 90-100%: Excellent! 🏆
  - 80-89%: Great job! 🌟
  - 70-79%: Good work! 👍
  - 60-69%: Not bad! 📚
  - Below 60%: Keep practicing! 💪

## Question Structure

Each question includes:
- Question text
- Category classification
- Difficulty level
- Multiple choice options (4 options)
- Correct answer
- Explanation
- Optional hint
- Optional image

## Customization

### Adding New Questions
Modify the questions array in `script.js`:

```javascript
{
    id: 1,
    category: "Science",
    difficulty: "medium",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correct: 2,
    explanation: "Au comes from the Latin word 'aurum' meaning gold.",
    hint: "Think about the Latin name for gold."
}
```

### Styling Customization
- Update colors and themes in `styles.css`
- Modify animations and transitions
- Customize modal appearances
- Change typography and spacing

### Feature Extensions
- Add new question categories
- Implement different question types (true/false, fill-in-the-blank)
- Create custom difficulty algorithms
- Add multiplayer functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Efficient DOM manipulation
- Smooth animations and transitions
- Responsive image loading
- Local storage for persistence

## Future Enhancements

- User accounts and progress tracking
- Leaderboards and competitions
- Custom quiz creation tools
- Advanced analytics and insights
- Offline functionality
- Audio and video question support
- Adaptive difficulty based on performance
- Integration with educational platforms