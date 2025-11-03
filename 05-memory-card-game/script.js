// Memory Card Game Application
class MemoryCardGame {
    constructor() {
        this.gameBoard = document.getElementById('gameBoard');
        this.movesCount = document.getElementById('movesCount');
        this.timer = document.getElementById('timer');
        this.score = document.getElementById('score');
        this.difficultySelect = document.getElementById('difficultySelect');
        
        // Game state
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.seconds = 0;
        this.gameTimer = null;
        this.isGameActive = false;
        this.isPaused = false;
        
        // Enhanced card symbols for different difficulties with themes
        this.cardSymbols = {
            easy: {
                animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'],
                fruits: ['🍎', '🍌', '🍊', '🍇', '🍓', '🥝', '🍑', '🥭'],
                space: ['🌟', '🌙', '☀️', '🪐', '🚀', '👽', '🛸', '🌍']
            },
            medium: {
                animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐸'],
                fruits: ['🍎', '🍌', '🍊', '🍇', '🍓', '🥝', '🍑', '🥭', '🍒', '🥥', '🍍', '🥑'],
                space: ['🌟', '🌙', '☀️', '🪐', '🚀', '👽', '🛸', '🌍', '⭐', '🌌', '🛰️', '🌕']
            },
            hard: {
                animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐸', '🐵', '🐔', '🐧', '🐦', '🦆', '🦅'],
                fruits: ['🍎', '🍌', '🍊', '🍇', '🍓', '🥝', '🍑', '🥭', '🍒', '🥥', '🍍', '🥑', '🍉', '🍈', '🫐', '🍋', '🥔', '🌶️'],
                space: ['🌟', '🌙', '☀️', '🪐', '🚀', '👽', '🛸', '🌍', '⭐', '🌌', '🛰️', '🌕', '🌠', '☄️', '🌞', '🌛', '🌜', '🌝']
            }
        };
        
        this.currentTheme = 'animals';
        this.achievements = JSON.parse(localStorage.getItem('memoryGameAchievements')) || [];
        this.bestScores = JSON.parse(localStorage.getItem('memoryGameBestScores')) || {};
        
        this.setupEventListeners();
        this.initializeGame();
    }

    setupEventListeners() {
        // New game button
        document.getElementById('newGameBtn').addEventListener('click', () => {
            this.initializeGame();
        });

        // Pause button
        document.getElementById('pauseBtn').addEventListener('click', () => {
            this.togglePause();
        });

        // Difficulty selector
        this.difficultySelect.addEventListener('change', () => {
            this.initializeGame();
        });

        // Modal buttons
        document.getElementById('playAgainBtn').addEventListener('click', () => {
            this.hideModal('gameOverModal');
            this.initializeGame();
        });

        document.getElementById('shareScoreBtn').addEventListener('click', () => {
            this.shareScore();
        });

        document.getElementById('resumeBtn').addEventListener('click', () => {
            this.togglePause();
        });

        document.getElementById('restartBtn').addEventListener('click', () => {
            this.hideModal('pauseModal');
            this.initializeGame();
        });
    }

    initializeGame() {
        this.resetGameState();
        this.createGameBoard();
        this.updateDisplay();
    }

    resetGameState() {
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.seconds = 0;
        this.isGameActive = false;
        this.isPaused = false;
        
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
            this.gameTimer = null;
        }
        
        this.hideModal('gameOverModal');
        this.hideModal('pauseModal');
    }

    createGameBoard() {
        const difficulty = this.difficultySelect.value;
        const symbols = this.cardSymbols[difficulty][this.currentTheme];
        const boardSize = this.getBoardSize(difficulty);
        const totalCards = boardSize.rows * boardSize.cols;
        const pairsNeeded = totalCards / 2;
        
        // Create pairs of cards
        const gameSymbols = symbols.slice(0, pairsNeeded);
        const cardPairs = [...gameSymbols, ...gameSymbols];
        
        // Shuffle cards
        this.shuffleArray(cardPairs);
        
        // Clear game board
        this.gameBoard.innerHTML = '';
        this.gameBoard.className = `game-board ${difficulty}`;
        
        // Add theme class
        this.gameBoard.classList.add(`theme-${this.currentTheme}`);
        
        // Create card elements with enhanced animations
        cardPairs.forEach((symbol, index) => {
            const card = this.createCard(symbol, index);
            this.cards.push(card);
            
            // Add staggered animation delay
            card.element.style.animationDelay = `${index * 0.05}s`;
            
            this.gameBoard.appendChild(card.element);
        });
        
        // Add entrance animation
        this.gameBoard.classList.add('board-entrance');
        setTimeout(() => {
            this.gameBoard.classList.remove('board-entrance');
        }, 1000);
    }

    createCard(symbol, index) {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.dataset.cardId = index;
        
        cardElement.innerHTML = `
            <div class="card-face card-front">${symbol}</div>
            <div class="card-face card-back"></div>
        `;
        
        const card = {
            element: cardElement,
            symbol: symbol,
            id: index,
            isFlipped: false,
            isMatched: false
        };
        
        cardElement.addEventListener('click', () => {
            this.handleCardClick(card);
        });
        
        return card;
    }

    handleCardClick(card) {
        if (!this.isGameActive && this.moves === 0) {
            this.startGame();
        }
        
        if (this.isPaused || card.isFlipped || card.isMatched || this.flippedCards.length >= 2) {
            return;
        }
        
        this.flipCard(card);
        this.flippedCards.push(card);
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.updateDisplay();
            
            setTimeout(() => {
                this.checkForMatch();
            }, 1000);
        }
    }

    flipCard(card) {
        card.isFlipped = true;
        card.element.classList.add('flipped');
    }

    unflipCard(card) {
        card.isFlipped = false;
        card.element.classList.remove('flipped');
    }

    checkForMatch() {
        const [card1, card2] = this.flippedCards;
        
        if (card1.symbol === card2.symbol) {
            // Match found
            this.markAsMatched(card1);
            this.markAsMatched(card2);
            this.matchedPairs++;
            
            // Add pulse animation
            card1.element.classList.add('pulse');
            card2.element.classList.add('pulse');
            
            setTimeout(() => {
                card1.element.classList.remove('pulse');
                card2.element.classList.remove('pulse');
            }, 500);
            
            if (this.matchedPairs === this.cards.length / 2) {
                this.endGame();
            }
        } else {
            // No match
            this.unflipCard(card1);
            this.unflipCard(card2);
        }
        
        this.flippedCards = [];
        this.updateScore();
    }

    markAsMatched(card) {
        card.isMatched = true;
        card.element.classList.add('matched');
    }

    startGame() {
        this.isGameActive = true;
        this.gameTimer = setInterval(() => {
            if (!this.isPaused) {
                this.seconds++;
                this.updateDisplay();
            }
        }, 1000);
    }

    endGame() {
        this.isGameActive = false;
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
            this.gameTimer = null;
        }
        
        setTimeout(() => {
            this.showGameOverModal();
        }, 500);
    }

    togglePause() {
        if (!this.isGameActive) return;
        
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            this.showModal('pauseModal');
        } else {
            this.hideModal('pauseModal');
        }
    }

    updateDisplay() {
        this.movesCount.textContent = this.moves;
        this.timer.textContent = this.formatTime(this.seconds);
        this.score.textContent = this.calculateScore();
    }

    updateScore() {
        this.score.textContent = this.calculateScore();
    }

    calculateScore() {
        const difficulty = this.difficultySelect.value;
        const baseScore = this.matchedPairs * 100;
        const timeBonus = Math.max(0, 1000 - this.seconds * 2);
        const movesPenalty = this.moves * 5;
        const difficultyMultiplier = { easy: 1, medium: 1.5, hard: 2 }[difficulty];
        
        return Math.max(0, Math.floor((baseScore + timeBonus - movesPenalty) * difficultyMultiplier));
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    getBoardSize(difficulty) {
        const sizes = {
            easy: { rows: 4, cols: 4 },
            medium: { rows: 6, cols: 4 },
            hard: { rows: 6, cols: 6 }
        };
        return sizes[difficulty];
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    showGameOverModal() {
        const finalScore = this.calculateScore();
        const performance = this.getPerformanceRating();
        
        document.getElementById('finalMoves').textContent = this.moves;
        document.getElementById('finalTime').textContent = this.formatTime(this.seconds);
        document.getElementById('finalScore').textContent = finalScore;
        document.getElementById('performance').textContent = performance;
        
        this.showModal('gameOverModal');
    }

    getPerformanceRating() {
        const difficulty = this.difficultySelect.value;
        const totalCards = this.cards.length;
        const optimalMoves = totalCards / 2;
        const moveRatio = this.moves / optimalMoves;
        
        if (moveRatio <= 1.2) return "🏆 Perfect!";
        if (moveRatio <= 1.5) return "⭐ Excellent!";
        if (moveRatio <= 2.0) return "👍 Great!";
        if (moveRatio <= 2.5) return "👌 Good!";
        return "💪 Keep Practicing!";
    }

    shareScore() {
        const finalScore = this.calculateScore();
        const difficulty = this.difficultySelect.value;
        const text = `I just scored ${finalScore} points in Memory Card Game on ${difficulty} difficulty! 🧠🎮 Can you beat my score?`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Memory Card Game Score',
                text: text,
                url: window.location.href
            });
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(`${text} ${window.location.href}`).then(() => {
                alert('Score copied to clipboard!');
            });
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = `${text} ${window.location.href}`;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Score copied to clipboard!');
        }
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MemoryCardGame();
});

// Prevent context menu on cards (optional)
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.memory-card')) {
        e.preventDefault();
    }
});