// =========================================
// 1. SETUP & ELEMENTS
// =========================================
const heading = document.getElementById('qna-heading');
const qnaCatImage = document.getElementById('qna-cat');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

// =========================================
// 🔊 2. AUDIO SETUP
// =========================================

const loveSong = new Audio("love_song.mp3");
loveSong.loop = true; 
loveSong.volume = 1.0; 

// The sound that plays when they click YES
const yaySound = new Audio("yay_audio.mp3"); // Change filename if needed

// Helper: Smoothly fade audio volume (Ducking)
let fadeInterval;
function fadeAudio(audio, targetVolume) {
    clearInterval(fadeInterval);
    fadeInterval = setInterval(() => {
        if (audio.volume > targetVolume + 0.05) {
            audio.volume -= 0.05;
        } else if (audio.volume < targetVolume - 0.05) {
            audio.volume += 0.05;
        } else {
            audio.volume = targetVolume;
            clearInterval(fadeInterval);
        }
    }, 50);
}

// Helper: Attempt to play background music safely
function startMusic() {
    if (loveSong.paused) {
        loveSong.play().catch(error => {
            console.log("Auto-play was blocked. Waiting for interaction.");
        });
    }
}

// Try to start music immediately
startMusic();

// Also try to start music on the first click/touch anywhere on the page
// (This fixes the "Browser blocked audio" issue)
document.body.addEventListener('click', startMusic, { once: true });
document.body.addEventListener('touchstart', startMusic, { once: true });


// =========================================
// 😈 3. THE RUNAWAY "NO" BUTTON LOGIC
// =========================================

function moveNoButton(e) {
    // Ensure music is playing if they hover the No button
    startMusic();

    if (e) {
        e.preventDefault(); 
        e.stopPropagation();
    }

    // Only change image if not already sad
    if (!qnaCatImage.src.includes("sad_cat.gif")) {
        qnaCatImage.src = "sad_cat.gif"; 
    }

    const yesRect = yesBtn.getBoundingClientRect();
    
    let newX, newY;
    let isOverlapping = true;
    let attempts = 0;

    while (isOverlapping && attempts < 20) {
        newX = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
        newY = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);

        if (
            newX < yesRect.right + 20 &&
            newX + noBtn.offsetWidth > yesRect.left - 20 &&
            newY < yesRect.bottom + 20 &&
            newY + noBtn.offsetHeight > yesRect.top - 20
        ) {
            isOverlapping = true; 
        } else {
            isOverlapping = false; 
        }
        attempts++;
    }

    noBtn.style.position = 'fixed'; 
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);


// =========================================
// 💖 4. THE "YES" BUTTON REWARD LOGIC
// =========================================

yesBtn.addEventListener('click', function() {
    // --- AUDIO LOGIC ---
    // 1. Duck the love song volume
    fadeAudio(loveSong, 0.2);

    // 2. Play the celebration sound
    yaySound.currentTime = 0; 
    yaySound.play();

    // 3. Restore volume when sound finishes
    yaySound.onended = function() {
        fadeAudio(loveSong, 1.0);
    };

    // --- VISUAL LOGIC ---
    heading.innerText = "YAY! I knew it! 🥰 \n Love you too💞";
    qnaCatImage.src = "happy_cat.gif"; 
    
    noBtn.style.display = 'none';
    yesBtn.innerText = "Best decision ever! ✨";

    burstHearts();
});

// Function to create bursting hearts
function burstHearts() {
    const rect = yesBtn.getBoundingClientRect(); 
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 30; i++) {
        createHeart(centerX, centerY);
    }
}

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerText = '💖';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = Math.random() * 20 + 15 + 'px';
    heart.style.zIndex = '1000'; 
    heart.style.pointerEvents = 'none';
    heart.style.transition = 'transform 1s ease-out, opacity 1s ease-out';
    
    document.body.appendChild(heart);

    const angle = Math.random() * Math.PI * 2; 
    const distance = Math.random() * 150 + 50; 
    const destinationX = x + Math.cos(angle) * distance;
    const destinationY = y + Math.sin(angle) * distance - 100; 

    setTimeout(() => {
        heart.style.transform = `translate(${destinationX - x}px, ${destinationY - y}px) scale(0.5)`;
        heart.style.opacity = '0';
    }, 50);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// 5. The Rain Logic (Infinite Version)
function startRain() {
    // Now it just sets an interval that runs forever.
    setInterval(() => {
        createRaindrop(); 
    }, 50); // A new drop every 50ms
}

function createRaindrop() {
    const emojis = ['🐱', '🎉', '🐟', '💖', '✨', '🐾'];
    const drop = document.createElement('div');
    
    drop.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    const randomLeft = Math.random() * 100; 
    const randomSize = Math.random() * 20 + 15; 
    const randomSpeed = Math.random() * 2 + 1.5; 

    drop.style.position = 'fixed';
    drop.style.left = randomLeft + 'vw';
    drop.style.top = '-50px'; 
    drop.style.fontSize = randomSize + 'px';
    drop.style.zIndex = '1000'; // Make sure it falls ON TOP of everything
    drop.style.pointerEvents = 'none';
    drop.style.transition = `top ${randomSpeed}s ease-in, opacity ${randomSpeed}s`;

    document.body.appendChild(drop);

    setTimeout(() => {
        drop.style.top = '110vh'; 
        drop.style.opacity = '0'; 
    }, 100);

    setTimeout(() => {
        drop.remove();
    }, 4000);
}

// Start the rain immediately when the page loads
startRain();