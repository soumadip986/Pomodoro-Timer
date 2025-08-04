document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const timerDisplay = document.getElementById('timer');
            const startBtn = document.getElementById('start-btn');
            const resetBtn = document.getElementById('reset-btn');
            const modeBtns = document.querySelectorAll('.mode-btn');
            const progressCircle = document.querySelector('.progress-ring__progress');
            const particlesContainer = document.getElementById('particles');
            
            // Timer Variables
            let timer;
            let isRunning = false;
            let timeLeft = 25 * 60; // 25 minutes in seconds
            let currentMode = 'pomodoro';
            let totalTime = 25 * 60;
            
            // Mode Settings
            const modes = {
                pomodoro: {
                    time: 25 * 60,
                    color: '#ff5e00'
                },
                'short-break': {
                    time: 5 * 60,
                    color: '#00f0ff'
                },
                'long-break': {
                    time: 15 * 60,
                    color: '#00ff88'
                }
            };
            
            // Initialize Timer
            updateDisplay();
            
            // Event Listeners
            startBtn.addEventListener('click', toggleTimer);
            resetBtn.addEventListener('click', resetTimer);
            
            modeBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    if (isRunning) return;
                    
                    // Set active mode
                    modeBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Apply flip animation
                    timerDisplay.classList.add('flip');
                    setTimeout(() => {
                        timerDisplay.classList.remove('flip');
                    }, 600);
                    
                    // Change mode
                    currentMode = this.dataset.mode;
                    totalTime = modes[currentMode].time;
                    timeLeft = totalTime;
                    updateDisplay();
                    
                    // Change theme color
                    document.documentElement.style.setProperty('--secondary', modes[currentMode].color);
                });
            });
            
            // Create particles
            createParticles();
            
            // Functions
            function toggleTimer() {
                if (isRunning) {
                    pauseTimer();
                } else {
                    startTimer();
                }
            }
            
            function startTimer() {
                isRunning = true;
                startBtn.textContent = 'Pause';
                
                timer = setInterval(() => {
                    timeLeft--;
                    updateDisplay();
                    
                    if (timeLeft <= 0) {
                        clearInterval(timer);
                        isRunning = false;
                        startBtn.textContent = 'Start';
                        playCompletionSound();
                        showConfetti();
                    }
                }, 1000);
            }
            
            function pauseTimer() {
                clearInterval(timer);
                isRunning = false;
                startBtn.textContent = 'Start';
            }
            
            function resetTimer() {
                clearInterval(timer);
                isRunning = false;
                startBtn.textContent = 'Start';
                timeLeft = modes[currentMode].time;
                totalTime = timeLeft;
                updateDisplay();
            }
            
            function updateDisplay() {
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                
                timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                // Update progress circle
                const circumference = 2 * Math.PI * 140;
                const offset = circumference - (timeLeft / totalTime) * circumference;
                progressCircle.style.strokeDashoffset = offset;
                
                // Change color when less than 1 minute
                if (timeLeft <= 60 && currentMode === 'pomodoro') {
                    timerDisplay.style.color = '#ff4444';
                    timerDisplay.style.textShadow = '0 0 15px rgba(255, 68, 68, 0.7)';
                } else {
                    timerDisplay.style.color = 'var(--light)';
                    timerDisplay.style.textShadow = '0 0 15px rgba(0, 240, 255, 0.5)';
                }
            }
            
            function playCompletionSound() {
                const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
                audio.play();
            }
            
            function createParticles() {
                // Clear existing particles
                particlesContainer.innerHTML = '';
                
                // Create new particles
                for (let i = 0; i < 20; i++) {
                    const particle = document.createElement('div');
                    particle.classList.add('particle');
                    
                    // Random properties
                    const size = Math.random() * 5 + 2;
                    const posX = Math.random() * 100;
                    const delay = Math.random() * 10;
                    const duration = Math.random() * 10 + 10;
                    
                    // Apply styles
                    particle.style.width = `${size}px`;
                    particle.style.height = `${size}px`;
                    particle.style.left = `${posX}%`;
                    particle.style.animationDelay = `${delay}s`;
                    particle.style.animationDuration = `${duration}s`;
                    
                    // Add to container
                    particlesContainer.appendChild(particle);
                }
            }
            
            function showConfetti() {
                // Create confetti elements
                for (let i = 0; i < 100; i++) {
                    const confetti = document.createElement('div');
                    confetti.classList.add('confetti');
                    
                    // Random properties
                    const colors = ['#ff5e00', '#00f0ff', '#ffffff', '#00ff88'];
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    const size = Math.random() * 10 + 5;
                    const posX = Math.random() * 100;
                    const rotation = Math.random() * 360;
                    const animationDuration = Math.random() * 3 + 2;
                    
                    // Apply styles
                    confetti.style.backgroundColor = color;
                    confetti.style.width = `${size}px`;
                    confetti.style.height = `${size}px`;
                    confetti.style.left = `${posX}%`;
                    confetti.style.transform = `rotate(${rotation}deg)`;
                    confetti.style.animation = `confetti-fall ${animationDuration}s linear forwards`;
                    
                    // Add to body
                    document.body.appendChild(confetti);
                    
                    // Remove after animation
                    setTimeout(() => {
                        confetti.remove();
                    }, animationDuration * 1000);
                }
                
                // Add CSS for confetti
                const style = document.createElement('style');
                style.textContent = `
                    .confetti {
                        position: fixed;
                        top: -10px;
                        z-index: 9999;
                        opacity: 0.8;
                        animation-timing-function: cubic-bezier(0.1, 0.8, 1, 1);
                    }
                    
                    @keyframes confetti-fall {
                        0% {
                            transform: translateY(0) rotate(0deg);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(100vh) rotate(360deg);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        });