// Confetti configuration and initialization
(function() {
    // Check if confetti is available
    if (typeof confetti === 'undefined') {
        console.log('Confetti library not loaded');
        return;
    }

    // Default confetti configuration
    const confettiConfig = {
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF9AA2', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA'],
        shapes: ['circle', 'square'],
        gravity: 0.8,
        ticks: 200,
        zIndex: 1000
    };

    // Function to trigger confetti with custom settings
    window.startConfetti = function(options = {}) {
        const config = { ...confettiConfig, ...options };
        
        // Create a confetti cannon at the top of the screen
        confetti({
            ...config,
            angle: randomInRange(55, 125),
            spread: randomInRange(50, 70),
            particleCount: randomInRange(50, 100)
        });

        // Create confetti from both sides
        confetti({
            ...config,
            angle: 60,
            origin: { x: 0 },
            particleCount: Math.floor(config.particleCount * 0.5)
        });

        confetti({
            ...config,
            angle: 120,
            origin: { x: 1 },
            particleCount: Math.floor(config.particleCount * 0.5)
        });
    };

    // Helper function to generate random numbers in a range
    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    // Add a more dramatic confetti effect for special moments
    window.fireworks = function() {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { 
            startVelocity: 30, 
            spread: 360, 
            ticks: 60, 
            zIndex: 0,
            colors: ['#FF9AA2', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA']
        };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            
            // Confetti from the left
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            
            // Confetti from the right
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);
    };

    // Add a subtle confetti effect for page load
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            startConfetti({
                particleCount: 30,
                spread: 50,
                origin: { y: 0.6 }
            });
        }, 1000);
    });
})();
