// js/projets.js - Version with improved separator management

document.addEventListener('DOMContentLoaded', function() {
    
    // Project data
    const projetsData = {
        'temtops': {
            titre: 'TempOps',
            description: 'Electronic document signature application with management and communication modules. (Internship at Tempus Donum 2023-2024)',
            contexte: 'Create an application to electronically sign documents and in the future add document management modules (document sharing) and communication module.',
            categories: ['UI/UX Design'],
            technologies: ['Figma', 'Prototyping'],
            images: ['./img/projects/tempos1.png', './img/projects/tempos2.png', './img/projects/tempos3.png']
        },
        'gosafetrip': {
            titre: 'Gosafetrip',
            description: 'Travel insurance platform integrating AI for optimized services. (Internship at Tempus Donum 2023-2024)',
            contexte: 'The goal of the GOSAFETRIP company is to develop a well-structured strategic plan covering key aspects of travel insurance, artificial intelligence and associated services. The objective is to implement this plan in a way that optimizes the different phases of the project.',
            categories: ['UI/UX Design'],
            technologies: ['Figma', 'Prototyping'],
            images: ['./img/projects/gosafetrip1.PNG', './img/projects/gosafetrip2.PNG', './img/projects/gosafetrip3.PNG']
        },
        'defi-assurance': {
            titre: 'Défi Assurance',
            description: 'HR support for sustainable and responsible insurance contracts. (Internship at Tempus Donum 2023-2024)',
            contexte: 'Consists of supporting business leaders and HR departments in establishing sustainable and responsible insurance contracts, covering various areas such as company mutual insurance, provident insurance, professional civil liability and vehicle fleet insurance.',
            categories: ['UI/UX Design'],
            technologies: ['Figma', 'Prototyping'],
            images: ['./img/projects/defi1.png', './img/projects/defi2.png', './img/projects/defi3.png']
        },
        'ivak': {
            titre: 'i.vak',
            description: 'Digital school directory with administrative website and public mobile application. (Internship at DREN Vakinankaratra 2025-2026)',
            contexte: 'The main mission was to design a digital school directory. This project included the development of an administrative website and a public mobile application. It addresses an essential need for centralization and modernization of school information.',
            categories: ['Web Application', 'Mobile App'],
            technologies: ['Figma', 'Vue.js', 'Laravel', 'Bootstrap', 'Flutter', 'Dart', 'MySQL', 'PHP', 'OpenStreet Map'],
            images: ['./img/projects/ivak1.PNG', './img/projects/ivak2.PNG', './img/projects/ivak3.PNG']
        },
        'madassur': {
            titre: 'Mad\'Assur',
            description: 'Digital platform connecting companies and insurers in Madagascar. (University open house project 2025 - University of Vakinankaratra)',
            contexte: 'In Madagascar, companies struggle to find insurance adapted to their needs, while insurers have difficulty targeting their clientele. Processes are long, not very transparent, and communication is inefficient. Our digital platform connects companies and insurers in Madagascar to facilitate research, comparison and subscription of insurance. An intuitive, fast and secure solution to discover available offers, compare the best insurance and exchange directly with insurers.',
            categories: ['Web Application'],
            technologies: ['Figma', 'HTML - CSS', 'Javascript', 'PHP', 'MySQL'],
            images: ['./img/projects/madassur1.png', './img/projects/madassur2.png', './img/projects/madassur3.png']
        },
        'ebookkely': {
            titre: 'e.book.kely',
            description: 'Mobile application for hotel booking in Vakinankaratra with comparison system. (Thesis project for Bachelor\'s degree 2025 - University of Vakinankaratra)',
            contexte: 'Mobile application for hotel booking in Vakinankaratra, with hotel comparison system and interactions with hosts.',
            categories: ['Mobile Application'],
            technologies: ['React Native', 'PHP', 'MySQL', 'OpenStreet Map'],
            images: ['./img/projects/ebook1.png', './img/projects/ebook2.jpg', './img/projects/ebook3.jpg']
        }
    };
    
    // DOM elements
    const filtresBtns = document.querySelectorAll('.filtre-btn');
    const filtresBottomBtns = document.querySelectorAll('.filtre-bottom-btn');
    const projetCards = document.querySelectorAll('.projet-card');
    const separateurs = document.querySelectorAll('.separator');
    const voirProjetBtns = document.querySelectorAll('.voir-projet-btn');
    const projetsGrid = document.querySelector('.projets-grid');
    
    // Popup elements
    const projetPopup = document.getElementById('projetPopup');
    const popupCloseBtn = document.querySelector('.popup-close-projet');
    const popupOverlay = document.querySelector('.popup-overlay');
    const galleryTrack = document.getElementById('galleryTrack');
    const galleryPrevBtn = document.querySelector('.gallery-prev');
    const galleryNextBtn = document.querySelector('.gallery-next');
    const currentImageSpan = document.getElementById('currentImage');
    const totalImagesSpan = document.getElementById('totalImages');
    const popupProjetTitre = document.getElementById('popupProjetTitre');
    const popupCategories = document.getElementById('popupCategories');
    const popupDescription = document.getElementById('popupDescription');
    const popupContexte = document.getElementById('popupContexte');
    const popupTechnologies = document.getElementById('popupTechnologies');
    
    // Gallery variables
    let currentProjet = null;
    let currentImageIndex = 0;
    let touchStartX = 0;
    let touchEndX = 0;
    let isAnimating = false;
    let galleryDotsContainer = null;
    
    // ========== BASIC FUNCTIONS ==========
    
    // Function to create indicator dots
    function createDotsIndicator() {
        if (!document.querySelector('.gallery-dots-container')) {
            const popupFooter = document.querySelector('.popup-footer-projet');
            if (popupFooter) {
                galleryDotsContainer = document.createElement('div');
                galleryDotsContainer.className = 'gallery-dots gallery-dots-container';
                popupFooter.appendChild(galleryDotsContainer);
            }
        } else {
            galleryDotsContainer = document.querySelector('.gallery-dots-container');
        }
        
        if (!galleryDotsContainer || !currentProjet) return;
        
        galleryDotsContainer.innerHTML = '';
        const projet = projetsData[currentProjet];
        
        projet.images.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `gallery-dot ${index === currentImageIndex ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Go to image ${index + 1}`);
            dot.addEventListener('click', () => goToImage(index));
            galleryDotsContainer.appendChild(dot);
        });
    }
    
    // Function to update indicator dots
    function updateDotsIndicator() {
        const dots = document.querySelectorAll('.gallery-dot');
        dots.forEach((dot, index) => {
            if (index === currentImageIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // ========== IMPROVED FILTER MANAGEMENT ==========
    
    // Improved filter function
    function filterProjects(category) {
        let visibleCardsCount = 0;
        let lastVisibleIndex = -1;
        
        // First pass: show/hide cards
        projetCards.forEach((card, index) => {
            const categoriesCard = card.dataset.category.split(' ');
            
            if (category === 'all' || categoriesCard.includes(category)) {
                card.classList.remove('hidden');
                card.style.display = 'flex';
                visibleCardsCount++;
                lastVisibleIndex = index;
            } else {
                card.classList.add('hidden');
                card.style.display = 'none';
            }
        });
        
        // Second pass: intelligently manage separators
        separateurs.forEach((separator, index) => {
            // The separator at index i separates card i and i+1
            const cardBefore = projetCards[index];
            const cardAfter = projetCards[index + 1];
            
            // Check if both cards are visible
            const beforeVisible = cardBefore && !cardBefore.classList.contains('hidden');
            const afterVisible = cardAfter && !cardAfter.classList.contains('hidden');
            
            if (beforeVisible && afterVisible) {
                // Two visible cards side by side -> show separator
                separator.classList.remove('hidden');
                separator.style.display = 'block';
            } else {
                // No two visible cards side by side -> hide separator
                separator.classList.add('hidden');
                separator.style.display = 'none';
            }
        });
        
        // Message if no project is visible
        displayNoProjectsMessage(visibleCardsCount === 0, category);
    }
    
    // Function to display a message when no projects are visible
    function displayNoProjectsMessage(noVisible, category) {
        // Remove any existing message
        const oldMessage = document.querySelector('.aucun-projet-message');
        if (oldMessage) {
            oldMessage.remove();
        }
        
        if (noVisible) {
            const message = document.createElement('div');
            message.className = 'aucun-projet-message';
            
            let categoryText = '';
            switch(category) {
                case 'uiux':
                    categoryText = 'UI/UX Design';
                    break;
                case 'web':
                    categoryText = 'Web Application';
                    break;
                case 'mobile':
                    categoryText = 'Mobile Application';
                    break;
                default:
                    categoryText = category;
            }
            
            message.innerHTML = `
                <div class="message-content">
                    <i class="fas fa-search"></i>
                    <h3>No projects found</h3>
                    <p>There are no projects in the "${categoryText}" category at the moment.</p>
                    <button class="btn-all-projects">View all projects</button>
                </div>
            `;
            
            projetsGrid.appendChild(message);
            
            // Add event to button
            const btnAll = message.querySelector('.btn-all-projects');
            if (btnAll) {
                btnAll.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filtresBtns.forEach(btn => btn.classList.remove('active'));
                    filtresBottomBtns.forEach(btn => btn.classList.remove('active'));
                    
                    // Activate the "All" button
                    const btnAllFilter = document.querySelector('.filtre-btn[data-filter="all"]');
                    const btnAllBottom = document.querySelector('.filtre-bottom-btn[data-filter="all"]');
                    
                    if (btnAllFilter) btnAllFilter.classList.add('active');
                    if (btnAllBottom) btnAllBottom.classList.add('active');
                    
                    filterProjects('all');
                });
            }
        }
    }
    
    // Function to update active buttons
    function updateActiveButtons(clickedButton) {
        filtresBtns.forEach(btn => btn.classList.remove('active'));
        filtresBottomBtns.forEach(btn => btn.classList.remove('active'));
        
        clickedButton.classList.add('active');
        
        const category = clickedButton.dataset.filter;
        
        if (clickedButton.classList.contains('filtre-btn')) {
            const correspondingBottomButton = document.querySelector(`.filtre-bottom-btn[data-filter="${category}"]`);
            if (correspondingBottomButton) {
                correspondingBottomButton.classList.add('active');
            }
        } else {
            const correspondingTopButton = document.querySelector(`.filtre-btn[data-filter="${category}"]`);
            if (correspondingTopButton) {
                correspondingTopButton.classList.add('active');
            }
        }
    }
    
    // ========== GALLERY MANAGEMENT ==========
    
    // Function to load project images
    function loadProjectImages(projectId) {
        const projet = projetsData[projectId];
        galleryTrack.innerHTML = '';
        
        projet.images.forEach((image, index) => {
            const slide = document.createElement('div');
            slide.className = 'gallery-slide';
            
            const imgElement = document.createElement('img');
            imgElement.src = image;
            imgElement.alt = `${projet.titre} - Image ${index + 1}`;
            imgElement.className = 'gallery-image';
            imgElement.loading = 'lazy';
            
            imgElement.onerror = function() {
                console.error(`Unable to load image: ${image}`);
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzNCNEM1RiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiNGRkYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBub24gZm91bmQ8L3RleHQ+PC9zdmc+';
            };
            
            slide.appendChild(imgElement);
            galleryTrack.appendChild(slide);
        });
        
        totalImagesSpan.textContent = projet.images.length;
        currentImageIndex = 0;
        updateGalleryPosition();
        updateGalleryIndicator();
        createDotsIndicator();
    }
    
    // Function to update gallery position
    function updateGalleryPosition() {
        if (!currentProjet) return;
        
        const trackWidth = galleryTrack.clientWidth;
        const translateX = -currentImageIndex * trackWidth;
        
        galleryTrack.style.transform = `translateX(${translateX}px)`;
        updateGalleryIndicator();
        updateDotsIndicator();
    }
    
    // Function to update gallery indicator
    function updateGalleryIndicator() {
        currentImageSpan.textContent = currentImageIndex + 1;
    }
    
    // Function to change image with animation
    function changeImage(direction) {
        if (!currentProjet || isAnimating) return;
        
        const projet = projetsData[currentProjet];
        const totalImages = projet.images.length;
        
        let newIndex;
        if (direction === 'prev') {
            newIndex = (currentImageIndex - 1 + totalImages) % totalImages;
        } else {
            newIndex = (currentImageIndex + 1) % totalImages;
        }
        
        isAnimating = true;
        currentImageIndex = newIndex;
        
        updateGalleryPosition();
        
        setTimeout(() => {
            isAnimating = false;
        }, 400);
    }
    
    // Function to go to a specific image
    function goToImage(index) {
        if (!currentProjet || isAnimating) return;
        
        const projet = projetsData[currentProjet];
        if (index >= 0 && index < projet.images.length) {
            currentImageIndex = index;
            updateGalleryPosition();
        }
    }
    
    // ========== SWIPE GESTURES ON MOBILE ==========
    
    function initSwipeGestures() {
        const galleryContainer = document.querySelector('.gallery-container');
        
        if (!galleryContainer) return;
        
        galleryContainer.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        galleryContainer.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
    
    function handleSwipe() {
        const minSwipeDistance = 50;
        
        if (touchEndX < touchStartX - minSwipeDistance) {
            changeImage('next');
        } else if (touchEndX > touchStartX + minSwipeDistance) {
            changeImage('prev');
        }
    }
    
    // ========== POPUP MANAGEMENT ==========
    
    // Function to open popup
    function openPopup(projectId) {
        const projet = projetsData[projectId];
        currentProjet = projectId;
        
        popupProjetTitre.textContent = projet.titre;
        popupDescription.textContent = projet.description;
        popupContexte.textContent = projet.contexte;
        
        popupCategories.innerHTML = '';
        projet.categories.forEach(category => {
            const tag = document.createElement('span');
            tag.className = 'categorie-tag';
            tag.textContent = category;
            popupCategories.appendChild(tag);
        });
        
        popupTechnologies.innerHTML = '';
        projet.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = tech;
            popupTechnologies.appendChild(tag);
        });
        
        loadProjectImages(projectId);
        
        projetPopup.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            initSwipeGestures();
            updateGalleryPosition();
        }, 100);
    }
    
    // Function to close popup
    function closePopup() {
        projetPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentProjet = null;
        currentImageIndex = 0;
        isAnimating = false;
    }
    
    // ========== EVENT MANAGEMENT ==========
    
    // Handle clicks on filter buttons
    filtresBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.filter;
            updateActiveButtons(this);
            filterProjects(category);
        });
    });
    
    filtresBottomBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.filter;
            updateActiveButtons(this);
            filterProjects(category);
        });
    });
    
    // Handle "View project" buttons
    voirProjetBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-projet');
            if (projectId && projetsData[projectId]) {
                openPopup(projectId);
            }
        });
    });
    
    // Close popup
    if (popupCloseBtn) {
        popupCloseBtn.addEventListener('click', closePopup);
    }
    
    if (popupOverlay) {
        popupOverlay.addEventListener('click', closePopup);
    }
    
    // Gallery navigation
    if (galleryPrevBtn) {
        galleryPrevBtn.addEventListener('click', () => changeImage('prev'));
    }
    
    if (galleryNextBtn) {
        galleryNextBtn.addEventListener('click', () => changeImage('next'));
    }
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && projetPopup.style.display === 'block') {
            closePopup();
        }
        
        if (projetPopup.style.display === 'block') {
            if (e.key === 'ArrowLeft') {
                changeImage('prev');
            } else if (e.key === 'ArrowRight') {
                changeImage('next');
            }
        }
    });
    
    // Window resize
    window.addEventListener('resize', function() {
        if (currentProjet) {
            updateGalleryPosition();
        }
    });
    
    // ========== UTILITY FUNCTIONS ==========
    
    // Load thumbnails in cards
    function loadThumbnails() {
        const cardImages = document.querySelectorAll('.image-placeholder');
        
        cardImages.forEach(card => {
            const projectId = card.parentElement.parentElement.querySelector('.voir-projet-btn')?.dataset.projet;
            
            if (projectId && projetsData[projectId]) {
                const projet = projetsData[projectId];
                if (projet.images && projet.images.length > 0) {
                    card.innerHTML = `<img src="${projet.images[0]}" alt="${projet.titre}" class="projet-image-reelle">`;
                }
            }
        });
    }
    
    // Preload images
    function preloadImages() {
        Object.values(projetsData).forEach(projet => {
            projet.images.forEach(imageSrc => {
                const img = new Image();
                img.src = imageSrc;
            });
        });
    }
    
    // ========== INITIALIZATION ==========
    
    // Load thumbnails after page load
    window.addEventListener('load', function() {
        loadThumbnails();
        preloadImages();
    });
    
    // Initialize first filter
    if (filtresBtns.length > 0) {
        updateActiveButtons(filtresBtns[0]);
        filterProjects('all');
    }
});