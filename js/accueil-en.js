// js/accueil.js - Subtle version with popup to view CV
document.addEventListener('DOMContentLoaded', function() {
    
    // Very subtle hover effect for buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // CV view popup management
    const viewCVBtn = document.getElementById('viewCVBtn');
    const cvPopup = document.getElementById('cvPopup');
    const popupCloseBtn = document.querySelector('.popup-close');
    const popupOverlay = document.querySelector('.popup-overlay');
    
    if (viewCVBtn) {
        viewCVBtn.addEventListener('click', function(e) {
            e.preventDefault();
            cvPopup.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close popup
    function closePopup() {
        cvPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    if (popupCloseBtn) {
        popupCloseBtn.addEventListener('click', closePopup);
    }
    
    if (popupOverlay) {
        popupOverlay.addEventListener('click', closePopup);
    }
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && cvPopup.style.display === 'block') {
            closePopup();
        }
    });
    
    // Close popup when clicking outside
    const popupContainer = document.querySelector('.popup-container');
    if (popupContainer) {
        cvPopup.addEventListener('click', function(e) {
            if (e.target === cvPopup || e.target === popupOverlay) {
                closePopup();
            }
        });
    }
});