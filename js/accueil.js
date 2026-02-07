// js/accueil.js - Version discrète avec popup pour visualiser CV
document.addEventListener('DOMContentLoaded', function() {
    
    // Effet de survol très discret pour les boutons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Gestion du popup de visualisation CV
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
    
    // Fermer le popup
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
    
    // Fermer avec la touche Échap
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && cvPopup.style.display === 'block') {
            closePopup();
        }
    });
    
    // Fermer le popup au clic en dehors
    const popupContainer = document.querySelector('.popup-container');
    if (popupContainer) {
        cvPopup.addEventListener('click', function(e) {
            if (e.target === cvPopup || e.target === popupOverlay) {
                closePopup();
            }
        });
    }
});