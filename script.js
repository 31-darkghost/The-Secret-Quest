// ==========================================
// THE SECRET QUEST
// SCRIPT PRINCIPAL
// ==========================================


// 1. LES 7 DOSSIERS

const missions = [

    {
        title: "Le dossier de lecture 📚",
        subtitle: "Une première piste vient d'être découverte.",
        question: "Quel genre de livre notre suspecte préfère-t-elle ?",
        options: ["Romance", "Policier", "Aventure"],
        answer: 0,
        hint: "Les histoires qui font battre le cœur ont une place particulière dans sa bibliothèque.",
        reveal: "Notre suspecte adore les romances et les histoires d'amour.",
        brownWrong: "Non, non ! Ce n'est absolument pas la bonne piste. Je l'avais pourtant presque trouvée !",
        biscuitWrong: "Il a encore confondu ses propres goûts avec ceux de la suspecte.",
        brownCorrect: "EXCELLENT ! Je savais que cette enquête était entre de bonnes mains.",
        biscuitCorrect: "Une bonne réponse. Je commence à être impressionné."
    },

    {
        title: "Le dossier de l'évasion 🏕️",
        subtitle: "Les enquêteurs s'intéressent à ses escapades.",
        question: "On donne à notre suspecte un week-end entièrement libre. Quelle proposition lui ferait le plus plaisir ?",
        options: ["Hôtel & spa", "Randonnée & camping", "Visite d'une ville"],
        answer: 1,
        hint: "Imaginez un sac à dos, des paysages et une nuit sous les étoiles.",
        reveal: "Elle aime la randonnée, le camping et les escapades en pleine nature.",
        brownWrong: "J'avais préparé une carte de randonnée... pour rien ? Quelle humiliation.",
        biscuitWrong: "Inspecteur, votre sens de l'orientation est remis en question.",
        brownCorrect: "Une vraie aventurière ! Je vais devoir acheter une boussole.",
        biscuitCorrect: "Je valide cette piste. Mais je ne promets pas de porter les sacs."
    },

    {
        title: "Le dossier hautement confidentiel 🧀",
        subtitle: "Une information très importante a été retrouvée.",
        question: "Les enquêteurs ont découvert une faiblesse que notre suspecte ne cherche même pas à cacher. De quoi s'agit-il ?",
        options: ["Chocolat", "Pâtisseries", "Fromage"],
        answer: 2,
        hint: "Cette passion existe en centaines de variétés.",
        reveal: "Elle adore le fromage !",
        brownWrong: "Comment avons-nous pu passer à côté d'un détail aussi important ?!",
        biscuitWrong: "Je propose une réunion d'urgence. Brown a encore besoin de formation.",
        brownCorrect: "DOSSIER RÉSOLU ! Cette fois, je mérite une médaille.",
        biscuitCorrect: "Bon travail. Pour une fois, je n'ai rien à redire."
    },

    {
        title: "Le dossier de l'adrénaline 🎬",
        subtitle: "Une nouvelle piste concerne ses soirées cinéma.",
        question: "Quel film notre suspecte choisirait-elle pour une soirée cinéma ?",
        options: ["Action", "Romance", "Fantastique"],
        answer: 0,
        hint: "Elle aime quand ça bouge, quand il y a du suspense et des surprises.",
        reveal: "Elle adore les films d'action et les histoires pleines de rebondissements.",
        brownWrong: "Je refuse de croire que mon instinct de détective m'a encore abandonné.",
        biscuitWrong: "Je pense qu'on devrait changer d'inspecteur.",
        brownCorrect: "ACTION ! SUSPENSE ! REBONDISSEMENTS !",
        biscuitCorrect: "Enfin une piste qui ne nous mène pas dans une impasse."
    },

    {
        title: "Une passion mystérieuse 🔎",
        subtitle: "Les enquêteurs ont découvert une activité favorite.",
        question: "Quelle activité notre suspecte aimerait-elle pratiquer pendant son temps libre ?",
        options: ["Escalade", "Équitation", "Kayak"],
        answer: 1,
        hint: "Cette activité nécessite une monture et beaucoup de complicité.",
        reveal: "Notre suspecte adore faire du cheval !",
        brownWrong: "Attendez... j'avais pourtant dessiné un cheval sur mon tableau !",
        biscuitWrong: "Un dessin n'est pas une preuve, inspecteur.",
        brownCorrect: "J'AI TROUVÉ ! Appelez la presse !",
        biscuitCorrect: "Ne prenez pas trop la grosse tête, Brown."
    },

    {
        title: "Le dossier du compagnon de lecture 📖",
        subtitle: "Un objet appartenant à la suspecte a été retrouvé.",
        question: "Quel objet notre suspecte emporte-t-elle volontiers partout ?",
        options: ["Appareil photo", "Écouteurs", "Livre"],
        answer: 2,
        hint: "Il suffit de quelques pages pour s'évader dans un autre univers.",
        reveal: "Notre suspecte aime particulièrement la lecture.",
        brownWrong: "J'ai beau examiner les indices, je n'arrive toujours pas à trouver la bonne réponse.",
        biscuitWrong: "Cette enquête commence à devenir compliquée pour notre inspecteur.",
        brownCorrect: "Une nouvelle piste validée ! On approche du grand secret !",
        biscuitCorrect: "Je crois que même moi, je commence à comprendre."
    },

    {
        title: "Le dossier des saisons ❄️",
        subtitle: "Le dernier dossier avant la révélation.",
        question: "Si notre suspecte devait choisir une saison pour vivre toute l'année, laquelle choisirait-elle ?",
        options: ["Été", "Printemps", "Hiver", "Automne"],
        answer: 2,
        hint: "Pensez au froid, aux pulls confortables et à l'ambiance hivernale.",
        reveal: "Sa saison préférée est l'hiver !",
        brownWrong: "C'est le dernier dossier et je viens de perdre toute ma crédibilité...",
        biscuitWrong: "Je crois que nous allons devoir relire toute l'enquête.",
        brownCorrect: "C'EST TERMINÉ ! J'AI RÉUSSI ! Enfin... NOUS avons réussi !",
        biscuitCorrect: "Je reconnais que c'était une belle enquête. Même avec Brown."
    }

];


// 2. LES INDICES PERSONNELS

const personalClues = [
    {
        after: 1,
        text: "La personne recherchée possède un sourire qui semble avoir beaucoup de valeur aux yeux de quelqu'un…"
    },
    {
        after: 3,
        text: "Nos détectives ont découvert que la personne recherchée adore les romances, les aventures et les escapades en pleine nature."
    },
    {
        after: 5,
        text: "Dernière découverte : la personne recherchée est aussi celle qui a imaginé cette enquête pour vous offrir une surprise."
    }
];


// 3. IMAGES DES OURS

const bearImages = {
    normal: "images/ours-suspects.webp",
    confused: "images/ours-confus.webp",
    laughing: "images/ours-pleurs_rire.webp",
    victory: "images/ours-victoire.webp",
    sleepy: "images/ours-sommeil.webp",
    panic: "images/ours-panique.webp"
};


// 4. RÉCUPÉRATION DES ÉLÉMENTS HTML

const home = document.getElementById("home");
const game = document.getElementById("game");
const clueScreen = document.getElementById("clueScreen");
const finalScreen = document.getElementById("finalScreen");
const birthdayScreen = document.getElementById("birthdayScreen");
const letterScreen = document.getElementById("letterScreen");

const startBtn = document.getElementById("startBtn");
const checkBtn = document.getElementById("checkBtn");
const hintBtn = document.getElementById("hintBtn");
const nextBtn = document.getElementById("nextBtn");
const continueClueBtn = document.getElementById("continueClueBtn");

const birthdayBtn = document.getElementById("birthdayBtn");
const giftBtn = document.getElementById("giftBtn");

const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const successArea = document.getElementById("successArea");
const successMessage = document.getElementById("successMessage");

const brownBear = document.querySelector("#brownBearSide img");
const biscuitBear = document.querySelector("#biscuitBearSide img");

const brownBearCard = document.getElementById("brownBearSide");
const biscuitBearCard = document.getElementById("biscuitBearSide");

const brownMessage = document.getElementById("brownMessage");
const biscuitMessage = document.getElementById("biscuitMessage");


// 5. VARIABLES DU JEU

let currentMission = 0;
let selectedAnswer = null;
let answered = false;
let hintUsed = false;
let nextDestination = "game";


// 6. CHANGER DE PAGE

function showScreen(screen) {

    [home, game, clueScreen, finalScreen, birthdayScreen, letterScreen].forEach(section => {
        section.classList.remove("active");
    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 7. CHANGER LES RÉACTIONS DES OURS

function setBears(mood, brownText, biscuitText) {

    const image = bearImages[mood] || bearImages.normal;

    brownBear.src = image;
    biscuitBear.src = image;

    brownMessage.textContent = brownText;
    biscuitMessage.textContent = biscuitText;

    [brownBearCard, biscuitBearCard].forEach(bear => {

        bear.classList.remove("bear-react");

        void bear.offsetWidth;

        bear.classList.add("bear-react");

    });

}

// 8. CHARGER UNE QUESTION

function loadMission() {

    const mission = missions[currentMission];

    selectedAnswer = null;
    answered = false;
    hintUsed = false;

    document.getElementById("stageHeading").textContent = mission.title;
    document.getElementById("stageSubtitle").textContent = mission.subtitle;

    document.getElementById("stageNumber").textContent =
        `DOSSIER ${String(currentMission + 1).padStart(2, "0")}`;

    document.getElementById("progressText").textContent =
        `${currentMission + 1} / ${missions.length}`;

    document.getElementById("progressFill").style.width =
        `${((currentMission + 1) / missions.length) * 100}%`;

    document.getElementById("clueNumber").textContent =
        `N° ${String(currentMission + 1).padStart(3, "0")}`;

    document.getElementById("clueTitle").textContent = mission.title;
    document.getElementById("riddleText").textContent = mission.question;

    // Création des choix de réponses

    answerOptions.innerHTML = "";

    mission.options.forEach((option, index) => {

        const label = document.createElement("label");
        label.className = "answer-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        const text = document.createElement("span");
        text.textContent = option;

        radio.addEventListener("change", () => {

            selectedAnswer = index;

            document.querySelectorAll(".answer-option").forEach(item => {
                item.classList.remove("selected");
            });

            label.classList.add("selected");

        });

        label.appendChild(radio);
        label.appendChild(text);

        answerOptions.appendChild(label);

    });

    // Réinitialisation de l'affichage

    checkBtn.classList.remove("hidden");
    hintBtn.classList.remove("hidden");

    hintBtn.disabled = false;
    hintBtn.textContent = "🔎 Demander un indice";

    answerOptions.classList.remove("hidden");
    successArea.classList.add("hidden");

    feedback.textContent = "";
    feedback.className = "feedback";

    setBears(
        "normal",
        "Je prends cette affaire très au sérieux.",
        "Je surveille la situation. De loin."
    );

}


// 9. VÉRIFIER LA RÉPONSE

function checkAnswer() {

    if (answered) return;

    if (selectedAnswer === null) {

        feedback.textContent = "Vous devez choisir une réponse, détective !";
        feedback.className = "feedback error";

        setBears(
            "confused",
            "Il manque une petite chose...",
            "La réponse ne va pas apparaître toute seule."
        );

        return;
    }

    const mission = missions[currentMission];

    if (selectedAnswer === mission.answer) {
        correctAnswer();
    } else {
        wrongAnswer();
    }

}


// 10. MAUVAISE RÉPONSE

function wrongAnswer() {

    const mission = missions[currentMission];

    feedback.textContent = "❌ Mauvaise piste ! Essayez encore.";
    feedback.className = "feedback error";

    setBears(
        "panic",
        mission.brownWrong,
        mission.biscuitWrong
    );

    const card = document.querySelector(".clue-card");

    card.classList.remove("bear-react");

    void card.offsetWidth;

    card.classList.add("bear-react");

}


// 11. BONNE RÉPONSE

function correctAnswer() {

    const mission = missions[currentMission];

    answered = true;

    feedback.textContent = "✓ Bonne réponse !";
    feedback.className = "feedback success";

    answerOptions.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    checkBtn.classList.add("hidden");
    hintBtn.classList.add("hidden");

    successMessage.textContent = mission.reveal;
    successArea.classList.remove("hidden");

    setBears(
        "victory",
        mission.brownCorrect,
        mission.biscuitCorrect
    );

    if (currentMission === missions.length - 1) {
        nextBtn.textContent = "Découvrir la vérité ✨";
    } else {
        nextBtn.textContent = "Dossier suivant ➜";
    }

}


// 12. DONNER UN INDICE

function giveHint() {

    if (answered || hintUsed) return;

    const mission = missions[currentMission];

    feedback.textContent = "🔎 INDICE : " + mission.hint;
    feedback.className = "feedback";

    hintUsed = true;

    setBears(
        "confused",
        "Je vous donne un petit coup de main.",
        "Ne vous habituez pas à mon aide."
    );

    hintBtn.textContent = "Indice utilisé ✓";
    hintBtn.disabled = true;

}


// 13. AFFICHER UNE PAGE D'INDICE PERSONNEL

function showPersonalClue(clueIndex) {

    const clue = personalClues[clueIndex];

    document.getElementById("personalClueText").textContent = clue.text;

    document.getElementById("clueBearMessage").textContent =
        clue.message || "Nos détectives ont encore beaucoup de choses à découvrir...";

    nextDestination = "game";

    if (currentMission === missions.length - 1) {
        nextDestination = "final";
    }

    showScreen(clueScreen);

}


// 14. PASSER AU DOSSIER SUIVANT

function nextMission() {

    const completed = currentMission + 1;

    const clueIndex = personalClues.findIndex(clue => {
        return clue.after === completed;
    });

    // Vérifier si un indice personnel doit apparaître

    if (clueIndex !== -1) {
        showPersonalClue(clueIndex);
        return;
    }

    // Si toutes les questions sont terminées

    if (currentMission === missions.length - 1) {
        showFinalScreen();
        return;
    }

    currentMission++;

    loadMission();

}


// 15. ANIMATION DES CONFETTIS

function launchConfetti() {

    const layer = document.getElementById("confettiLayer");

    if (!layer) return;

    const colors = [
        "#ff777d",
        "#ffd66e",
        "#9bc8ec",
        "#a9dfc8",
        "#ffffff"
    ];

    for (let i = 0; i < 75; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 1.8 + "s";

        piece.style.animationDuration =
            (2.8 + Math.random() * 2) + "s";

        piece.style.setProperty(
            "--drift",
            (Math.random() * 180 - 90) + "px"
        );

        layer.appendChild(piece);

        window.setTimeout(() => piece.remove(), 6500);

    }

}

// ANIMATION DES CŒURS SUR LA LETTRE
function launchHearts() {

    const letterPage = document.getElementById("letterScreen");

    const heartLayer = document.createElement("div");
    heartLayer.className = "heart-layer";

    letterPage.appendChild(heartLayer);

    const hearts = ["❤️", "💕", "💗", "💖", "💘"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDelay = Math.random() * 4 + "s";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        heartLayer.appendChild(heart);
    }

}



// 16. AFFICHER LA RÉVÉLATION FINALE

function showFinalScreen() {

    showScreen(finalScreen);

    // On remet la surprise à zéro si le jeu est relancé.

    giftBtn.classList.remove("hidden");
    giftBtn.classList.remove("gift-opening");

    launchConfetti();

}


// 17. BOUTON POUR COMMENCER

startBtn.addEventListener("click", () => {

    currentMission = 0;

    showScreen(game);

    loadMission();

});


// 18. BOUTONS DU JEU

checkBtn.addEventListener("click", checkAnswer);

hintBtn.addEventListener("click", giveHint);

nextBtn.addEventListener("click", nextMission);


// 19. CONTINUER APRÈS UN INDICE PERSONNEL

continueClueBtn.addEventListener("click", () => {

    if (nextDestination === "final") {

        showFinalScreen();

    } else {

        currentMission++;

        showScreen(game);

        loadMission();

    }

});


// 20. PASSER À LA PAGE ANNIVERSAIRE

birthdayBtn.addEventListener("click", () => {

    showScreen(birthdayScreen);

    launchConfetti();

});


// 21. OUVRIR LE CADEAU ET RÉVÉLER LA LETTRE

giftBtn.addEventListener("click", () => {

    giftBtn.classList.add("gift-opening");

    window.setTimeout(() => {

        giftBtn.classList.add("hidden");
        showScreen(letterScreen);

        launchConfetti();
        launchHearts();

    }, 650);

});