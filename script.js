
    (function() {

        const QUIZ_DATA = [
            {
                question: "What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Rome"],
                correct: 2      //Paris
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1      // Mars
            },
            {
                question: "Who wrote 'Hamlet'?",
                options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
                correct: 1      // Shakespeare
            },
            {
                question: "What is the largest mammal on Earth?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1      // Blue Whale
            },
            {
                question: "In which year did the Titanic sink?",
                options: ["1905", "1912", "1921", "1898"],
                correct: 1      // 1912
            }
        ];

       
        let currentQuestionIndex = 0;         
        let userAnswers = new Array(QUIZ_DATA.length).fill(null);
        let quizFinished = false;

       
        const elActiveQuiz = document.getElementById('activeQuizSection');
        const elFinalScreen = document.getElementById('finalScreen');
        const elQuestionText = document.getElementById('questionText');
        const elOptionsContainer = document.getElementById('optionsContainer');
        const elNextButton = document.getElementById('nextButton');
        const elQuestionCounter = document.getElementById('questionCounter');
        const elScoreDisplay = document.getElementById('scoreDisplay');
        const elFinalScoreValue = document.getElementById('finalScoreValue');
        const elFinalMessage = document.getElementById('finalMessage');
        const elRestartButton = document.getElementById('restartButton');
        const elCategoryTag = document.getElementById('categoryTag'); // just for fun

       
        function computeScore() {
            let correctCount = 0;
            for (let i = 0; i < QUIZ_DATA.length; i++) {
                if (userAnswers[i] !== null && userAnswers[i] === QUIZ_DATA[i].correct) {
                    correctCount++;
                }
            }
            return correctCount;
        }

    
        function updateProgressAndScore() {
            if (!quizFinished) {
               
                elQuestionCounter.textContent = `question ${currentQuestionIndex + 1} / ${QUIZ_DATA.length}`;
            } else {
                elQuestionCounter.textContent = `quiz completed`;
            }
            const score = computeScore();
            elScoreDisplay.textContent = `⭐ ${score}`;
        }

        
        function renderQuestion() {
            if (quizFinished) return;

            const q = QUIZ_DATA[currentQuestionIndex];
            elQuestionText.textContent = q.question;

            
            let htmlStr = '';
            const letters = ['A', 'B', 'C', 'D'];
            for (let i = 0; i < q.options.length; i++) {
                const isSelected = (userAnswers[currentQuestionIndex] === i);
                const selectedClass = isSelected ? 'selected' : '';
                htmlStr += `
                    <div class="option-item ${selectedClass}" data-opt-index="${i}">
                        <span class="option-prefix">${letters[i]}</span>
                        <span>${q.options[i]}</span>
                    </div>
                `;
            }
            elOptionsContainer.innerHTML = htmlStr;

            document.querySelectorAll('.option-item').forEach(optDiv => {
                optDiv.addEventListener('click', (e) => {
                    if (quizFinished) return; 
                    const idx = parseInt(optDiv.dataset.optIndex, 10);

                    userAnswers[currentQuestionIndex] = idx;
              
                    renderQuestion();
                    updateProgressAndScore(); 
                });
            });

            
            const answerSelected = (userAnswers[currentQuestionIndex] !== null);
            elNextButton.disabled = !answerSelected;
        }


        function goToNext() {
            if (quizFinished) return;

           
            if (currentQuestionIndex < QUIZ_DATA.length - 1) {
                currentQuestionIndex++;
                renderQuestion();
                updateProgressAndScore();
            } else {
                finishQuiz();
            }
        }

        function finishQuiz() {
            quizFinished = true;
            const totalQuestions = QUIZ_DATA.length;
            const correctCount = computeScore();

            elFinalScoreValue.textContent = `${correctCount} / ${totalQuestions}`;

          
            let message = '';
            if (correctCount === totalQuestions) {
                message = '🌟 perfect! absolute legend';
            } else if (correctCount >= totalQuestions * 0.7) {
                message = '👍 great job, you know your stuff';
            } else if (correctCount >= totalQuestions * 0.4) {
                message = '📘 pretty good, keep learning';
            } else {
                message = '🔄 nice try — restart and conquer';
            }
            elFinalMessage.textContent = message;

            
            elActiveQuiz.classList.add('hidden');
            elFinalScreen.classList.remove('hidden');
            
            updateProgressAndScore();
            
            elQuestionCounter.textContent = `quiz finished`;
        }

        function restartQuiz() {

            currentQuestionIndex = 0;
            userAnswers = new Array(QUIZ_DATA.length).fill(null);
            quizFinished = false;


            elActiveQuiz.classList.remove('hidden');
            elFinalScreen.classList.add('hidden');


            renderQuestion();
            updateProgressAndScore();
        }

        function initQuiz() {

            elCategoryTag.textContent = `${QUIZ_DATA.length} topics`;


            elFinalScreen.classList.add('hidden');
            elActiveQuiz.classList.remove('hidden');

            currentQuestionIndex = 0;
            userAnswers = new Array(QUIZ_DATA.length).fill(null);
            quizFinished = false;

            renderQuestion();
            updateProgressAndScore();

            
            elNextButton.addEventListener('click', goToNext);

          
            elRestartButton.addEventListener('click', restartQuiz);
        }

        initQuiz();
    })();
