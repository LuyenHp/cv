document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const sections = document.querySelectorAll('section, .timeline-item');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.9;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            
            if (sectionTop < triggerBottom) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
                section.style.transition = 'all 0.6s ease-out';
            }
        });
    };

    // Initial state for animation
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Enhancement for Print button
    window.onbeforeprint = () => {
        console.log('Chuẩn bị in CV...');
    };
});
