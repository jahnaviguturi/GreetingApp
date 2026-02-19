/**
 * Animation Utility Functions
 */

// Private state to track intervals
let confettiInterval = null;

const Animations = {
    // Animation 1: Standard Confetti Shower
    runConfetti: () => {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        // Clear any existing interval just in case
        if (confettiInterval) clearInterval(confettiInterval);

        confettiInterval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                clearInterval(confettiInterval);
                confettiInterval = null;
                return;
            }

            const particleCount = 50 * (timeLeft / duration);

            // multiple origins
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    },

    // Animation 2: Party Popper (Directed Burst)
    runPartyPopper: () => {
        const count = 200;
        const defaults = {
            origin: { y: 0.7 },
            zIndex: 100
        };

        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    },

    // Animation 3: Glowing Burst (Body Pulse)
    runGlowingBurst: () => {
        const body = document.body;
        body.classList.remove('glow-active');

        // Force reflow
        void body.offsetWidth;

        body.classList.add('glow-active');

        // Remove class after animation ends
        setTimeout(() => {
            body.classList.remove('glow-active');
        }, 1500);
    },

    clear: () => {
        if (confettiInterval) {
            clearInterval(confettiInterval);
            confettiInterval = null;
        }
        try {
            if (window.confetti) {
                window.confetti.reset();
            }
        } catch (e) {
            console.error("Confetti clear error:", e);
        }
        document.body.classList.remove('glow-active');
    }
};

// Expose globally
window.Animations = Animations;
