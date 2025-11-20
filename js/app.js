// 应用状态
let currentQuestionIndex = 0;
let userAnswers = Array(questions.length).fill(null);
let answeredQuestions = Array(questions.length).fill(false);
let isShowingAnswer = false;
let score = 0;
let startTime = null;
let currentTime = 0;
let timerInterval = null;
let questionTimeSpent = Array(questions.length).fill(0);
let currentQuestionStartTime = null;
let wrongQuestions = JSON.parse(localStorage.getItem('wrongQuestions')) || [];

// DOM元素
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const feedback = document.getElementById('feedback');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const selectBtn = document.getElementById('select-btn');
const wrongQuestionsBtn = document.getElementById('wrong-questions-btn');
const restartBtn = document.getElementById('restart-btn');
const progress = document.getElementById('progress');
const questionCounter = document.getElementById('question-counter');
const scoreContainer = document.getElementById('score-container');
const scoreDisplay = document.getElementById('score');
const timeUsedDisplay = document.getElementById('time-used');
const timerDisplay = document.getElementById('timer');
const statsDisplay = document.getElementById('stats');
const reviewWrongBtn = document.getElementById('review-wrong-btn');
const showStatsBtn = document.getElementById('show-stats-btn');

// 模态框元素
const questionModal = document.getElementById('question-modal');
const closeModal = document.getElementById('close-modal');
const questionList = document.getElementById('question-list');
const statsModal = document.getElementById('stats-modal');
const closeStatsModal = document.getElementById('close-stats-modal');
const statsContent = document.getElementById('stats-content');
const tabButtons = document.querySelectorAll('.tab-btn');

// 当前显示的题目列表类型
let currentQuestionListType = 'all';

// 初始化应用
function init() {
    startTimer();
    displayQuestion();
    updateProgress();
    updateNavigationButtons();
    updateStats();
}

// 开始计时器
function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

// 更新计时器
function updateTimer() {
    currentTime = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(currentTime / 60).toString().padStart(2, '0');
    const seconds = (currentTime % 60).toString().padStart(2, '0');
    timerDisplay.textContent = `用时: ${minutes}:${seconds}`;
    
    // 记录当前题目的答题时间
    if (currentQuestionStartTime && userAnswers[currentQuestionIndex] === null) {
        const timeSpent = Math.floor((Date.now() - currentQuestionStartTime) / 1000);
        questionTimeSpent[currentQuestionIndex] = timeSpent;
    }
}

// 显示当前题目
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    
    // 记录题目开始时间
    currentQuestionStartTime = Date.now();
    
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
    
    // 更新题目列表的当前题目高亮
    if (questionModal.style.display === 'block') {
        renderQuestionList();
    }
}

// 选择选项
function selectOption(optionIndex) {
    if (isShowingAnswer) return;
    
    userAnswers[currentQuestionIndex] = optionIndex;
    answeredQuestions[currentQuestionIndex] = true;
    
    // 记录答题时间
    if (currentQuestionStartTime) {
        const timeSpent = Math.floor((Date.now() - currentQuestionStartTime) / 1000);
        questionTimeSpent[currentQuestionIndex] = timeSpent;
    }
    
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === optionIndex) {
            option.classList.add('selected');
        }
    });
    
    showFeedback(optionIndex);
    updateStats();
}

// 显示反馈（用户选择后）
function showFeedback(selectedOptionIndex) {
    const question = questions[currentQuestionIndex];
    const answerData = answers[question.id];
    const isCorrect = selectedOptionIndex === answerData.correctAnswer;
    
    // 更新错题记录
    if (!isCorrect) {
        if (!wrongQuestions.includes(currentQuestionIndex)) {
            wrongQuestions.push(currentQuestionIndex);
            localStorage.setItem('wrongQuestions', JSON.stringify(wrongQuestions));
        }
    } else {
        // 如果答对了，从错题中移除
        const wrongIndex = wrongQuestions.indexOf(currentQuestionIndex);
        if (wrongIndex > -1) {
            wrongQuestions.splice(wrongIndex, 1);
            localStorage.setItem('wrongQuestions', JSON.stringify(wrongQuestions));
        }
    }
    
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === answerData.correctAnswer) {
            option.classList.add('correct');
        } else if (index === selectedOptionIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    if (isCorrect) {
        feedback.textContent = "回答正确！";
        feedback.className = "feedback correct";
    } else {
        feedback.textContent = `回答错误！正确答案是: ${String.fromCharCode(65 + answerData.correctAnswer)}`;
        feedback.className = "feedback incorrect";
    }
    
    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.textContent = answerData.explanation;
    feedback.appendChild(explanation);
    
    feedback.style.display = 'block';
    
    updateNavigationButtons();
    
    if (questionModal.style.display === 'block') {
        renderQuestionList();
    }
}

// 显示当前题目的答案（用于未选择但需要显示答案的情况）
function showAnswerForCurrentQuestion() {
    const question = questions[currentQuestionIndex];
    const answerData = answers[question.id];
    
    feedback.innerHTML = '';
    
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === answerData.correctAnswer) {
            option.classList.add('correct');
        }
    });
    
    feedback.textContent = `正确答案是: ${String.fromCharCode(65 + answerData.correctAnswer)}`;
    feedback.className = "feedback incorrect";
    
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

// 更新统计信息
function updateStats() {
    const answeredCount = userAnswers.filter(answer => answer !== null).length;
    const correctCount = userAnswers.filter((answer, index) => 
        answer !== null && answer === answers[questions[index].id].correctAnswer
    ).length;
    
    statsDisplay.textContent = `正确: ${correctCount}/${answeredCount}`;
}

// 更新导航按钮状态
function updateNavigationButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    
    if (isShowingAnswer && !answeredQuestions[currentQuestionIndex]) {
        nextBtn.textContent = isLastQuestion ? "查看结果" : "继续";
    } else {
        nextBtn.textContent = isLastQuestion ? "完成" : "下一题";
    }
    
    nextBtn.disabled = false;
    selectBtn.disabled = false;
    wrongQuestionsBtn.disabled = wrongQuestions.length === 0;
    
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
    if (userAnswers[currentQuestionIndex] === null && !answeredQuestions[currentQuestionIndex]) {
        answeredQuestions[currentQuestionIndex] = true;
        showAnswerForCurrentQuestion();
        updateNavigationButtons();
        return;
    }
    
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
    clearInterval(timerInterval);
    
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
    
    const totalTime = formatTime(currentTime);
    timeUsedDisplay.textContent = `总用时: ${totalTime}`;
    
    // 如果有错题，显示复习错题按钮
    if (wrongQuestions.length > 0) {
        reviewWrongBtn.style.display = 'block';
    }
}

// 格式化时间
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}分${remainingSeconds}秒`;
}

// 重新开始
function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    answeredQuestions = Array(questions.length).fill(false);
    isShowingAnswer = false;
    score = 0;
    currentTime = 0;
    questionTimeSpent = Array(questions.length).fill(0);
    
    document.querySelector('.question-container').style.display = 'block';
    document.querySelector('.controls').style.display = 'flex';
    scoreContainer.style.display = 'none';
    reviewWrongBtn.style.display = 'none';
    
    clearInterval(timerInterval);
    startTimer();
    displayQuestion();
    updateProgress();
    updateNavigationButtons();
    updateStats();
}

// 错题重做
function restartWrongQuestions() {
    if (wrongQuestions.length === 0) {
        alert('没有错题需要复习！');
        return;
    }
    
    // 重置状态，只保留错题
    currentQuestionIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    answeredQuestions = Array(questions.length).fill(false);
    isShowingAnswer = false;
    score = 0;
    
    document.querySelector('.question-container').style.display = 'block';
    document.querySelector('.controls').style.display = 'flex';
    scoreContainer.style.display = 'none';
    reviewWrongBtn.style.display = 'none';
    
    // 设置只显示错题的模式
    currentQuestionListType = 'wrong';
    showQuestionModal();
}

// 选题功能相关函数
function showQuestionModal() {
    questionModal.style.display = 'block';
    renderQuestionList();
}

function hideQuestionModal() {
    questionModal.style.display = 'none';
    currentQuestionListType = 'all';
    
    // 重置标签页状态
    tabButtons.forEach(btn => {
        if (btn.dataset.tab === 'all') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// 切换标签页
function switchTab(tabType) {
    currentQuestionListType = tabType;
    renderQuestionList();
    
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabType);
    });
}

// 渲染题目列表
function renderQuestionList() {
    questionList.innerHTML = '';
    
    let questionsToShow = [];
    
    switch (currentQuestionListType) {
        case 'wrong':
            questionsToShow = wrongQuestions;
            break;
        default:
            questionsToShow = questions.map((_, index) => index);
    }
    
    if (questionsToShow.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.className = 'empty-message';
        emptyMessage.textContent = currentQuestionListType === 'wrong' ? '暂无错题' : '暂无题目';
        emptyMessage.style.textAlign = 'center';
        emptyMessage.style.padding = '40px';
        emptyMessage.style.color = '#6c757d';
        questionList.appendChild(emptyMessage);
        return;
    }
    
    questionsToShow.forEach(questionIndex => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        
        if (questionIndex === currentQuestionIndex) {
            questionItem.classList.add('current');
        } else if (userAnswers[questionIndex] !== null) {
            const isCorrect = userAnswers[questionIndex] === answers[questions[questionIndex].id].correctAnswer;
            questionItem.classList.add(isCorrect ? 'answered' : 'answered-incorrect');
        } else {
            questionItem.classList.add('unanswered');
        }
        
        questionItem.textContent = questionIndex + 1;
        questionItem.title = `第 ${questionIndex + 1} 题`;
        questionItem.addEventListener('click', () => selectQuestion(questionIndex));
        questionList.appendChild(questionItem);
    });
}

// 选择题目
function selectQuestion(index) {
    currentQuestionIndex = index;
    displayQuestion();
    updateProgress();
    updateNavigationButtons();
    hideQuestionModal();
}

// 显示统计信息
function showStats() {
    const answeredCount = userAnswers.filter(answer => answer !== null).length;
    const correctCount = userAnswers.filter((answer, index) => 
        answer !== null && answer === answers[questions[index].id].correctAnswer
    ).length;
    const wrongCount = answeredCount - correctCount;
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    
    const totalTime = currentTime;
    const avgTimePerQuestion = answeredCount > 0 ? Math.round(totalTime / answeredCount) : 0;
    
    // 找出耗时最长和最短的题目
    const answeredWithTime = questionTimeSpent
        .map((time, index) => ({ time, index, answered: userAnswers[index] !== null }))
        .filter(item => item.answered);
    
    const maxTimeItem = answeredWithTime.reduce((max, item) => item.time > max.time ? item : max, { time: 0 });
    const minTimeItem = answeredWithTime.reduce((min, item) => item.time < min.time ? item : min, { time: Infinity });
    
    statsContent.innerHTML = `
        <div class="stat-item">
            <span class="stat-label">答题进度</span>
            <span class="stat-value">${answeredCount}/${questions.length}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">正确题目</span>
            <span class="stat-value">${correctCount} <span class="stat-percentage">(${accuracy}%)</span></span>
        </div>
        <div class="stat-item">
            <span class="stat-label">错误题目</span>
            <span class="stat-value">${wrongCount}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">错题数量</span>
            <span class="stat-value">${wrongQuestions.length}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">总用时</span>
            <span class="stat-value">${formatTime(totalTime)}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">平均每题用时</span>
            <span class="stat-value">${formatTime(avgTimePerQuestion)}</span>
        </div>
        ${maxTimeItem.time > 0 ? `
        <div class="stat-item">
            <span class="stat-label">耗时最长</span>
            <span class="stat-value">第${maxTimeItem.index + 1}题 (${formatTime(maxTimeItem.time)})</span>
        </div>
        ` : ''}
        ${minTimeItem.time < Infinity ? `
        <div class="stat-item">
            <span class="stat-label">耗时最短</span>
            <span class="stat-value">第${minTimeItem.index + 1}题 (${formatTime(minTimeItem.time)})</span>
        </div>
        ` : ''}
    `;
    
    statsModal.style.display = 'block';
}

function hideStatsModal() {
    statsModal.style.display = 'none';
}

// 事件监听
prevBtn.addEventListener('click', prevQuestion);
nextBtn.addEventListener('click', nextQuestion);
selectBtn.addEventListener('click', showQuestionModal);
wrongQuestionsBtn.addEventListener('click', restartWrongQuestions);
restartBtn.addEventListener('click', restartQuiz);
reviewWrongBtn.addEventListener('click', restartWrongQuestions);
showStatsBtn.addEventListener('click', showStats);

// 模态框事件监听
closeModal.addEventListener('click', hideQuestionModal);
closeStatsModal.addEventListener('click', hideStatsModal);

// 标签页事件监听
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// 点击模态框外部关闭
window.addEventListener('click', (event) => {
    if (event.target === questionModal) {
        hideQuestionModal();
    }
    if (event.target === statsModal) {
        hideStatsModal();
    }
});

// ESC键关闭模态框
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (questionModal.style.display === 'block') {
            hideQuestionModal();
        }
        if (statsModal.style.display === 'block') {
            hideStatsModal();
        }
    }
});

// 初始化应用
document.addEventListener('DOMContentLoaded', init);