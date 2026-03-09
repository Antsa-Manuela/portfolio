// js/header.js - Subtle version
document.addEventListener('DOMContentLoaded', function() {
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (!mobileMenuBtn || !mobileMenu) return;
    
    // Open/close mobile menu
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
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.mobile-nav-link, .mobile-cta-button').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Close mobile menu if clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnButton = mobileMenuBtn.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnButton && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Prevent propagation inside menu
    mobileMenu.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Subtle hover effect for CTA buttons
    document.querySelectorAll('.cta-button, .mobile-cta-button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Update active link states
    function updateActiveLinks() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        // Reset all links
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Activate corresponding links
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            const href = link.getAttribute('href');
            
            if (currentPage === 'index.html' || currentPage === '') {
                if (href === 'index.html' || href === '#home' || href === 'index.html#home') {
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
    
    // Call the function on load
    updateActiveLinks();
});