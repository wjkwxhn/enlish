// 应用状态
let currentQuestionIndex = 0;
let userAnswers = Array(questions.length).fill(null);
let answeredQuestions = Array(questions.length).fill(false); // 记录哪些题目已显示答案
let isShowingAnswer = false; // 新增：标记当前是否正在显示答案
let score = 0;

// DOM元素
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const feedback = document.getElementById('feedback');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const progress = document.getElementById('progress');
const questionCounter = document.getElementById('question-counter');
const scoreContainer = document.getElementById('score-container');
const scoreDisplay = document.getElementById('score');

// 初始化应用
function init() {
    displayQuestion();
    updateProgress();
    updateNavigationButtons();
}

// 显示当前题目
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    
    // 更新题目文本
    questionText.textContent = question.question;
    
    // 更新题目计数器
    questionCounter.textContent = `题目 ${currentQuestionIndex + 1} / ${questions.length}`;
    
    // 清空选项容器
    optionsContainer.innerHTML = '';
    
    // 添加选项
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <span class="option-label">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // 隐藏反馈
    feedback.style.display = 'none';
    feedback.className = 'feedback';
    
    // 重置显示答案状态
    isShowingAnswer = false;
    
    // 如果当前题目已经显示过答案，则显示答案
    if (answeredQuestions[currentQuestionIndex]) {
        showAnswerForCurrentQuestion();
    }
}

// 选择选项
function selectOption(optionIndex) {
    // 如果正在显示答案，不允许选择
    if (isShowingAnswer) return;
    
    // 更新用户答案
    userAnswers[currentQuestionIndex] = optionIndex;
    answeredQuestions[currentQuestionIndex] = true;
    
    // 更新选项样式
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === optionIndex) {
            option.classList.add('selected');
        }
    });
    
    // 显示反馈
    showFeedback(optionIndex);
}

// 显示反馈（用户选择后）
function showFeedback(selectedOptionIndex) {
    const question = questions[currentQuestionIndex];
    const answerData = answers[question.id];
    const isCorrect = selectedOptionIndex === answerData.correctAnswer;
    
    // 更新选项样式
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === answerData.correctAnswer) {
            option.classList.add('correct');
        } else if (index === selectedOptionIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // 显示反馈信息
    if (isCorrect) {
        feedback.textContent = "回答正确！";
        feedback.className = "feedback correct";
    } else {
        feedback.textContent = `回答错误！正确答案是: ${String.fromCharCode(65 + answerData.correctAnswer)}`;
        feedback.className = "feedback incorrect";
    }
    
    // 添加解析
    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.textContent = answerData.explanation;
    feedback.appendChild(explanation);
    
    feedback.style.display = 'block';
    
    // 更新导航按钮
    updateNavigationButtons();
}

// 显示当前题目的答案（用于未选择但需要显示答案的情况）
function showAnswerForCurrentQuestion() {
    const question = questions[currentQuestionIndex];
    const answerData = answers[question.id];
    
    // 清空之前的反馈内容
    feedback.innerHTML = '';
    
    // 更新选项样式，只显示正确答案
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === answerData.correctAnswer) {
            option.classList.add('correct');
        }
    });
    
    // 显示反馈信息
    feedback.textContent = `正确答案是: ${String.fromCharCode(65 + answerData.correctAnswer)}`;
    feedback.className = "feedback incorrect";
    
    // 添加解析
    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.textContent = answerData.explanation;
    feedback.appendChild(explanation);
    
    feedback.style.display = 'block';
    isShowingAnswer = true;
}

// 更新进度条
function updateProgress() {
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
    progress.style.width = `${progressPercentage}%`;
}

// 更新导航按钮状态
function updateNavigationButtons() {
    // 上一题按钮
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // 下一题按钮 - 始终启用
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    
    // 如果正在显示答案，按钮文字改为"继续"
    if (isShowingAnswer && !answeredQuestions[currentQuestionIndex]) {
        nextBtn.textContent = isLastQuestion ? "查看结果" : "继续";
    } else {
        nextBtn.textContent = isLastQuestion ? "完成" : "下一题";
    }
    
    nextBtn.disabled = false; // 始终启用下一题按钮
    
    // 如果是最后一题，显示重新开始按钮
    if (isLastQuestion && answeredQuestions[currentQuestionIndex]) {
        nextBtn.style.display = 'none';
        restartBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        restartBtn.style.display = 'none';
    }
}

// 下一题
function nextQuestion() {
    // 如果当前题目没有选择答案且没有显示过答案，先显示答案
    if (userAnswers[currentQuestionIndex] === null && !answeredQuestions[currentQuestionIndex]) {
        answeredQuestions[currentQuestionIndex] = true;
        showAnswerForCurrentQuestion();
        updateNavigationButtons(); // 更新按钮文字为"继续"
        return; // 停留在当前页面，不跳转
    }
    
    // 真正跳转到下一题
    goToNextQuestion();
}

// 实际跳转到下一题
function goToNextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        updateProgress();
        updateNavigationButtons();
    } else {
        // 显示分数
        showScore();
    }
}

// 上一题
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        updateProgress();
        updateNavigationButtons();
    }
}

// 显示分数
function showScore() {
    // 计算得分（只计算正确回答的题目）
    const actuallyAnswered = userAnswers.filter(answer => answer !== null);
    const correctAnswers = actuallyAnswered.filter((answer, index) => 
        answer === answers[questions[index].id].correctAnswer
    );
    score = correctAnswers.length;
    
    document.querySelector('.question-container').style.display = 'none';
    document.querySelector('.controls').style.display = 'none';
    scoreContainer.style.display = 'block';
    
    const percentage = Math.round((score / questions.length) * 100);
    scoreDisplay.textContent = `得分: ${score}/${questions.length} (${percentage}%)`;
}

// 重新开始
function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    answeredQuestions = Array(questions.length).fill(false);
    isShowingAnswer = false;
    score = 0;
    
    document.querySelector('.question-container').style.display = 'block';
    document.querySelector('.controls').style.display = 'flex';
    scoreContainer.style.display = 'none';
    
    displayQuestion();
    updateProgress();
    updateNavigationButtons();
}

// 事件监听
prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// 初始化应用
document.addEventListener('DOMContentLoaded', init);