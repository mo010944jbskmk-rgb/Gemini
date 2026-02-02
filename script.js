// 1. بيانات الأسئلة - (هنا الضحك والدلع يا أحمد)
const questions = [
    {
        text: "لو طلبنا بيتزا دلوقت.. مين اللي هياكل آخر قطعتين؟ 🍕",
        options: ["إيمي الرقيقة (مستحيل)", "أحمد اللي مش بيشبع 😂", "هنتخانق عليهم طبعاً"],
    },
    {
        text: "إيه هي أكتر حاجة بتخلي إيمي تبتسم فجأة؟ 😊",
        options: ["أكلة حلوة", "كلمة حنينة من أحمد", "لما أحمد يبطل لماضة"],
    },
    {
        text: "لو أحمد وإيمي في سباق جري.. مين اللي هيكسب؟ 🏃‍♂️",
        options: ["أحمد عشان يثبت إنه بطل", "إيمي لأن أحمد هيسيبها تكسب عشان بيحبها", "الإثنين هيقعدوا يرغوا وينسوا السباق"],
    }
];

let currentStep = 0;
const music = document.getElementById('bgMusic');

// 2. وظيفة إنشاء القلوب الطائرة
function makeHearts() {
    const bg = document.getElementById('heartsBg');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        heart.innerHTML = ['❤️','💖','🌸','✨'][Math.floor(Math.random()*4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        bg.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 400);
}
makeHearts();

// 3. التحكم في الصوت
function toggleAudio() {
    const btn = document.getElementById('musicBtn');
    if(music.paused) {
        music.play();
        btn.innerHTML = '🔊';
    } else {
        music.pause();
        btn.innerHTML = '🔇';
    }
}

// 4. تشغيل اللعبة
function startQuiz() {
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('quizScreen').classList.remove('hidden');
    music.play().catch(() => console.log("تحتاج تفاعل لتشغيل الصوت"));
    showQuestion();
}

function showQuestion() {
    const q = questions[currentStep];
    document.getElementById('qText').innerText = q.text;
    const container = document.getElementById('qOptions');
    container.innerHTML = '';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => nextStep();
        container.appendChild(btn);
    });
}

function nextStep() {
    currentStep++;
    if(currentStep < questions.length) {
        showQuestion();
    } else {
        finish();
    }
}

function finish() {
    document.getElementById('quizScreen').classList.add('hidden');
    document.getElementById('finalScreen').classList.remove('hidden');
    
    // احتفال الكونفيتي الجبار
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e91e63', '#ffffff', '#ff6090']
    });
}
