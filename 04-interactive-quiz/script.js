// Interactive Quiz Application
class InteractiveQuiz {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.difficulty = 'easy';
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        
        this.initializeElements();
        this.loadQuestions();
        this.bindEvents();
    }

    initializeElements() {
        // Screens
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultsScreen = document.getElementById('resultsScreen');
        this.reviewScreen = document.getElementById('reviewScreen');
        
        // Welcome screen elements
        this.startQuizBtn = document.getElementById('startQuizBtn');
        this.difficultyBtns = document.querySelectorAll('.difficulty-btn');
        
        // Quiz screen elements
        this.questionNumber = document.getElementById('questionNumber');
        this.totalQuestions = document.getElementById('totalQuestions');
        this.timer = document.getElementById('timer');
        this.currentScore = document.getElementById('currentScore');
        this.progressFill = document.getElementById('progressFill');
        this.questionCategory = document.getElementById('questionCategory');
        this.questionDifficulty = document.getElementById('questionDifficulty');
        this.questionText = document.getElementById('questionText');
        this.questionImage = document.getElementById('questionImage');
        this.answersContainer = document.getElementById('answersContainer');
        this.hintBtn = document.getElementById('hintBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.hintContainer = document.getElementById('hintContainer');
        this.hintText = document.getElementById('hintText');
        
        // Results screen elements
        this.scorePercentage = document.getElementById('scorePercentage');
        this.resultsTitle = document.getElementById('resultsTitle');
        this.finalScore = document.getElementById('finalScore');
        this.correctAnswers = document.getElementById('correctAnswers');
        this.totalTime = document.getElementById('totalTime');
        this.performanceMessage = document.getElementById('performanceMessage');
        this.reviewBtn = document.getElementById('reviewBtn');
        this.retakeBtn = document.getElementById('retakeBtn');
        this.shareBtn = document.getElementById('shareBtn');
        
        // Review screen elements
        this.backToResultsBtn = document.getElementById('backToResultsBtn');
        this.reviewContainer = document.getElementById('reviewContainer');
        
        // Modal elements
        this.shareModal = document.getElementById('shareModal');
        this.shareScore = document.getElementById('shareScore');
        this.closeModal = document.querySelector('.close');
        this.shareBtns = document.querySelectorAll('.share-btn-social');
    }

    loadQuestions() {
        this.allQuestions = {
            easy: [
                {
                    category: "General Knowledge",
                    difficulty: "Easy",
                    question: "What is the capital of France?",
                    options: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2,
                    hint: "It's known as the City of Light and home to the Eiffel Tower.",
                    image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=200&fit=crop",
                    explanation: "Paris has been the capital of France since 508 AD and is famous for landmarks like the Eiffel Tower, Louvre Museum, and Notre-Dame Cathedral."
                },
                {
                    category: "Science",
                    difficulty: "Easy",
                    question: "How many legs does a spider have?",
                    options: ["6", "8", "10", "12"],
                    correct: 1,
                    hint: "Think about the word 'octopus' - it has a similar number pattern.",
                    image: "https://images.unsplash.com/photo-1577023311546-cdc07a8454d9?w=400&h=200&fit=crop"
                },
                {
                    category: "Geography",
                    difficulty: "Easy",
                    question: "Which is the largest ocean on Earth?",
                    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                    correct: 3,
                    hint: "It's named after the word meaning 'peaceful'.",
                    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&h=200&fit=crop"
                },
                {
                    category: "History",
                    difficulty: "Easy",
                    question: "In which year did World War II end?",
                    options: ["1944", "1945", "1946", "1947"],
                    correct: 1,
                    hint: "It ended the same year the atomic bombs were dropped on Japan.",
                    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=200&fit=crop"
                },
                {
                    category: "Sports",
                    difficulty: "Easy",
                    question: "How many players are there in a basketball team on the court?",
                    options: ["4", "5", "6", "7"],
                    correct: 1,
                    hint: "It's the same number as fingers on one hand.",
                    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=200&fit=crop"
                },
                {
                    category: "Literature",
                    difficulty: "Easy",
                    question: "Who wrote 'Romeo and Juliet'?",
                    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                    correct: 1,
                    hint: "This English playwright is often called the Bard.",
                    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop"
                },
                {
                    category: "Science",
                    difficulty: "Easy",
                    question: "What gas do plants absorb from the atmosphere?",
                    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                    correct: 2,
                    hint: "It's what humans exhale and plants need for photosynthesis.",
                    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=200&fit=crop"
                },
                {
                    category: "Geography",
                    difficulty: "Easy",
                    question: "Which continent is known as the 'Dark Continent'?",
                    options: ["Asia", "Africa", "South America", "Australia"],
                    correct: 1,
                    hint: "It's the second-largest continent and birthplace of humanity.",
                    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=200&fit=crop"
                },
                {
                    category: "Technology",
                    difficulty: "Easy",
                    question: "What does 'WWW' stand for?",
                    options: ["World Wide Web", "World Wide Wait", "World War Won", "World Wide Wire"],
                    correct: 0,
                    hint: "It's the system of interlinked hypertext documents accessed via the Internet.",
                    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop"
                },
                {
                    category: "Arts",
                    difficulty: "Easy",
                    question: "Which artist painted the Mona Lisa?",
                    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2,
                    hint: "This Renaissance master was also an inventor and scientist.",
                    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=200&fit=crop"
                }
            ],
            medium: [
                {
                    category: "Science",
                    difficulty: "Medium",
                    question: "What is the chemical symbol for gold?",
                    options: ["Go", "Gd", "Au", "Ag"],
                    correct: 2,
                    hint: "It comes from the Latin word 'aurum'.",
                    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&h=200&fit=crop"
                },
                {
                    category: "History",
                    difficulty: "Medium",
                    question: "Which empire was ruled by Julius Caesar?",
                    options: ["Greek Empire", "Roman Empire", "Byzantine Empire", "Ottoman Empire"],
                    correct: 1,
                    hint: "This empire's capital was on seven hills.",
                    image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=200&fit=crop"
                },
                {
                    category: "Geography",
                    difficulty: "Medium",
                    question: "What is the longest river in the world?",
                    options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
                    correct: 1,
                    hint: "It flows through Egypt and several other African countries.",
                    image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=200&fit=crop"
                },
                {
                    category: "Literature",
                    difficulty: "Medium",
                    question: "Who wrote '1984'?",
                    options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Kurt Vonnegut"],
                    correct: 1,
                    hint: "This author also wrote 'Animal Farm'.",
                    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop"
                },
                {
                    category: "Science",
                    difficulty: "Medium",
                    question: "How many chambers does a human heart have?",
                    options: ["2", "3", "4", "5"],
                    correct: 2,
                    hint: "It's the same number as seasons in a year.",
                    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop"
                },
                {
                    category: "Technology",
                    difficulty: "Medium",
                    question: "What does 'CPU' stand for?",
                    options: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"],
                    correct: 0,
                    hint: "It's often called the 'brain' of the computer.",
                    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=200&fit=crop"
                },
                {
                    category: "Arts",
                    difficulty: "Medium",
                    question: "Which period came before the Renaissance?",
                    options: ["Baroque", "Medieval", "Classical", "Romantic"],
                    correct: 1,
                    hint: "It's also known as the Middle Ages.",
                    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop"
                },
                {
                    category: "Sports",
                    difficulty: "Medium",
                    question: "In which sport would you perform a slam dunk?",
                    options: ["Volleyball", "Tennis", "Basketball", "Baseball"],
                    correct: 2,
                    hint: "Michael Jordan was famous for this move.",
                    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=200&fit=crop"
                },
                {
                    category: "Geography",
                    difficulty: "Medium",
                    question: "Which mountain range contains Mount Everest?",
                    options: ["Andes", "Rocky Mountains", "Alps", "Himalayas"],
                    correct: 3,
                    hint: "This range is located between India and Tibet.",
                    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop"
                },
                {
                    category: "History",
                    difficulty: "Medium",
                    question: "Who was the first person to walk on the moon?",
                    options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
                    correct: 1,
                    hint: "He said 'That's one small step for man, one giant leap for mankind.'",
                    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=200&fit=crop"
                }
            ],
            hard: [
                {
                    category: "Science",
                    difficulty: "Hard",
                    question: "What is the most abundant gas in Earth's atmosphere?",
                    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                    correct: 2,
                    hint: "It makes up about 78% of the atmosphere.",
                    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&h=200&fit=crop"
                },
                {
                    category: "History",
                    difficulty: "Hard",
                    question: "Which ancient wonder of the world was located in Alexandria?",
                    options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis"],
                    correct: 2,
                    hint: "It was a tall structure that helped ships navigate.",
                    image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=200&fit=crop"
                },
                {
                    category: "Literature",
                    difficulty: "Hard",
                    question: "Who wrote 'One Hundred Years of Solitude'?",
                    options: ["Jorge Luis Borges", "Gabriel García Márquez", "Mario Vargas Llosa", "Pablo Neruda"],
                    correct: 1,
                    hint: "This Colombian author won the Nobel Prize in Literature.",
                    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop"
                },
                {
                    category: "Science",
                    difficulty: "Hard",
                    question: "What is the speed of light in a vacuum?",
                    options: ["299,792,458 m/s", "300,000,000 m/s", "299,000,000 m/s", "301,000,000 m/s"],
                    correct: 0,
                    hint: "It's approximately 300 million meters per second.",
                    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=200&fit=crop"
                },
                {
                    category: "Geography",
                    difficulty: "Hard",
                    question: "What is the smallest country in the world?",
                    options: ["Monaco", "Nauru", "Vatican City", "San Marino"],
                    correct: 2,
                    hint: "It's located entirely within Rome, Italy.",
                    image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=400&h=200&fit=crop"
                },
                {
                    category: "Arts",
                    difficulty: "Hard",
                    question: "Which composer wrote 'The Four Seasons'?",
                    options: ["Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Antonio Vivaldi", "Ludwig van Beethoven"],
                    correct: 2,
                    hint: "This Italian Baroque composer was known as 'The Red Priest'.",
                    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop"
                },
                {
                    category: "Technology",
                    difficulty: "Hard",
                    question: "What does 'HTTP' stand for?",
                    options: ["HyperText Transfer Protocol", "HyperText Transport Protocol", "HyperText Transmission Protocol", "HyperText Transfer Process"],
                    correct: 0,
                    hint: "It's the foundation of data communication on the World Wide Web.",
                    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop"
                },
                {
                    category: "History",
                    difficulty: "Hard",
                    question: "In which year did the Berlin Wall fall?",
                    options: ["1987", "1988", "1989", "1990"],
                    correct: 2,
                    hint: "It happened the same year as the Tiananmen Square protests.",
                    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=200&fit=crop"
                },
                {
                    category: "Science",
                    difficulty: "Hard",
                    question: "What is the hardest natural substance on Earth?",
                    options: ["Quartz", "Diamond", "Graphite", "Titanium"],
                    correct: 1,
                    hint: "It's often used in engagement rings and cutting tools.",
                    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&h=200&fit=crop"
                },
                {
                    category: "Geography",
                    difficulty: "Hard",
                    question: "Which desert is the largest in the world?",
                    options: ["Sahara Desert", "Gobi Desert", "Antarctica", "Arabian Desert"],
                    correct: 2,
                    hint: "It's not hot - it's actually the coldest place on Earth.",
                    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop"
                }
            ]
        };
    }

    bindEvents() {
        // Difficulty selection
        this.difficultyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.difficultyBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.difficulty = btn.dataset.difficulty;
            });
        });

        // Start quiz
        this.startQuizBtn.addEventListener('click', () => this.startQuiz());

        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());

        // Hint button
        this.hintBtn.addEventListener('click', () => this.showHint());

        // Results buttons
        this.reviewBtn.addEventListener('click', () => this.showReview());
        this.retakeBtn.addEventListener('click', () => this.retakeQuiz());
        this.shareBtn.addEventListener('click', () => this.showShareModal());

        // Review button
        this.backToResultsBtn.addEventListener('click', () => this.showResults());

        // Modal events
        this.closeModal.addEventListener('click', () => this.hideShareModal());
        window.addEventListener('click', (e) => {
            if (e.target === this.shareModal) {
                this.hideShareModal();
            }
        });

        // Share buttons
        this.shareBtns.forEach(btn => {
            btn.addEventListener('click', () => this.shareResults(btn.dataset.platform));
        });
    }

    startQuiz() {
        this.questions = [...this.allQuestions[this.difficulty]];
        this.shuffleArray(this.questions);
        this.questions = this.questions.slice(0, 10); // Take only 10 questions
        
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.startTime = new Date();
        
        this.totalQuestions.textContent = this.questions.length;
        this.updateScore();
        this.startTimer();
        
        this.showScreen('quiz');
        this.displayQuestion();
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        
        // Update question info
        this.questionNumber.textContent = this.currentQuestionIndex + 1;
        this.questionCategory.textContent = question.category;
        this.questionDifficulty.textContent = question.difficulty;
        this.questionText.textContent = question.question;
        
        // Update progress bar
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
        
        // Show/hide image
        if (question.image) {
            this.questionImage.src = question.image;
            this.questionImage.classList.remove('hidden');
        } else {
            this.questionImage.classList.add('hidden');
        }
        
        // Display answer options
        this.answersContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const answerDiv = document.createElement('div');
            answerDiv.className = 'answer-option';
            answerDiv.dataset.index = index;
            
            const userAnswer = this.userAnswers[this.currentQuestionIndex];
            if (userAnswer !== undefined && userAnswer === index) {
                answerDiv.classList.add('selected');
            }
            
            answerDiv.innerHTML = `
                <div class="answer-letter">${String.fromCharCode(65 + index)}</div>
                <div class="answer-text">${option}</div>
            `;
            
            answerDiv.addEventListener('click', () => this.selectAnswer(index));
            this.answersContainer.appendChild(answerDiv);
        });
        
        // Update navigation buttons
        this.prevBtn.disabled = this.currentQuestionIndex === 0;
        this.nextBtn.disabled = this.userAnswers[this.currentQuestionIndex] === undefined;
        
        // Hide hint
        this.hintContainer.classList.add('hidden');
    }

    selectAnswer(answerIndex) {
        // Remove previous selection
        this.answersContainer.querySelectorAll('.answer-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selection to clicked option
        const selectedOption = this.answersContainer.querySelector(`[data-index="${answerIndex}"]`);
        selectedOption.classList.add('selected');
        
        // Store user answer
        this.userAnswers[this.currentQuestionIndex] = answerIndex;
        
        // Update score if correct
        const question = this.questions[this.currentQuestionIndex];
        if (answerIndex === question.correct) {
            if (this.userAnswers[this.currentQuestionIndex] !== answerIndex) {
                this.score += 10;
                this.updateScore();
            }
        }
        
        // Enable next button
        this.nextBtn.disabled = false;
        
        // Auto-advance after a short delay
        setTimeout(() => {
            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.nextQuestion();
            } else {
                this.finishQuiz();
            }
        }, 1000);
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }

    showHint() {
        const question = this.questions[this.currentQuestionIndex];
        this.hintText.textContent = question.hint;
        this.hintContainer.classList.remove('hidden');
    }

    finishQuiz() {
        this.endTime = new Date();
        this.stopTimer();
        this.calculateFinalScore();
        this.showResults();
    }

    calculateFinalScore() {
        this.score = 0;
        let correctCount = 0;
        
        this.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correct) {
                this.score += 10;
                correctCount++;
            }
        });
        
        this.correctAnswersCount = correctCount;
    }

    showResults() {
        const percentage = Math.round((this.correctAnswersCount / this.questions.length) * 100);
        const timeTaken = this.formatTime(Math.floor((this.endTime - this.startTime) / 1000));
        
        this.scorePercentage.textContent = `${percentage}%`;
        this.finalScore.textContent = this.score;
        this.correctAnswers.textContent = this.correctAnswersCount;
        this.totalTime.textContent = timeTaken;
        
        // Performance message
        let message = '';
        let title = '';
        
        if (percentage >= 90) {
            title = '🏆 Outstanding!';
            message = 'Excellent work! You have mastered this topic. You\'re a quiz champion!';
        } else if (percentage >= 80) {
            title = '🎉 Great Job!';
            message = 'Very good performance! You have a solid understanding of the material.';
        } else if (percentage >= 70) {
            title = '👍 Good Work!';
            message = 'Good job! You\'re on the right track. A little more study and you\'ll be excellent.';
        } else if (percentage >= 60) {
            title = '📚 Keep Learning!';
            message = 'Not bad! You have some knowledge, but there\'s room for improvement.';
        } else {
            title = '💪 Keep Trying!';
            message = 'Don\'t give up! Learning takes time. Review the material and try again.';
        }
        
        this.resultsTitle.textContent = title;
        this.performanceMessage.textContent = message;
        
        this.showScreen('results');
    }

    showReview() {
        this.reviewContainer.innerHTML = '';
        
        this.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            
            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
            
            reviewItem.innerHTML = `
                <div class="review-question">
                    ${index + 1}. ${question.question}
                </div>
                <div class="review-answers">
                    <div class="review-answer user-answer ${isCorrect ? '' : 'user-incorrect'}">
                        Your answer: ${userAnswer !== undefined ? question.options[userAnswer] : 'No answer'}
                    </div>
                    <div class="review-answer correct-answer">
                        Correct answer: ${question.options[question.correct]}
                    </div>
                </div>
            `;
            
            this.reviewContainer.appendChild(reviewItem);
        });
        
        this.showScreen('review');
    }

    retakeQuiz() {
        this.showScreen('welcome');
    }

    showShareModal() {
        this.shareScore.textContent = this.score;
        this.shareModal.style.display = 'block';
    }

    hideShareModal() {
        this.shareModal.style.display = 'none';
    }

    shareResults(platform) {
        const text = `I just scored ${this.score} points on the Interactive Quiz! 🎉 Think you can beat my score? Try it yourself!`;
        const url = window.location.href;
        
        switch (platform) {
            case 'facebook':
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank');
                break;
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
                break;
            case 'linkedin':
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
                break;
            case 'copy':
                navigator.clipboard.writeText(`${text} ${url}`).then(() => {
                    alert('Results copied to clipboard!');
                });
                break;
        }
        
        this.hideShareModal();
    }

    startTimer() {
        this.timerSeconds = 0;
        this.timerInterval = setInterval(() => {
            this.timerSeconds++;
            this.timer.textContent = this.formatTime(this.timerSeconds);
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    updateScore() {
        this.currentScore.textContent = this.score;
    }

    showScreen(screenName) {
        // Hide all screens
        this.welcomeScreen.classList.add('hidden');
        this.quizScreen.classList.add('hidden');
        this.resultsScreen.classList.add('hidden');
        this.reviewScreen.classList.add('hidden');
        
        // Show selected screen
        switch (screenName) {
            case 'welcome':
                this.welcomeScreen.classList.remove('hidden');
                break;
            case 'quiz':
                this.quizScreen.classList.remove('hidden');
                break;
            case 'results':
                this.resultsScreen.classList.remove('hidden');
                break;
            case 'review':
                this.reviewScreen.classList.remove('hidden');
                break;
        }
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new InteractiveQuiz();
});