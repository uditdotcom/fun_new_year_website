// 1. Grab the elements
const header = document.getElementById('header-text');
const catImage = document.getElementById('cat-image');
const button = document.getElementById('btn');

// 2. The Data: Working Image Links
const catGifs = [
    "giphy4.gif",
    "giphy3.gif",     
    "giphy1.gif",
    "giphy5.gif", 
    "giphy.gif",     
];

const messages = [
    "Happy New Year Babu! 🥳",
    "2026 is gonna be PURR-fect! 🐱",
    "Less bugs, more hugs in 2026! ❤️",
    "Let's conquer the world (after a nap). 💤",
    "You are the best human. Meow. 🐾"
];

// ============================================
// 🔊 3. THE AUDIO SETUP (The Ducking Logic)
// ============================================

// A. The Main Background Music (Loops forever)
const meowSound = new Audio("meow_meow_meow_meow.mp3");
meowSound.loop = true;   // Makes it repeat automatically
meowSound.volume = 1.0;  // Start at full volume (100%)

// B. The Click Sound (Plays once)
const clickSound = new Audio("mew_mew_mew.mp3");

// We need a variable to track the fading process
let fadeInterval;

// --- Helper Function: Smoothly change volume ---
function fadeAudio(audio, targetVolume) {
    clearInterval(fadeInterval); // Stop any previous fade first
    
    fadeInterval = setInterval(() => {
        // If current volume is too high, go DOWN
        if (audio.volume > targetVolume + 0.05) {
            audio.volume -= 0.05;
        } 
        // If current volume is too low, go UP
        else if (audio.volume < targetVolume - 0.05) {
            audio.volume += 0.05;
        } 
        // If close enough, snap to target and stop
        else {
            audio.volume = targetVolume;
            clearInterval(fadeInterval);
        }
    }, 50); // updates every 50ms
}

// 4. The Click Event
button.addEventListener('click', function() {
    
    if (meowSound.paused) {
        meowSound.play();
    }

    // 2. "Duck" the volume SMOOTHLY (Fade down to 20%)
    fadeAudio(meowSound, 0.2);

    // 3. Play the funny click sound
    clickSound.currentTime = 0; 
    clickSound.play();

    // 4. When the funny sound FINISHES, bring background volume SMOOTHLY up
    clickSound.onended = function() {
        fadeAudio(meowSound, 1.0); // Fade back to 100%
    };

    // Pick random numbers
    const randomGifIndex = Math.floor(Math.random() * catGifs.length);
    const randomMsgIndex = Math.floor(Math.random() * messages.length);

    // Update screen
    catImage.src = catGifs[randomGifIndex]; 
    header.innerText = messages[randomMsgIndex]; 
    button.innerText = "Click for another vibe! 🔄"; 
    document.getElementById('qna-container').style.display = "block";
});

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