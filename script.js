// Các phần tử DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const roundNumberEl = document.getElementById('round-number');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const againBtn = document.getElementById('again-btn');
const optionsContainer = document.getElementById('options');
const questionText = document.getElementById('question-text');
const questionCounter = document.getElementById('question-counter');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');
const finalScoreEl = document.getElementById('final-score');
const totalAnsweredEl = document.getElementById('total-answered');

// Biến trạng thái
const QUESTIONS_PER_ROUND = 20;
let availableQuestions = []; // Bể câu hỏi để lấy ngẫu nhiên không trùng
let currentBatch = []; // 20 câu hỏi cho vòng hiện tại
let currentQuestionIndex = 0;
let score = 0;
let roundCount = 1;
let totalAnswered = 0; // Tổng số câu hỏi đã học

// Trộn mảng (Thuật toán Fisher-Yates)
function shuffleArray(array) {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Khởi tạo vòng chơi mới
function initRound() {
    // Kiểm tra xem bể câu hỏi còn đủ 20 câu không
    // Nếu không đủ, ta sẽ nạp lại toàn bộ 100 câu và trộn lên
    if (availableQuestions.length < QUESTIONS_PER_ROUND) {
        availableQuestions = shuffleArray(questions);
    }

    // Cắt ra 20 câu cho vòng này
    currentBatch = availableQuestions.splice(0, QUESTIONS_PER_ROUND);
    
    currentQuestionIndex = 0;
    score = 0;
    
    updateHeaderUI();
    showScreen(quizScreen);
    loadQuestion();
}

// Nạp câu hỏi hiển thị ra màn hình
function loadQuestion() {
    const q = currentBatch[currentQuestionIndex];
    
    // Cập nhật UI
    questionCounter.innerText = `Câu ${currentQuestionIndex + 1}/${QUESTIONS_PER_ROUND}`;
    const progressPercent = (currentQuestionIndex / QUESTIONS_PER_ROUND) * 100;
    progressEl.style.width = `${progressPercent}%`;
    questionText.innerText = q.question;
    
    // Tạo nút đáp án
    optionsContainer.innerHTML = '';
    q.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = optText;
        btn.onclick = () => selectOption(btn, index, q.answer);
        optionsContainer.appendChild(btn);
    });

    nextBtn.classList.add('hidden');
}

// Xử lý khi chọn đáp án
function selectOption(selectedBtn, selectedIndex, correctIndex) {
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    
    // Vô hiệu hóa tất cả các nút
    allBtns.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
        updateHeaderUI();
    } else {
        selectedBtn.classList.add('wrong');
        // Đánh dấu đáp án đúng
        allBtns[correctIndex].classList.add('correct');
    }
    
    totalAnswered++;
    nextBtn.classList.remove('hidden');
}

// Cập nhật điểm số
function updateHeaderUI() {
    scoreEl.innerText = `Điểm: ${score}`;
    roundNumberEl.innerText = roundCount;
}

// Chuyển câu hoặc kết thúc vòng
function handleNext() {
    currentQuestionIndex++;
    if (currentQuestionIndex < QUESTIONS_PER_ROUND) {
        loadQuestion();
    } else {
        endRound();
    }
}

// Kết thúc vòng
function endRound() {
    progressEl.style.width = '100%';
    setTimeout(() => {
        finalScoreEl.innerText = `${score}/${QUESTIONS_PER_ROUND}`;
        totalAnsweredEl.innerText = totalAnswered;
        showScreen(resultScreen);
    }, 500);
}

// Quản lý chuyển đổi màn hình
function showScreen(screenEl) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenEl.classList.add('active');
}

// Event Listeners
startBtn.addEventListener('click', initRound);
nextBtn.addEventListener('click', handleNext);
againBtn.addEventListener('click', () => {
    roundCount++;
    initRound();
});

// Khởi tạo trạng thái ban đầu
document.addEventListener('DOMContentLoaded', () => {
    // Trộn ngẫu nhiên đáp án cho mỗi câu trong database (chống phụ thuộc vào index cố định)
    // Thực tế bước này đã có thể làm trực tiếp ở questions.js, nhưng gọi lại cho an toàn.
});
