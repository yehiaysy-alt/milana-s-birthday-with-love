
// =====================================
// EVERBLOOM — MAIN JAVASCRIPT
// =====================================

const translations = {
    en: {
        welcomeEyebrow: "A LITTLE WORLD MADE OF MAGIC",
        tagline: "A Bouquet That Never Fades",
        welcomeMessage: "Somewhere between dreams and starlight,\na little garden is waiting for you.",
        enterButton: "ENTER THE GARDEN",
        welcomeFooter: "Made with a little bit of magic",

        gardenEyebrow: "A PLACE JUST FOR YOU",
        gardenTitle: "Welcome to the Garden",
        gardenSubtitle: "Every flower here has its own little story.",
        gardenNote: "Some things are too beautiful to fade.",
        gardenFooter: "A little garden, filled with endless wishes.",

        letterIntro: "THERE IS SOMETHING FOR YOU...",
        letterHeading: "A LITTLE BIRTHDAY LETTER",
        letterTitle: "Happy Birthday!",
        letterMessage:
            "May your days be filled with happiness,\n" +
            "your dreams with endless possibilities,\n" +
            "and your world with beautiful little moments.\n\n" +
            "Keep shining, keep smiling,\n" +
            "and never stop being yourself.\n\n" +
            "You deserve a world as beautiful\n" +
            "as the flowers in this garden.",
        letterSignature: "With warm wishes ✧",
        openLetter: "OPEN YOUR LETTER",
        closeLetter: "CLOSE YOUR LETTER",

        galleryEyebrow: "LITTLE MOMENTS, FOREVER",
        galleryTitle: "A Garden of Memories",
        galleryDescription: "Every picture holds a little piece of a beautiful story.",
        emptyGallery: "Your beautiful memories will bloom here.",
        uploadButton: "ADD YOUR MEMORIES",
        uploadHint: "Choose pictures from your device.",
        removePhoto: "Remove this photo",

        finalFooter: "May your world always bloom. ✧"
    },

    ru: {
        welcomeEyebrow: "МАЛЕНЬКИЙ МИР, СОЗДАННЫЙ ИЗ ВОЛШЕБСТВА",
        tagline: "Букет, который никогда не завянет",
        welcomeMessage: "Где-то между мечтами и звёздным светом\nмаленький сад ждёт тебя.",
        enterButton: "ВОЙТИ В САД",
        welcomeFooter: "Создано с капелькой волшебства",

        gardenEyebrow: "МЕСТО, СОЗДАННОЕ ДЛЯ ТЕБЯ",
        gardenTitle: "Добро пожаловать в сад",
        gardenSubtitle: "У каждого цветка здесь своя маленькая история.",
        gardenNote: "Некоторые вещи слишком прекрасны, чтобы увядать.",
        gardenFooter: "Маленький сад, полный бесконечных желаний.",

        letterIntro: "ЗДЕСЬ ЕСТЬ НЕЧТО ОСОБЕННОЕ ДЛЯ ТЕБЯ...",
        letterHeading: "МАЛЕНЬКОЕ ПИСЬМО НА ДЕНЬ РОЖДЕНИЯ",
        letterTitle: "С днём рождения!",
        letterMessage:
            "Пусть каждый твой день будет наполнен счастьем,\n" +
            "пусть мечты открывают новые возможности,\n" +
            "а мир дарит прекрасные мгновения.\n\n" +
            "Продолжай сиять, улыбаться\n" +
            "и всегда оставайся собой.\n\n" +
            "Ты заслуживаешь мира,\n" +
            "такого же прекрасного, как цветы в этом саду.",
        letterSignature: "С самыми тёплыми пожеланиями ✧",
        openLetter: "ОТКРЫТЬ ПИСЬМО",
        closeLetter: "ЗАКРЫТЬ ПИСЬМО",

        galleryEyebrow: "МАЛЕНЬКИЕ МОМЕНТЫ НАВСЕГДА",
        galleryTitle: "Сад воспоминаний",
        galleryDescription: "В каждой фотографии хранится частичка прекрасной истории.",
        emptyGallery: "Здесь расцветут твои прекрасные воспоминания.",
        uploadButton: "ДОБАВИТЬ ФОТОГРАФИИ",
        uploadHint: "Выбери фотографии со своего устройства.",
        removePhoto: "Удалить фотографию",

        finalFooter: "Пусть твой мир всегда цветёт. ✧"
    }
};

// =====================================
// LANGUAGE SYSTEM
// =====================================

let currentLanguage = "en";
let isLetterOpen = false;

const languageButtons = document.querySelectorAll(".language-button");

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.dataset.translate;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    languageButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.lang === language);
    });

    updateLetterButton();
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});

// =====================================
// WELCOME → GARDEN
// =====================================

const enterButton = document.getElementById("enterGarden");
const welcomeScreen = document.getElementById("welcomeScreen");
const gardenScreen = document.getElementById("gardenScreen");

enterButton.addEventListener("click", () => {
    welcomeScreen.style.opacity = "0";
    welcomeScreen.style.transform = "translateY(-20px)";
    welcomeScreen.style.pointerEvents = "none";

    setTimeout(() => {
        welcomeScreen.style.display = "none";
        gardenScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 900);
});

// =====================================
// STARS
// =====================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 95; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > .5 ? "✦" : "·";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.fontSize = `${Math.random() * 10 + 5}px`;

    star.style.setProperty("--duration", `${Math.random() * 3 + 2}s`);
    star.style.setProperty("--delay", `${Math.random() * 4}s`);

    starsContainer.appendChild(star);
}

// =====================================
// FIREFLIES
// =====================================

const firefliesContainer = document.getElementById("fireflies");

for (let i = 0; i < 22; i++) {
    const firefly = document.createElement("span");

    firefly.className = "firefly";
    firefly.style.left = `${Math.random() * 100}%`;
    firefly.style.top = `${Math.random() * 100}%`;

    firefly.style.setProperty("--duration", `${Math.random() * 5 + 4}s`);
    firefly.style.setProperty("--move-x", `${Math.random() * 100 - 50}px`);
    firefly.style.setProperty("--move-y", `${Math.random() * 100 - 50}px`);

    firefliesContainer.appendChild(firefly);
}

// =====================================
// FALLING PETALS
// =====================================

const petalsContainer = document.getElementById("petals");

for (let i = 0; i < 18; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;

    petal.style.setProperty("--duration", `${Math.random() * 12 + 10}s`);
    petal.style.setProperty("--delay", `${Math.random() * -20}s`);
    petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);

    petalsContainer.appendChild(petal);
}

// =====================================
// ENCHANTED LETTER
// =====================================

const openLetterButton = document.getElementById("openLetterButton");
const envelope = document.getElementById("envelope");

function updateLetterButton() {
    const text = isLetterOpen
        ? translations[currentLanguage].closeLetter
        : translations[currentLanguage].openLetter;

    openLetterButton.querySelector("span").textContent = text;
}

openLetterButton.addEventListener("click", () => {
    isLetterOpen = !isLetterOpen;
    envelope.classList.toggle("open", isLetterOpen);
    updateLetterButton();
});

// =====================================
// MEMORY GALLERY
// =====================================

const photoInput = document.getElementById("photoInput");
const memoryGallery = document.getElementById("memoryGallery");
const emptyGallery = document.getElementById("emptyGallery");

const memoryPhotos = [];

function updateEmptyGallery() {
    emptyGallery.style.display = memoryPhotos.length === 0 ? "block" : "none";
}

function createMemoryCard(file) {
    const imageURL = URL.createObjectURL(file);

    const card = document.createElement("article");
    card.className = "memory-card";

    const tilt = (Math.random() * 5 - 2.5).toFixed(2);
    card.style.setProperty("--tilt", `${tilt}deg`);

    const image = document.createElement("img");
    image.className = "memory-photo";
    image.src = imageURL;
    image.alt = "A memory";

    const caption = document.createElement("p");
    caption.className = "memory-caption";
    caption.textContent = currentLanguage === "ru"
        ? "Прекрасное мгновение"
        : "A beautiful moment";

    const removeButton = document.createElement("button");
    removeButton.className = "memory-remove";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.title = translations[currentLanguage].removePhoto;
    removeButton.setAttribute("aria-label", translations[currentLanguage].removePhoto);

    const photoData = {
        file,
        imageURL,
        card,
        caption,
        removeButton
    };

    removeButton.addEventListener("click", () => {
        const index = memoryPhotos.indexOf(photoData);

        if (index !== -1) {
            memoryPhotos.splice(index, 1);
        }

        URL.revokeObjectURL(imageURL);
        card.remove();
        updateEmptyGallery();
    });

    card.append(image, caption, removeButton);

    memoryPhotos.push(photoData);
    memoryGallery.appendChild(card);

    updateEmptyGallery();
}

photoInput.addEventListener("change", event => {
    const files = Array.from(event.target.files);

    files.forEach(file => {
        if (!file.type.startsWith("image/")) return;
        createMemoryCard(file);
    });

    photoInput.value = "";
});

// Update captions and remove-button labels when language changes.
function updateGalleryLanguage() {
    memoryPhotos.forEach(photo => {
        photo.caption.textContent = currentLanguage === "ru"
            ? "Прекрасное мгновение"
            : "A beautiful moment";

        photo.removeButton.title = translations[currentLanguage].removePhoto;
        photo.removeButton.setAttribute(
            "aria-label",
            translations[currentLanguage].removePhoto
        );
    });
}

// =====================================
// INITIAL SETTINGS
// =====================================

const originalChangeLanguage = changeLanguage;

changeLanguage = function(language) {
    originalChangeLanguage(language);
    updateGalleryLanguage();
};

changeLanguage("en");
updateEmptyGallery();

console.log("EVERBLOOM is ready to bloom ✧");
