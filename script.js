// مصفوفة الأسئلة المتطورة علمياً لدعم خيارات متعددة وأنماط استماع وكتابة
const questions = [
    {
        type: "choice",
        title: "ترجم هذه الجملة:",
        question: "The cat is sleeping.",
        options: ["القطة نائمة", "الكلب يجري", "الولد يأكل", "البيت كبير"],
        correct: "القطة نائمة"
    },
    {
        type: "listening",
        title: "استمع واكتب الجملة بالإنجليزية:",
        question: "I love learning", // النص المخفي الذي سيتم نطقه وكتابته
        correct: "I love learning"
    },
    {
        type: "choice",
        title: "ترجم هذه الجملة:",
        question: "I drink water.",
        options: ["أنا أشرب الماء", "أنا آكل التفاح", "هو يقرأ كتاباً", "الجو حار"],
        correct: "أنا أشرب الماء"
    },
    {
        type: "listening",
        title: "استمع واكتب الجملة بالإنجليزية:",
        question: "Welcome to Language",
        correct: "Welcome to Language"
    }
];

let currentQuestionIndex = 0;
let selectedAnswer = null;
let xp = 0;

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    
    // إعداد العناوين والنصوص الأساسية
    document.getElementById("questionTitle").textContent = currentQuestion.title;
    document.getElementById("feedbackMessage").className = "feedback-message hidden";
    
    // تهيئة زر التحقق
    const actionBtn = document.getElementById("actionBtn");
    actionBtn.textContent = "تحقق من الإجابة";
    actionBtn.onclick = checkAnswer;
    actionBtn.style.backgroundColor = "#58cc02";
    actionBtn.style.borderBottomColor = "#46a302";

    const optionsContainer = document.getElementById("optionsContainer");
    const inputContainer = document.getElementById("inputContainer");
    const listenBtn = document.getElementById("listenBtn");
    const questionText = document.getElementById("questionText");

    // التحكم بالواجهة بناءً على نوع السؤال علمياً
    if (currentQuestion.type === "choice") {
        // حالة سؤال الاختيار من متعدد
        optionsContainer.classList.remove("hidden");
        inputContainer.classList.add("hidden");
        listenBtn.classList.add("hidden");
        questionText.classList.remove("hidden");
        questionText.textContent = currentQuestion.question;

        // توليد الأزرار
        optionsContainer.innerHTML = "";
        selectedAnswer = null;
        currentQuestion.options.forEach(option => {
            const button = document.createElement("button");
            button.className = "option-btn";
            button.textContent = option;
            button.onclick = () => selectOption(button, option);
            optionsContainer.appendChild(button);
        });
    } else if (currentQuestion.type === "listening") {
        // حالة سؤال الاستماع والكتابة النصية
        optionsContainer.classList.add("hidden");
        inputContainer.classList.remove("hidden");
        listenBtn.classList.remove("hidden");
        questionText.classList.add("hidden"); // إخفاء النص لكي يعتمد المستخدم على أذنه فقط
        
        // تفريغ حقل الكتابة وتجهيزه للتحقق
        document.getElementById("userTextInput").value = "";
        selectedAnswer = null;
        
        // نطق الجملة تلقائياً فور تحميل السؤال لمساعدة المستخدم
        listenToText();
    }

    // تحديث شريط التقدم
    const progressPercent = (currentQuestionIndex / questions.length) * 100;
    document.getElementById("progressBar").style.width = `${progressPercent}%`;
}

// دالة نطق النص بالإنجليزية مجاناً عبر تقنية المتصفح السحابية الذاتية
function listenToText() {
    const currentQuestion = questions[currentQuestionIndex];
    const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
    utterance.lang = 'en-US'; // تعيين اللغة الإنجليزية للنطق
    window.speechSynthesis.speak(utterance);
}

function selectOption(button, optionValue) {
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedAnswer = optionValue;
}

function checkAnswer() {
    const currentQuestion = questions[currentQuestionIndex];
    const feedbackMessage = document.getElementById("feedbackMessage");
    let isCorrect = false;

    if (currentQuestion.type === "choice") {
        if (!selectedAnswer) {
            alert("الرجاء اختيار إجابة أولاً!");
            return;
        }
        isCorrect = (selectedAnswer === currentQuestion.correct);
    } else if (currentQuestion.type === "listening") {
        const userInput = document.getElementById("userTextInput").value.trim();
        if (userInput === "") {
            alert("الرجاء كتابة الجملة التي استمعت إليها!");
            return;
        }
        // مقارنة النص المكتوب بالنص الصحيح مع تجاهل حالة الأحرف الكبيرة/الصغيرة علمياً
        isCorrect = (userInput.toLowerCase() === currentQuestion.correct.toLowerCase());
    }

    feedbackMessage.classList.remove("hidden");

    if (isCorrect) {
        feedbackMessage.textContent = "إجابة رائعة وصحيحة! ممتع جداً.";
        feedbackMessage.className = "feedback-message correct";
        xp += 10;
        document.getElementById("xpCount").textContent = xp;
    } else {
        feedbackMessage.textContent = `الإجابة الصحيحة هي: (${currentQuestion.correct})`;
        feedbackMessage.className = "feedback-message incorrect";
    }

    const actionBtn = document.getElementById("actionBtn");
    actionBtn.textContent = "تابع";
    actionBtn.onclick = nextQuestion;
    actionBtn.style.backgroundColor = "#1cb0f6";
    actionBtn.style.borderBottomColor = "#1899d6";
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("progressBar").style.width = "100%";
        document.getElementById("optionsContainer").classList.add("hidden");
        document.getElementById("inputContainer").classList.add("hidden");
        document.getElementById("listenBtn").classList.add("hidden");
        
        const questionText = document.getElementById("questionText");
        questionText.classList.remove("hidden");
        questionText.textContent = "تهانينا! لقد أتممت المستوى بنجاح في تطبيق Language.";
        
        document.getElementById("questionTitle").textContent = "نهاية الدرس";
        document.getElementById("feedbackMessage").className = "feedback-message correct";
        document.getElementById("feedbackMessage").textContent = `لقد جمعت ${xp} نقطة خبرة (XP).`;
        
        const actionBtn = document.getElementById("actionBtn");
        actionBtn.textContent = "إعادة الاختبار";
        actionBtn.onclick = restartApp;
    }
}

function restartApp() {
    currentQuestionIndex = 0;
    xp = 0;
    document.getElementById("xpCount").textContent = xp;
    loadQuestion();
}

window.onload = loadQuestion;