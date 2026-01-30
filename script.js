/**
 * Génère dynamiquement toutes les sections d’animés
 * à partir des données contenues dans animesData
 */
function generateAnimeSections() {

    // Conteneur principal qui recevra toutes les sections
    const container = document.getElementById('anime-sections');

    // Parcours de chaque animé dans les données JSON
    animesData.forEach(anime => {

        // Création d’une section HTML pour un animé
        const section = document.createElement('section');
        section.className = 'section anime-section';

        // Injection du contenu HTML de la section
        section.innerHTML = `
            <!-- Image de fond -->
            <div class="anime-background">
                <img src="${anime.backgroundUrl}" alt="${anime.title}">
            </div>

            <!-- Couche colorée par-dessus l’image -->
            <div class="anime-overlay" style="background:${anime.overlayColor}"></div>

            <!-- Contenu principal -->
            <div class="anime-content">
                <h2 class="anime-title reveal">${anime.title}</h2>

                <p class="anime-description reveal">
                    ${anime.description}
                </p>

                <!-- Bouton pour ouvrir le trailer -->
                <div class="anime-actions reveal">
                    <button class="anime-trailer-btn" onclick="openTrailer('${anime.trailerUrl}')">
                        ▶ Voir le trailer
                    </button>
                </div>

                <h3 class="characters-title reveal">
                    ✨ Le casting ✨
                </h3>

                <!-- Grille des personnages -->
                <div class="characters-grid">
                    ${
                        // Génération dynamique des cartes personnages
                        anime.characters.map(char => `
                            <div class="character-card reveal">
                                <img
                                    src="${char.imageUrl}"
                                    alt="${char.name}"
                                    class="character-img"
                                    onclick="openZoom(
                                        '${char.imageUrl}',
                                        '${char.name}',
                                        '${char.imageSourceText}',
                                        '${char.imageSourceUrl}'
                                    )"
                                />
                                <div class="character-name">${char.name}</div>
                                <div class="character-role">${char.role}</div>
                                <div class="character-desc">${char.desc}</div>
                            </div>
                        `).join('')
                    }
                </div>

                <!-- Source des informations -->
                <div class="anime-source reveal">
                    Source :
                    <a href="${anime.sourceUrl}" target="_blank" rel="noopener">
                        ${anime.sourceText}
                    </a>
                </div>

            </div>
        `;

        // Ajout de la section dans le DOM
        container.appendChild(section);
    });
}

/***************************************
 * ZOOM IMAGE AVEC SOURCE CLIQUABLE
 ***************************************/

/**
 * Ouvre une modale contenant une image agrandie
 * et éventuellement un lien vers la source
 */
function openZoom(imageSrc, caption, sourceText = "", sourceLink = "") {

    // Mise à jour de l’image et du titre
    document.getElementById('zoom-image').src = imageSrc;
    document.getElementById('zoom-caption').textContent = caption;

    const sourceContainer = document.getElementById('zoom-source');

    // Affichage de la source seulement si elle existe
    if (sourceText && sourceLink) {
        sourceContainer.innerHTML = `Source :
            <a href="${sourceLink}" target="_blank" rel="noopener noreferrer">
                ${sourceText}
            </a>`;
    } else {
        sourceContainer.textContent = "";
    }

    // Affichage de la modale
    document.getElementById('zoom-modal').classList.add('active');
}

/**
 * Ferme la modale de zoom
 */
function closeZoom() {
    document.getElementById('zoom-modal').classList.remove('active');
}

/***************************************
 * PRÉVISUALISATION FORMULAIRE
 ***************************************/

/**
 * Affiche une prévisualisation de l’image saisie
 * dans le formulaire de contribution
 */
function showPreview() {
    const title = document.getElementById('anime-title').value;
    const image = document.getElementById('anime-url').value;

    // Vérification des champs obligatoires
    if (!title || !image) {
        alert("Merci de remplir le titre et l’image.");
        return;
    }

    // Réutilisation de la modale de zoom
    openZoom(image, title + " – Prévisualisation");
}

/***************************************
 * MENTIONS LÉGALES
 ***************************************/

/**
 * Ouvre la modale des mentions légales
 */
function openLegal() {
    document.getElementById('legal-modal').classList.add('active');
}

/**
 * Ferme la modale des mentions légales
 */
function closeLegal() {
    document.getElementById('legal-modal').classList.remove('active');
}

/***************************************
 * VALIDATION DU FORMULAIRE
 ***************************************/

document.getElementById("contribute-form").addEventListener("submit", function (e) {

    // Empêche l’envoi classique du formulaire
    e.preventDefault();

    let valid = true;
    const formMessage = document.getElementById("form-message");
    formMessage.textContent = "";

    // Validation de chaque champ
    this.querySelectorAll(".form-group").forEach(group => {
        const input = group.querySelector("input, textarea");
        const error = group.querySelector(".error-message");

        error.textContent = "";

        // Vérification HTML5
        if (!input.checkValidity()) {
            valid = false;

            if (input.value.trim() === "") {
                error.textContent = "Ce champ est obligatoire.";
            } else if (input.type === "url") {
                error.textContent = "Veuillez saisir une URL valide.";
            } else if (input.maxLength > 0) {
                error.textContent = `Nombre de caractères dépassé (${input.maxLength} max).`;
            }
        }
    });

    // Message global en cas d’erreur
    if (!valid) {
        formMessage.textContent = " Le formulaire contient des erreurs.";
        return;
    }

    // Message de succès
    formMessage.textContent = "✅ Merci ! Votre proposition a bien été prise en compte.";
    this.reset();
});

/***************************************
 * FERMETURE DES MODALES AU CLIC EXTÉRIEUR
 ***************************************/

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

/***************************************
 * APPARITION PROGRESSIVE DES ÉLÉMENTS
 ***************************************/

/**
 * Active les animations lorsque les éléments
 * entrent dans la zone visible de l’écran
 */
function initRevealAnimations() {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/***************************************
 * BOUTON RETOUR EN HAUT
 ***************************************/

const scrollTopBtn = document.getElementById('scrollTopBtn');

// Affiche le bouton après un certain scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight * 0.5) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// Scroll fluide vers le haut
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/***************************************
 * CHARGEMENT GLOBAL DES DONNÉES
 ***************************************/

// Tableau global des animés
let animesData = [];

// Chargement du fichier JSON
fetch('data.json')
    .then(res => res.json())
    .then(data => {
        animesData = data;
        generateAnimeSections();
        initRevealAnimations();
    })
    .catch(err => console.error("Erreur chargement JSON :", err));
