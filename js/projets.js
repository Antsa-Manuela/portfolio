// js/projets.js - Version avec gestion améliorée des séparateurs

document.addEventListener('DOMContentLoaded', function() {
    
    // Données des projets
    const projetsData = {
        'temtops': {
            titre: 'TempOps',
            description: 'Application de signature électronique de documents avec modules de gestion et communication. (Stage à Tempus Donum 2023-2024)',
            contexte: 'Créer une application pour signer électroniquement des documents puis à l\'avenir ajouter des modules de gestion des documents (partage de document) et module de communication.',
            categories: ['UI/UX Design'],
            technologies: ['Figma', 'Prototypage'],
            images: ['./img/projects/tempos1.png', './img/projects/tempos2.png', './img/projects/tempos3.png']
        },
        'gosafetrip': {
            titre: 'Gosafetrip',
            description: 'Plateforme d\'assurance voyage intégrant l\'IA pour des services optimisés. (Stage à Tempus Donum 2023-2024)',
            contexte: 'Le but de la compagnie GOSAFETRIP est de développer un plan stratégique bien structuré couvrant les aspects clés de l\'assurance voyage, de l\'intelligence artificielle et des services associés. L\'objectif est de mettre en œuvre ce plan de manière à optimiser les différentes phases du projet.',
            categories: ['UI/UX Design'],
            technologies: ['Figma', 'Prototypage'],
            images: ['./img/projects/gosafetrip1.PNG', './img/projects/gosafetrip2.PNG', './img/projects/gosafetrip3.PNG']
        },
        'defi-assurance': {
            titre: 'Défi Assurance',
            description: 'Accompagnement RH pour des contrats d\'assurance durable et responsable. (Stage à Tempus Donum 2023-2024)',
            contexte: 'Consiste à accompagner les chefs d\'entreprise et les services RH dans l\'établissement de contrats d\'assurance durable et responsable, couvrant divers domaines tels que la mutuelle d\'entreprise, la prévoyance, la responsabilité civile professionnelle et l\'assurance de flotte automobile.',
            categories: ['UI/UX Design'],
            technologies: ['Figma', 'Prototypage'],
            images: ['./img/projects/defi1.png', './img/projects/defi2.png', './img/projects/defi3.png']
        },
        'ivak': {
            titre: 'i.vak',
            description: 'Annuaire scolaire numérique avec site web administratif et application mobile publique. (Stage à la DREN du Vakinankaratra 2025-2026)',
            contexte: 'La mission principale consistait à concevoir un annuaire scolaire numérique. Ce projet incluait le développement d\'un site web administratif et d\'une application mobile publique. Il répond à un besoin essentiel de centralisation et de modernisation de l\'information scolaire.',
            categories: ['Application Web', 'Mobile App'],
            technologies: ['Figma', 'Vue.js', 'Laravel', 'Bootstrap', 'Flutter', 'Dart', 'MySQL', 'PHP', 'OpenStreet Map'],
            images: ['./img/projects/ivak1.PNG', './img/projects/ivak2.PNG', './img/projects/ivak3.PNG']
        },
        'madassur': {
            titre: 'Mad\'Assur',
            description: 'Plateforme digitale connectant entreprises et assureurs à Madagascar. (Projet porte ouverte universitaire 2025 - Université de Vakinankaratra)',
            contexte: 'À Madagascar, les entreprises peinent à trouver une assurance adaptée à leurs besoins, tandis que les assureurs ont du mal à cibler leur clientèle. Les processus sont longs, peu transparents, et la communication est inefficace. Notre plateforme digitale connecte entreprises et assureurs à Madagascar pour faciliter la recherche, la comparaison et la souscription d\'assurances. Une solution intuitive, rapide et sécurisée pour découvrir les offres disponibles, comparer les meilleures assurances et échanger directement avec les assureurs.',
            categories: ['Application Web'],
            technologies: ['Figma', 'HTML - CSS', 'Javascript', 'PHP', 'MySQL'],
            images: ['./img/projects/madassur1.png', './img/projects/madassur2.png', './img/projects/madassur3.png']
        },
        'ebookkely': {
            titre: 'e.book.kely',
            description: 'Application mobile de réservation d\'hôtels à Vakinankaratra avec système de comparaison. (Projet de mémoire en vue de l\'obtention du diplôme de Licence 2025 - Université de Vakinankaratra)',
            contexte: 'Application mobile de réservation d\'hôtels à Vakinankaratra, avec système de comparaison des hôtels et interactions avec les hôtes.',
            categories: ['Application Mobile'],
            technologies: ['React Native', 'PHP', 'MySQL', 'OpenStreet Map'],
            images: ['./img/projects/ebook1.png', './img/projects/ebook2.jpg', './img/projects/ebook3.jpg']
        }
    };
    
    // Éléments du DOM
    const filtresBtns = document.querySelectorAll('.filtre-btn');
    const filtresBottomBtns = document.querySelectorAll('.filtre-bottom-btn');
    const projetCards = document.querySelectorAll('.projet-card');
    const separateurs = document.querySelectorAll('.separateur');
    const voirProjetBtns = document.querySelectorAll('.voir-projet-btn');
    const projetsGrid = document.querySelector('.projets-grid');
    
    // Éléments du popup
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
    
    // Variables pour la galerie
    let currentProjet = null;
    let currentImageIndex = 0;
    let touchStartX = 0;
    let touchEndX = 0;
    let isAnimating = false;
    let galleryDotsContainer = null;
    
    // ========== FONCTIONS DE BASE ==========
    
    // Fonction pour créer les points indicateurs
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
            dot.setAttribute('aria-label', `Aller à l'image ${index + 1}`);
            dot.addEventListener('click', () => goToImage(index));
            galleryDotsContainer.appendChild(dot);
        });
    }
    
    // Fonction pour mettre à jour les points indicateurs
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
    
    // ========== GESTION DES FILTRES AMÉLIORÉE ==========
    
    // Fonction de filtrage améliorée
    function filtrerProjets(categorie) {
        let visibleCardsCount = 0;
        let lastVisibleIndex = -1;
        
        // Première passe : montrer/cacher les cartes
        projetCards.forEach((card, index) => {
            const categoriesCard = card.dataset.category.split(' ');
            
            if (categorie === 'tous' || categoriesCard.includes(categorie)) {
                card.classList.remove('hidden');
                card.style.display = 'flex';
                visibleCardsCount++;
                lastVisibleIndex = index;
            } else {
                card.classList.add('hidden');
                card.style.display = 'none';
            }
        });
        
        // Deuxième passe : gérer les séparateurs intelligemment
        separateurs.forEach((separateur, index) => {
            // Le séparateur à l'index i sépare la carte i et i+1
            const carteAvant = projetCards[index];
            const carteApres = projetCards[index + 1];
            
            // Vérifier si les deux cartes sont visibles
            const avantVisible = carteAvant && !carteAvant.classList.contains('hidden');
            const apresVisible = carteApres && !carteApres.classList.contains('hidden');
            
            if (avantVisible && apresVisible) {
                // Deux cartes visibles côte à côte -> montrer le séparateur
                separateur.classList.remove('hidden');
                separateur.style.display = 'block';
            } else {
                // Pas deux cartes visibles côte à côte -> cacher le séparateur
                separateur.classList.add('hidden');
                separateur.style.display = 'none';
            }
        });
        
        // Message si aucun projet n'est visible
        afficherMessageAucunProjet(visibleCardsCount === 0, categorie);
    }
    
    // Fonction pour afficher un message quand aucun projet n'est visible
    function afficherMessageAucunProjet(aucunVisible, categorie) {
        // Supprimer tout message existant
        const ancienMessage = document.querySelector('.aucun-projet-message');
        if (ancienMessage) {
            ancienMessage.remove();
        }
        
        if (aucunVisible) {
            const message = document.createElement('div');
            message.className = 'aucun-projet-message';
            
            let texteCategorie = '';
            switch(categorie) {
                case 'uiux':
                    texteCategorie = 'UI/UX Design';
                    break;
                case 'web':
                    texteCategorie = 'Application Web';
                    break;
                case 'mobile':
                    texteCategorie = 'Application Mobile';
                    break;
                default:
                    texteCategorie = categorie;
            }
            
            message.innerHTML = `
                <div class="message-content">
                    <i class="fas fa-search"></i>
                    <h3>Aucun projet trouvé</h3>
                    <p>Il n'y a pas de projets dans la catégorie "${texteCategorie}" pour le moment.</p>
                    <button class="btn-tous-projets">Voir tous les projets</button>
                </div>
            `;
            
            projetsGrid.appendChild(message);
            
            // Ajouter l'événement au bouton
            const btnTous = message.querySelector('.btn-tous-projets');
            if (btnTous) {
                btnTous.addEventListener('click', function() {
                    // Retirer la classe active de tous les boutons
                    filtresBtns.forEach(btn => btn.classList.remove('active'));
                    filtresBottomBtns.forEach(btn => btn.classList.remove('active'));
                    
                    // Activer le bouton "Tous"
                    const btnTousFilter = document.querySelector('.filtre-btn[data-filter="tous"]');
                    const btnTousBottom = document.querySelector('.filtre-bottom-btn[data-filter="tous"]');
                    
                    if (btnTousFilter) btnTousFilter.classList.add('active');
                    if (btnTousBottom) btnTousBottom.classList.add('active');
                    
                    filtrerProjets('tous');
                });
            }
        }
    }
    
    // Fonction pour mettre à jour les boutons actifs
    function mettreAJourBoutonsActifs(boutonClique) {
        filtresBtns.forEach(btn => btn.classList.remove('active'));
        filtresBottomBtns.forEach(btn => btn.classList.remove('active'));
        
        boutonClique.classList.add('active');
        
        const categorie = boutonClique.dataset.filter;
        
        if (boutonClique.classList.contains('filtre-btn')) {
            const boutonCorrespondantBas = document.querySelector(`.filtre-bottom-btn[data-filter="${categorie}"]`);
            if (boutonCorrespondantBas) {
                boutonCorrespondantBas.classList.add('active');
            }
        } else {
            const boutonCorrespondantHaut = document.querySelector(`.filtre-btn[data-filter="${categorie}"]`);
            if (boutonCorrespondantHaut) {
                boutonCorrespondantHaut.classList.add('active');
            }
        }
    }
    
    // ========== GESTION DE LA GALERIE ==========
    
    // Fonction pour charger les images d'un projet
    function chargerImagesProjet(projetId) {
        const projet = projetsData[projetId];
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
                console.error(`Impossible de charger l'image: ${image}`);
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzNCNEM1RiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiNGRkYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBub24gdHJvdXbDqWU8L3RleHQ+PC9zdmc+';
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
    
    // Fonction pour mettre à jour la position de la galerie
    function updateGalleryPosition() {
        if (!currentProjet) return;
        
        const trackWidth = galleryTrack.clientWidth;
        const translateX = -currentImageIndex * trackWidth;
        
        galleryTrack.style.transform = `translateX(${translateX}px)`;
        updateGalleryIndicator();
        updateDotsIndicator();
    }
    
    // Fonction pour mettre à jour l'indicateur de la galerie
    function updateGalleryIndicator() {
        currentImageSpan.textContent = currentImageIndex + 1;
    }
    
    // Fonction pour changer d'image avec animation
    function changerImage(direction) {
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
    
    // Fonction pour aller à une image spécifique
    function goToImage(index) {
        if (!currentProjet || isAnimating) return;
        
        const projet = projetsData[currentProjet];
        if (index >= 0 && index < projet.images.length) {
            currentImageIndex = index;
            updateGalleryPosition();
        }
    }
    
    // ========== GESTION DU SWIPE SUR MOBILE ==========
    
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
            changerImage('next');
        } else if (touchEndX > touchStartX + minSwipeDistance) {
            changerImage('prev');
        }
    }
    
    // ========== GESTION DU POPUP ==========
    
    // Fonction pour ouvrir le popup
    function ouvrirPopup(projetId) {
        const projet = projetsData[projetId];
        currentProjet = projetId;
        
        popupProjetTitre.textContent = projet.titre;
        popupDescription.textContent = projet.description;
        popupContexte.textContent = projet.contexte;
        
        popupCategories.innerHTML = '';
        projet.categories.forEach(categorie => {
            const tag = document.createElement('span');
            tag.className = 'categorie-tag';
            tag.textContent = categorie;
            popupCategories.appendChild(tag);
        });
        
        popupTechnologies.innerHTML = '';
        projet.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = tech;
            popupTechnologies.appendChild(tag);
        });
        
        chargerImagesProjet(projetId);
        
        projetPopup.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            initSwipeGestures();
            updateGalleryPosition();
        }, 100);
    }
    
    // Fonction pour fermer le popup
    function fermerPopup() {
        projetPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentProjet = null;
        currentImageIndex = 0;
        isAnimating = false;
    }
    
    // ========== GESTION DES ÉVÉNEMENTS ==========
    
    // Gestion des clics sur les boutons de filtre
    filtresBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const categorie = this.dataset.filter;
            mettreAJourBoutonsActifs(this);
            filtrerProjets(categorie);
        });
    });
    
    filtresBottomBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const categorie = this.dataset.filter;
            mettreAJourBoutonsActifs(this);
            filtrerProjets(categorie);
        });
    });
    
    // Gestion des boutons "Voir le projet"
    voirProjetBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const projetId = this.getAttribute('data-projet');
            if (projetId && projetsData[projetId]) {
                ouvrirPopup(projetId);
            }
        });
    });
    
    // Fermer le popup
    if (popupCloseBtn) {
        popupCloseBtn.addEventListener('click', fermerPopup);
    }
    
    if (popupOverlay) {
        popupOverlay.addEventListener('click', fermerPopup);
    }
    
    // Navigation de la galerie
    if (galleryPrevBtn) {
        galleryPrevBtn.addEventListener('click', () => changerImage('prev'));
    }
    
    if (galleryNextBtn) {
        galleryNextBtn.addEventListener('click', () => changerImage('next'));
    }
    
    // Fermer avec la touche Échap
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && projetPopup.style.display === 'block') {
            fermerPopup();
        }
        
        if (projetPopup.style.display === 'block') {
            if (e.key === 'ArrowLeft') {
                changerImage('prev');
            } else if (e.key === 'ArrowRight') {
                changerImage('next');
            }
        }
    });
    
    // Redimensionnement de la fenêtre
    window.addEventListener('resize', function() {
        if (currentProjet) {
            updateGalleryPosition();
        }
    });
    
    // ========== FONCTIONS UTILITAIRES ==========
    
    // Charger les miniatures dans les cartes
    function chargerMiniatures() {
        const cartesImages = document.querySelectorAll('.image-placeholder');
        
        cartesImages.forEach(carte => {
            const projetId = carte.parentElement.parentElement.querySelector('.voir-projet-btn')?.dataset.projet;
            
            if (projetId && projetsData[projetId]) {
                const projet = projetsData[projetId];
                if (projet.images && projet.images.length > 0) {
                    carte.innerHTML = `<img src="${projet.images[0]}" alt="${projet.titre}" class="projet-image-reelle">`;
                }
            }
        });
    }
    
    // Précharger les images
    function preloadImages() {
        Object.values(projetsData).forEach(projet => {
            projet.images.forEach(imageSrc => {
                const img = new Image();
                img.src = imageSrc;
            });
        });
    }
    
    // ========== INITIALISATION ==========
    
    // Charger les miniatures après le chargement de la page
    window.addEventListener('load', function() {
        chargerMiniatures();
        preloadImages();
    });
    
    // Initialiser le premier filtre
    if (filtresBtns.length > 0) {
        mettreAJourBoutonsActifs(filtresBtns[0]);
        filtrerProjets('tous');
    }
});