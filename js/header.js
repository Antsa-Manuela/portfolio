// js/header.js - Version discrète
document.addEventListener('DOMContentLoaded', function() {
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (!mobileMenuBtn || !mobileMenu) return;
    
    // Ouvrir/fermer le menu mobile
    mobileMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        const isOpen = mobileMenu.classList.contains('active');
        
        if (isOpen) {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        } else {
            mobileMenu.classList.add('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
        }
    });
    
    // Fermer le menu mobile quand on clique sur un lien
    document.querySelectorAll('.mobile-nav-link, .mobile-cta-button').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Fermer le menu mobile si on clique en dehors
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnButton = mobileMenuBtn.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnButton && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Empêcher la propagation dans le menu
    mobileMenu.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Effet de survol discret pour les boutons CTA
    document.querySelectorAll('.cta-button, .mobile-cta-button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Mettre à jour l'état actif des liens
    function updateActiveLinks() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        // Réinitialiser tous les liens
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Activer les liens correspondants
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            const href = link.getAttribute('href');
            
            if (currentPage === 'index.html' || currentPage === '') {
                if (href === 'index.html' || href === '#accueil' || href === 'index.html#accueil') {
                    link.classList.add('active');
                }
            }
            else if (currentPage === 'projets.html') {
                if (href === 'projets.html') {
                    link.classList.add('active');
                }
            }
            else if (currentPage === 'about.html') {
                if (href === 'about.html') {
                    link.classList.add('active');
                }
            }
            else if (currentPage === 'contact.html') {
                if (href === 'contact.html') {
                    link.classList.add('active');
                }
            }
        });
    }
    
    // Appeler la fonction au chargement
    updateActiveLinks();
});