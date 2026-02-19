document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingArea = document.getElementById('greetingArea');
    const greetingText = document.getElementById('greetingText');

    if (!nameInput || !greetBtn || !greetingArea || !greetingText) {
        console.error("Critical: DOM elements not found.");
        return;
    }

    greetBtn.addEventListener('click', handleGreet);

    // Also handle Enter key
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleGreet();
        }
    });

    function handleGreet() {
        const name = nameInput.value.trim();

        if (!name) {
            // Shake effect for error
            nameInput.classList.add('error-shake');
            setTimeout(() => nameInput.classList.remove('error-shake'), 500);
            nameInput.focus();
            return;
        }

        // Logic
        displayGreeting(name);
        triggerRandomAnimation();
    }

    function displayGreeting(name) {
        greetingText.textContent = `Hello ${name}`;
        greetingArea.classList.remove('hidden');
        // Force reflow for fade-in restart if needed, or just add visible
        greetingArea.classList.remove('visible');
        void greetingArea.offsetWidth; // trigger reflow
        greetingArea.classList.add('visible');
    }

    function triggerRandomAnimation() {
        // Clear previous
        if (window.Animations) {
            window.Animations.clear();
        } else {
            console.warn("Animations module not loaded");
            return;
        }

        const choice = Math.floor(Math.random() * 3);

        switch (choice) {
            case 0:
                console.log("Triggering: Confetti");
                window.Animations.runConfetti();
                break;
            case 1:
                console.log("Triggering: Party Popper");
                window.Animations.runPartyPopper();
                break;
            case 2:
                console.log("Triggering: Glowing Burst");
                window.Animations.runGlowingBurst();
                break;
        }
    }
});
