// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after everything is loaded
    window.addEventListener('load', function() {
        setTimeout(function() {
            const loadingScreen = document.querySelector('.loading-screen');
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
            
            // Start confetti effect on the first page
            startConfetti();
        }, 100);
    });

    // Initialize variables
    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isMusicPlaying = false;

    // Music toggle functionality
    musicToggle.addEventListener('click', function() {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '🔇';
        } else {
            bgMusic.play().catch(e => console.log("Autoplay prevented:", e));
            musicToggle.innerHTML = '🎵';
        }
        isMusicPlaying = !isMusicPlaying;
    });

    // Auto-play music with user interaction
    document.addEventListener('click', function initAudio() {
        if (!bgAudioInitialized) {
            bgAudioInitialized = true;
            // This will be handled by the user's click on the music button
            document.removeEventListener('click', initAudio);
        }
    });

    // Create cursor effects
    createCursorEffects();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Add hover effects to buttons
    addButtonHoverEffects();
    
    // Add parallax effect to elements with data-parallax attribute
    initParallax();
});

let bgAudioInitialized = false;

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Trigger confetti when scrolling to the first section
        if (sectionId === 'birthday') {
            startConfetti();
        }
    }
}

// Create custom cursor effects
function createCursorEffects() {
    // Create cursor elements
    const cursor = document.createElement('div');
    const cursorFollower = document.createElement('div');
    cursor.className = 'cursor';
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);
    
    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Add delay to follower
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });
    
    // Add hover effects
    const hoverElements = document.querySelectorAll('button, a, .wish-card, .gif-container');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorFollower.style.width = '30px';
            cursorFollower.style.height = '30px';
            cursorFollower.style.backgroundColor = 'rgba(255, 154, 162, 0.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorFollower.style.width = '10px';
            cursorFollower.style.height = '10px';
            cursorFollower.style.backgroundColor = 'var(--primary)';
        });
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    // Animate elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.wish-card, .friendship-text, .personal-message');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Run once on load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Add scroll-triggered animations
    const sections = document.querySelectorAll('.page');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight - 100) {
                // Add active class to current section
                sections.forEach(s => s.classList.remove('active'));
                section.classList.add('active');
                
                // Trigger confetti when reaching the first section
                if (section.id === 'birthday') {
                    startConfetti();
                }
            }
        });
    });
}

// Add hover effects to buttons
function addButtonHoverEffects() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', (e) => {
            const x = e.pageX - button.offsetLeft;
            const y = e.pageY - button.offsetTop;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 1000);
        });
    });
}

// Initialize parallax effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 0.1) / 100;
        const y = (window.innerHeight - e.pageY * 0.1) / 100;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-parallax'));
            element.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
        });
    });
}

// Start confetti effect
function startConfetti() {
    // This will be implemented in confetti.js
    // The actual confetti implementation will be in the separate file
    if (window.confetti) {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
        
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
    }
}

// Add animation to wish cards when they come into view
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.wish-card').forEach(card => {
    observer.observe(card);
});
