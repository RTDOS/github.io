// 💖 ПРИЗНАНИЯ
const loveMessages = [
    "while(true) { console.log('Я люблю тебя, Тимоша ❤️'); }",
    "function myHeart() { return 'Навсегда твоя, Тимоша 💕'; }",
    "const love = 'Бесконечно, Тимоша' ❤️",
    "Ты — моя вселенная, Тимоша 🌌",
    "С тобой время летит незаметно ⚡",
    "Тимоша, ты — лучшее в моей жизни 💖",
    "Ты самый умный у меня вреденка ❤️",
    "Я всегда рядом, ты всегда можешь тихо, не спеша, ни шиша, ни гроша, положить на меняя свою голову. Я же твоя любимая, а ты мой будущий муж. ✨",
    "Ты самый сильный!☀️",
    "Мне так повезло тебя встретить 💫",
    "Заходит как-то в зону ебаный черный сталкер 💫",
    "Если ты облысеешь - то станешь еще сексуальнее ХАХАХАХ ДА ШУЧУ МИЛЫЙ, ТЫ И ТАК СЕКСИ 💓",
    "У тебя просто ахуительная попа🫷",
    "Уттютю ты ж мой НЛОошка 👽"
];

let clickCount = 0;
let isTyping = false;

document.getElementById('clickCount').textContent = clickCount;

// Печать заголовка
function typeTitle(text, element, speed = 80) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.style.borderRight = 'none';
        }
    }
    type();
}

// Печать сообщения
function typeMessage(text, element, callback) {
    if (isTyping) return;
    isTyping = true;
    let i = 0;
    element.textContent = '';
    function typeNext() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeNext, 30);
        } else {
            isTyping = false;
            if (callback) callback();
        }
    }
    typeNext();
}

function updateMessage() {
    if (isTyping) return;
    const msgElem = document.getElementById('loveMessage');
    const randomMsg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    typeMessage(randomMsg, msgElem, () => {
        clickCount++;
        document.getElementById('clickCount').textContent = clickCount;
        if (clickCount % 5 === 0) createStardust();
    });
}

function createStardust() {
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.innerHTML = ['✨','⭐','🌟','💫','💖','❤️'][Math.floor(Math.random()*6)];
        star.style.position = 'fixed';
        star.style.left = Math.random() * 100 + '%';
        star.style.bottom = '-20px';
        star.style.fontSize = (Math.random() * 20 + 12) + 'px';
        star.style.pointerEvents = 'none';
        star.style.zIndex = '9999';
        star.style.opacity = '0.9';
        star.style.animation = `floatUp ${Math.random() * 2 + 1.5}s linear forwards`;
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 2500);
    }
}

// ========== МУЗЫКА С КНОПКОЙ ВНИЗУ СПРАВА ==========
const audio = document.getElementById('bgMusic');
const musicBtn = document.getElementById('playMusicBtn');
let isMusicPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
        audio.pause();
        isMusicPlaying = false;
        musicBtn.innerHTML = '🎵 Включить музыку';
    } else {
        audio.play().then(() => {
            isMusicPlaying = true;
            musicBtn.innerHTML = '🔊 Выключить музыку';
        }).catch((error) => {
            console.log("Ошибка:", error);
            alert("Не удалось загрузить muz.mp3. Проверьте, что файл лежит в той же папке.");
        });
    }
});

// ========== ЗВЁЗДНЫЙ ФОН ==========
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];
let shootingStars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
}

function initStars() {
    stars = [];
    for (let i = 0; i < 300; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2.5 + 0.8,
            alpha: Math.random() * 0.7 + 0.3,
            twinkleSpeed: Math.random() * 0.03 + 0.01,
            twinklePhase: Math.random() * Math.PI * 2
        });
    }
}

function addShootingStar() {
    if (Math.random() < 0.02) {
        shootingStars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.3,
            speedX: (Math.random() - 0.5) * 8 - 3,
            speedY: Math.random() * 6 + 4,
            alpha: 1
        });
    }
}

function drawStars() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let s of stars) {
        const twinkle = Math.sin(Date.now() * s.twinkleSpeed + s.twinklePhase) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 230, 200, ${s.alpha * twinkle})`;
        ctx.fill();
    }
    for (let i = 0; i < shootingStars.length; i++) {
        const ss = shootingStars[i];
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x + ss.speedX * 2, ss.y + ss.speedY * 2);
        ctx.strokeStyle = `rgba(255, 200, 150, ${ss.alpha})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ss.x += ss.speedX;
        ss.y += ss.speedY;
        ss.alpha -= 0.02;
        if (ss.alpha <= 0 || ss.y > canvas.height || ss.x < 0 || ss.x > canvas.width) {
            shootingStars.splice(i, 1);
            i--;
        }
    }
    addShootingStar();
    requestAnimationFrame(drawStars);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawStars();

// CSS анимация
const styleSheet = document.createElement('style');
styleSheet.textContent = `
@keyframes floatUp {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(-250px) rotate(360deg); opacity: 0; }
}
`;
document.head.appendChild(styleSheet);

// ========== ЗАПУСК ==========
document.addEventListener('DOMContentLoaded', () => {
    typeTitle("Мой любимый Тимоша", document.getElementById('typingTitle'), 90);
    document.getElementById('loveMessage').innerHTML = "const love = 'Ты — моя вселенная, Тимоша ❤️';";
    document.getElementById('currentDate').innerHTML = new Date().toLocaleDateString('ru-RU');
    document.getElementById('heartIcon').addEventListener('click', () => updateMessage());
    document.getElementById('newMessageBtn').addEventListener('click', () => updateMessage());
});