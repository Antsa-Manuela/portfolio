// js/about.js - Version discrète

document.addEventListener('DOMContentLoaded', function() {
    
    // Animation très subtile au survol des cartes
    const cards = document.querySelectorAll('.value-card, .skills-category, .profile-image-container, .timeline-content');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = this.style.transform.replace('translateY(0)', 'translateY(-5px)');
            this.style.transform = this.style.transform.replace('translateX(0)', 'translateX(5px)');
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('timeline-content')) {
                this.style.transform = 'translateX(0)';
            } else {
                this.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Effet de survol discret pour les boutons
    const ctaButtons = document.querySelectorAll('.btn');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Effet de survol discret pour les étiquettes de niveau
    const levelTags = document.querySelectorAll('.level-text');
    levelTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});