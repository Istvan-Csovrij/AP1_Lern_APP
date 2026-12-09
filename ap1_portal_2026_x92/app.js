// AP1 Quiz-App Logic

// Portal Exam Mode: 'ap1' (Teil 1 • 20 %) vs 'ap2' (FIAE Abschluss • 80 %)
let currentPortalMode = localStorage.getItem('portal_exam_mode') || 'ap1';

let questions = [];
let filteredQuestions = [];
let currentQuestionIndex = 0;

// Starred (bookmarked) questions persistence
let starredStaticIds = JSON.parse(localStorage.getItem("ap1_starred_static_ids")) || [];
let starredDynamicObjects = JSON.parse(localStorage.getItem("ap1_starred_dynamic_objects")) || [];

// Active session persistence to resume quiz after checking bookmarks
let savedNormalRound = null;
let currentTheme = "all";

// Answer state for the current round
let answeredQuestions = [];
let userAnswers = [];

// Stats object
let stats = {
    correct: 0,
    wrong: 0,
    total: 0
};

// Exam & Simulation State (DIN-A4 Booklet & 100-Punkte Prüfungen)
let isExamActive = false;
let isSimulationMode = false;
let activeExamSet = null;
let examCurrentPage = 0; // 0: Deckblatt, 1: 1. Aufgabe, 2: 2. Aufgabe, 3: 3. Aufgabe, 4: 4. Aufgabe
let examCandidateInfo = {
    name: "Mustermann, Max",
    prueflingsnummer: "1202-74910",
    beruf: "Fachinformatiker/-in",
    ihk: "Kammerbezirk Südwest",
    termin: "Prüfungssimulation AP1"
};
let examAnswersData = {}; // Store text for lines, math grids, and table cells
let examScores = {}; // Store points for subtasks
let isExamSubmitted = false;
let examTimerInterval = null;
let examSecondsRemaining = 90 * 60;
let examSecondsElapsed = 0;
let isExamPaused = false;

// DOM Elements
const questionThemeEl = document.getElementById("question-theme");
const questionNumberEl = document.getElementById("question-number");
const questionTextEl = document.getElementById("question-text");
const codeBlockContainer = document.getElementById("code-block-container");
const questionCodeEl = document.getElementById("question-code");
const answersContainer = document.getElementById("answers-container");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const feedbackCard = document.getElementById("feedback-card");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackText = document.getElementById("feedback-text");
const explanationText = document.getElementById("explanation-text");
const themeFiltersContainer = document.getElementById("theme-filters");

// Dynamic DOM elements (initialized in DOMContentLoaded to prevent null caching)
let prevBtn;
let starBtn;
let resumeQuizBtn;

// Stat Elements
const statCorrectEl = document.getElementById("stat-correct");
const statWrongEl = document.getElementById("stat-wrong");
const statTotalEl = document.getElementById("stat-total");
const statPercentEl = document.getElementById("stat-percent");
const progressBar = document.getElementById("progress-bar");
const resetStatsBtn = document.getElementById("reset-stats-btn");

// Task Options Elements
let typeSelect;
let difficultySelect;
let regenerateBtn;

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    try {
        typeSelect = document.getElementById("question-type-select");
        difficultySelect = document.getElementById("question-difficulty-select");
        regenerateBtn = document.getElementById("regenerate-btn");
        prevBtn = document.getElementById("prev-btn");
        starBtn = document.getElementById("star-btn");
        resumeQuizBtn = document.getElementById("resume-quiz-btn");

        const savedMode = localStorage.getItem("ap1_type_mode") || "mix";
        if (typeSelect) typeSelect.value = savedMode;

        const savedDiff = localStorage.getItem("ap1_difficulty_mode") || "all";
        if (difficultySelect) difficultySelect.value = savedDiff;

        initQuestions(savedMode);
        loadStats();
        setupThemeFilters();

        // Apply saved or default portal exam mode (AP1 vs AP2)
        const savedPortalMode = localStorage.getItem("portal_exam_mode") || "ap1";
        switchPortalMode(savedPortalMode);
        updateExamSelectorOptions();
        initWhiteboard();
        initRechentrainer();
        initExamOverview();
        
        resetStatsBtn.addEventListener("click", resetStats);
        nextBtn.addEventListener("click", loadNextQuestion);
        
        if (prevBtn) {
            prevBtn.addEventListener("click", loadPrevQuestion);
        }
        
        if (starBtn) {
            starBtn.addEventListener("click", toggleStarCurrentQuestion);
        }
        
        if (resumeQuizBtn) {
            resumeQuizBtn.addEventListener("click", resumeNormalQuizRound);
        }

        // Exam Mode Buttons & Selectors
        const examModeBtn = document.getElementById("exam-mode-btn");
        const simulationModeBtn = document.getElementById("simulation-mode-btn");
        const sidebarExamSetSelect = document.getElementById("sidebar-exam-set-select");
        const bookletExamSelect = document.getElementById("booklet-exam-select");
        const examPrevPageBtn = document.getElementById("exam-prev-page-btn");
        const examNextPageBtn = document.getElementById("exam-next-page-btn");
        const examExitBtn = document.getElementById("exam-exit-btn");
        const examSubmitBtn = document.getElementById("exam-submit-btn");
        const examWhiteboardBtn = document.getElementById("exam-whiteboard-btn");
        const resultsBackBtn = document.getElementById("results-back-btn");

        if (examModeBtn) examModeBtn.addEventListener("click", () => startExamMode(false));
        if (simulationModeBtn) simulationModeBtn.addEventListener("click", () => startExamMode(true));
        if (sidebarExamSetSelect) {
            sidebarExamSetSelect.addEventListener("change", (e) => {
                if (bookletExamSelect) bookletExamSelect.value = e.target.value;
            });
        }
        if (bookletExamSelect) {
            bookletExamSelect.addEventListener("change", (e) => {
                if (sidebarExamSetSelect) sidebarExamSetSelect.value = e.target.value;
                switchActiveExamSet(e.target.value);
            });
        }
        if (examPrevPageBtn) examPrevPageBtn.addEventListener("click", () => changeExamPage(examCurrentPage - 1));
        if (examNextPageBtn) examNextPageBtn.addEventListener("click", () => changeExamPage(examCurrentPage + 1));
        if (examExitBtn) examExitBtn.addEventListener("click", exitExamMode);
        if (examSubmitBtn) examSubmitBtn.addEventListener("click", submitExam);
        if (examWhiteboardBtn) examWhiteboardBtn.addEventListener("click", openWhiteboard);
        if (resultsBackBtn) resultsBackBtn.addEventListener("click", showMainQuizMode);

        const examPauseBtn = document.getElementById("exam-pause-btn");
        const examResumeModalBtn = document.getElementById("exam-resume-modal-btn");
        if (examPauseBtn) examPauseBtn.addEventListener("click", toggleExamPause);
        if (examResumeModalBtn) examResumeModalBtn.addEventListener("click", toggleExamPause);

        // Tab pills click listeners (delegated for dynamic task counts)
        const tabPillsContainer = document.getElementById("booklet-tab-pills");
        if (tabPillsContainer) {
            tabPillsContainer.addEventListener("click", (e) => {
                const btn = e.target.closest(".exam-tab-btn");
                if (btn) {
                    const targetPage = parseInt(btn.getAttribute("data-page"), 10);
                    changeExamPage(targetPage);
                }
            });
        }
        
        if (typeSelect) {
            typeSelect.addEventListener("change", () => {
                const selectedMode = typeSelect.value;
                localStorage.setItem("ap1_type_mode", selectedMode);
                initQuestions(selectedMode);
                
                // Re-apply the current theme filter from active portal container
                const activeContainer = (currentPortalMode === "ap2") ? document.getElementById("ap2-filters-container") : document.getElementById("ap1-filters-container");
                const activeFilterBtn = activeContainer ? activeContainer.querySelector(".filter-btn.active") : null;
                const currentTheme = activeFilterBtn ? activeFilterBtn.getAttribute("data-theme") : (currentPortalMode === "ap2" ? "ap2-all" : "all");
                filterQuestions(currentTheme);
            });
        }

        if (difficultySelect) {
            difficultySelect.addEventListener("change", () => {
                const selectedDiff = difficultySelect.value;
                localStorage.setItem("ap1_difficulty_mode", selectedDiff);
                const activeContainer = (currentPortalMode === "ap2") ? document.getElementById("ap2-filters-container") : document.getElementById("ap1-filters-container");
                const activeFilterBtn = activeContainer ? activeContainer.querySelector(".filter-btn.active") : null;
                const activeTheme = activeFilterBtn ? activeFilterBtn.getAttribute("data-theme") : (currentPortalMode === "ap2" ? "ap2-all" : "all");
                filterQuestions(activeTheme);
            });
        }
        
        if (regenerateBtn) {
            regenerateBtn.addEventListener("click", () => {
                const selectedMode = typeSelect ? typeSelect.value : "mix";
                localStorage.setItem("ap1_type_mode", selectedMode);
                initQuestions(selectedMode);
                
                // Re-apply the current theme filter from active portal container
                const activeContainer = (currentPortalMode === "ap2") ? document.getElementById("ap2-filters-container") : document.getElementById("ap1-filters-container");
                const activeFilterBtn = activeContainer ? activeContainer.querySelector(".filter-btn.active") : null;
                const activeTheme = activeFilterBtn ? activeFilterBtn.getAttribute("data-theme") : (currentPortalMode === "ap2" ? "ap2-all" : "all");
                filterQuestions(activeTheme);
                
                alert("Die Übungsaufgaben wurden entsprechend deinen Optionen erfolgreich neu generiert!");
            });
        }
        // URL Parameter handling (e.g. ?exam=exam_24)
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const targetExam = urlParams.get("exam");
            if (targetExam) {
                setTimeout(() => {
                    startExamMode(false, targetExam);
                }, 200);
            }
        } catch (e) {
            console.warn("URL params error:", e);
        }
    } catch (error) {
        console.error("Initialization error:", error);
        alert("Fehler bei der Initialisierung der Quiz-App:\n" + error.message + "\n\nStacktrace:\n" + error.stack);
    }
});

// Initialize active questions from static list and dynamic generator
function initQuestions(typeMode) {
    const dynamicQs = typeof generateDynamicQuestions === "function" ? generateDynamicQuestions(typeMode) : [];
    const sourceQuestions = (typeof staticQuestions !== "undefined" && Array.isArray(staticQuestions)) ? staticQuestions : [];
    
    // Mode-specific partitioning (AP1 vs AP2)
    let pool = [];
    if (currentPortalMode === "ap2") {
        pool = sourceQuestions.filter(q => q.examLevel === "ap2" || (q.theme && (q.theme.startsWith("pb") || q.theme.startsWith("fiae"))) || q.isBawueAp2 === true || q.isBawueFiae === true);
        if (typeof AP2_BAWUE_EXTRA_QUESTIONS !== "undefined" && Array.isArray(AP2_BAWUE_EXTRA_QUESTIONS)) {
            pool = [...pool, ...AP2_BAWUE_EXTRA_QUESTIONS];
        }
        if (pool.length === 0) pool = [...sourceQuestions];
    } else {
        pool = sourceQuestions.filter(q => q.examLevel !== "ap2" && !(q.theme && q.theme.startsWith("pb")) && !q.isBawueAp2);
        // Include dynamic questions for AP1
        pool = [...pool, ...dynamicQs];
    }
    
    // Filter the static list based on chosen mode
    const isOpenType = (q) => q && (q.type === "open-text" || q.type === "open-math");
    let filteredStatic = [];
    if (typeMode === "open") {
        filteredStatic = pool.filter(q => isOpenType(q));
        if (currentPortalMode === "ap2" && filteredStatic.length === 0) {
            filteredStatic = [...pool];
        }
    } else if (typeMode === "standard") {
        filteredStatic = pool.filter(q => !isOpenType(q));
        if (currentPortalMode === "ap2" && filteredStatic.length === 0) {
            filteredStatic = [...pool];
        }
    } else {
        filteredStatic = [...pool];
    }
    
    questions = [...filteredStatic];
    
    // Strict Deduplication: Keine Duplikate im globalen Fragenpool
    const seenGlobalSigs = new Set();
    questions = questions.filter(q => {
        if (!q || !q.question) return false;
        const codeSnip = (q.code || '').slice(0, 45);
        const sig = (q.question + ' ' + codeSnip).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9äöüß]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
        if (seenGlobalSigs.has(sig)) return false;
        seenGlobalSigs.add(sig);
        return true;
    });

    console.log(`[${currentPortalMode.toUpperCase()}] Initialized ${questions.length} questions for typeMode: ${typeMode}`);
}

function setupThemeFilters() {
    const filterButtons = themeFiltersContainer.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const theme = btn.getAttribute("data-theme");
            if (!theme) return; // Ignore buttons with only inline onclick
            
            // Remove active class from sibling buttons in the same filter group container
            const container = btn.closest(".portal-filters-container") || themeFiltersContainer;
            container.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            filterQuestions(theme);
        });
    });
}

// Filter questions based on category (including Favorites)
function filterQuestions(theme) {
    if (!theme || theme === "null" || theme === "undefined") {
        theme = (currentPortalMode === "ap2") ? "ap2-all" : "all";
    }
    if (theme === "favorites") {
        // Save current round if we are coming from a normal theme and have active questions
        if (currentTheme !== "favorites" && filteredQuestions.length > 0) {
            savedNormalRound = {
                filteredQuestions: [...filteredQuestions],
                currentQuestionIndex: currentQuestionIndex,
                answeredQuestions: [...answeredQuestions],
                userAnswers: [...userAnswers],
                theme: currentTheme
            };
            if (resumeQuizBtn) {
                resumeQuizBtn.style.display = "inline-flex";
                resumeQuizBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i> Haupt-Quiz fortsetzen (Fr. ${currentQuestionIndex + 1})`;
            }
        }
        
        const starredStatics = staticQuestions.filter(q => starredStaticIds.includes(q.id));
        const starredDynamics = [...starredDynamicObjects];
        filteredQuestions = [...starredStatics, ...starredDynamics];
        
        if (filteredQuestions.length === 0) {
            questionThemeEl.textContent = "Merkliste";
            questionNumberEl.textContent = "0 von 0";
            questionTextEl.textContent = "Deine Merkliste ist aktuell leer. Du kannst Fragen während des Quizzes markieren, indem du oben rechts auf das Stern-Symbol (⭐) klickst!";
            codeBlockContainer.style.display = "none";
            
            // Mobile Optimization: Show inline resume button inside the question card
            answersContainer.innerHTML = "";
            if (savedNormalRound) {
                const inlineResumeBtn = document.createElement("button");
                inlineResumeBtn.className = "btn btn-primary btn-full";
                inlineResumeBtn.style.marginTop = "1rem";
                inlineResumeBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i> Haupt-Quiz fortsetzen (Frage ${savedNormalRound.currentQuestionIndex + 1})`;
                inlineResumeBtn.onclick = resumeNormalQuizRound;
                answersContainer.appendChild(inlineResumeBtn);
            }
            
            if (starBtn) starBtn.style.display = "none";
            const gridContainer = document.getElementById("question-grid");
            if (gridContainer) gridContainer.innerHTML = "";
            return;
        } else {
            if (starBtn) starBtn.style.display = "inline-flex";
        }
    } else {
        // If they click on another theme filter, we discard the saved round
        savedNormalRound = null;
        if (resumeQuizBtn) resumeQuizBtn.style.display = "none";
        
        if (starBtn) starBtn.style.display = "inline-flex";
        if (theme === "all") {
            filteredQuestions = [...questions];
        } else if (theme === "ap2-all") {
            filteredQuestions = questions.filter(q => q.examLevel === "ap2" || (q.theme && (q.theme.startsWith("pb") || q.theme.startsWith("fiae"))) || q.isBawueAp2 === true || q.isBawueFiae === true);
            if (filteredQuestions.length === 0) filteredQuestions = [...questions];
        } else if (["ap2-algo", "ap2-db-sql", "ap2-uml-oop", "ap2-web-api-test", "ap2-net-sec", "ap2-bwl-pm"].includes(theme)) {
            const topicPatterns = {
                "ap2-algo": /algorithm|schreibtischtest|trace|2d-array|passwort|rabatt-algo|komplexität|o-notation|stack|queue|suchbaum|hash-tabelle|rekursiv|binären suche|sortier|struktogramm|python/i,
                "ap2-db-sql": /normalisierung|datenmodell|n:m-beziehung|sql|ddl|acid|b-tree|nosql|mongodb|where und having|relationale/i,
                "ap2-uml-oop": /uml|klassendiagramm|use-case|sequenzdiagramm|komposition|observer|strategy|singleton|factory|mvvm|microservices|solid|clean code|yagni|git merge|dark-mode|entwurfsmuster/i,
                "ap2-web-api-test": /rest|jwt|http|post-anfrage|test|äquivalenz|grenzwert|überdeckung|mccabe|tdd|html|css|xml|json/i,
                "ap2-net-sec": /vlsm|subnet|ipv4|ipv6|dhcp|vlan|dmz|vpn|dsgvo|datenschutz|verschlüssel|wlan|wpa|backup|sicherheit/i,
                "ap2-bwl-pm": /kunden-abc|deckungsbeitrag|break-even|fixkosten|nutzwertanalyse|wirtschaftlichkeit|netzplan|scrum|lastenheft|anforderungsmanagement|user stories|function-point|bab|kalkulation/i
            };
            const rx = topicPatterns[theme];
            filteredQuestions = questions.filter(q => q.ap2Topic === theme || rx.test((q.topic || "") + " " + (q.question || "")));
        } else if (theme === "pb2-fiae-software" || theme === "pb2-systeme") {
            filteredQuestions = questions.filter(q => 
                q.theme === "pb2-fiae-software" || 
                q.pruefungsbereich === "PB2-FIAE" || 
                q.theme === "pb2-systeme" || 
                q.pruefungsbereich === "PB2" || 
                (q.topic && (q.topic.toLowerCase().includes("softwareprodukt") || q.topic.toLowerCase().includes("uml") || q.topic.toLowerCase().includes("design pattern") || q.topic.toLowerCase().includes("entwurfsmuster") || q.topic.toLowerCase().includes("lastenheft") || q.topic.toLowerCase().includes("pflichtenheft") || q.topic.toLowerCase().includes("scrum") || q.topic.toLowerCase().includes("normalisierung") || q.topic.toLowerCase().includes("pb 2")))
            );
        } else if (theme === "pb3-fiae-algo" || theme === "pb3-netze" || theme === "pb3-algo") {
            filteredQuestions = questions.filter(q => 
                q.theme === "pb3-fiae-algo" || 
                q.pruefungsbereich === "PB3-FIAE" || 
                q.theme === "pb3-algo" || 
                q.pruefungsbereich === "PB3-ALGO" || 
                q.theme === "pb3-netze" || 
                q.pruefungsbereich === "PB3" || 
                (q.topic && (q.topic.toLowerCase().includes("algorithmus") || q.topic.toLowerCase().includes("algorithmen") || q.topic.toLowerCase().includes("schreibtischtest") || q.topic.toLowerCase().includes("oop") || q.topic.toLowerCase().includes("solid") || q.topic.toLowerCase().includes("datenstruktur") || q.topic.toLowerCase().includes("sortier") || q.topic.toLowerCase().includes("suche") || q.topic.toLowerCase().includes("sql") || q.topic.toLowerCase().includes("rest api") || q.topic.toLowerCase().includes("pb 3")))
            );
        } else if (theme === "pb4-wiso") {
            filteredQuestions = questions.filter(q => 
                q.theme === "pb4-wiso" || 
                q.pruefungsbereich === "PB4" || 
                (q.topic && (q.topic.toLowerCase().includes("pb 4") || q.topic.toLowerCase().includes("wiso") || q.topic.toLowerCase().includes("kschg") || q.topic.toLowerCase().includes("betriebsrat") || q.topic.toLowerCase().includes("bgb") || q.topic.toLowerCase().includes("kaufvertrag") || q.topic.toLowerCase().includes("haftung") || q.topic.toLowerCase().includes("urheberrecht")))
            );
        } else if (theme === "fiae-diagrams") {
            filteredQuestions = questions.filter(q => 
                q.theme === "fiae-diagrams" || 
                q.isDiagram === true || 
                (q.topic && (q.topic.toLowerCase().includes("uml") || q.topic.toLowerCase().includes("klassendiagramm") || q.topic.toLowerCase().includes("use-case") || q.topic.toLowerCase().includes("sequenzdiagramm") || q.topic.toLowerCase().includes("aktivitätsdiagramm") || q.topic.toLowerCase().includes("erd") || q.topic.toLowerCase().includes("chen")))
            );
        } else if (theme === "fiae-testing") {
            filteredQuestions = questions.filter(q => 
                q.theme === "fiae-testing" || 
                (q.topic && (q.topic.toLowerCase().includes("test") || q.topic.toLowerCase().includes("anweisungsüberdeckung") || q.topic.toLowerCase().includes("zweigüberdeckung") || q.topic.toLowerCase().includes("äquivalenzklasse") || q.topic.toLowerCase().includes("grenzwertanalyse") || q.topic.toLowerCase().includes("clean code")))
            );
        } else if (theme === "bawue-fiae" || theme === "bawue-ap2") {
            filteredQuestions = questions.filter(q => 
                q.isBawueFiae === true || 
                q.theme === "bawue-fiae" || 
                q.isBawueAp2 === true || 
                q.theme === "bawue-ap2" || 
                (q.topic && (q.topic.toLowerCase().includes("bawü fiae") || q.topic.toLowerCase().includes("kunden abc") || q.topic.toLowerCase().includes("bawü ap2")))
            );
        } else if (theme === "it-arbeitsplatz" || theme === "arbeitsplatz") {
            filteredQuestions = questions.filter(q => {
                if (q.theme === "it-arbeitsplatz" || q.isItArbeitsplatz === true) return true;
                const topicLower = (q.topic || "").toLowerCase();
                const qLower = (q.question || "").toLowerCase();
                const text = topicLower + " " + qLower;
                return text.includes("arbeitsplatz") || 
                       text.includes("it-gestützten arbeitsplatz") || 
                       text.includes("ergonomie") || 
                       text.includes("dockingstation") || 
                       text.includes("arbeitsplatzrechner") || 
                       text.includes("büroarbeitsplatz") || 
                       text.includes("bildschirmarbeitsverordnung") || 
                       text.includes("din en iso 9241") || 
                       text.includes("rollout") || 
                       text.includes("tertiärverkabelung") || 
                       text.includes("etagenverteiler") || 
                       (text.includes("client") && (text.includes("netzwerk") || text.includes("patchfeld") || text.includes("einbind"))) || 
                       (text.includes("patchkabel") && text.includes("dose")) || 
                       (text.includes("hardware") && text.includes("kaufvertrag")) || 
                       text.includes("werklieferungsvertrag") || 
                       (text.includes("usv") && text.includes("arbeitsplatz"));
            });
        } else if (theme === "bawue-focus") {
            // When selecting BaWü focus, automatically set mode to open-text and reload questions
            if (typeSelect && typeSelect.value !== "open") {
                typeSelect.value = "open";
                localStorage.setItem("ap1_type_mode", "open");
                initQuestions("open");
            }
            filteredQuestions = questions.filter(q => 
                q.type === "open-text" && (
                    q.isBawueFocus === true || 
                    q.theme === "bawue-special" || 
                    (q.topic && q.topic.toLowerCase().includes("bawü"))
                )
            );
            if (filteredQuestions.length === 0) {
                filteredQuestions = questions.filter(q => q.type === "open-text");
            }
        } else if (theme === "diagrams" || theme === "diagram-training") {
            filteredQuestions = questions.filter(q => {
                const topicLower = (q.topic || "").toLowerCase();
                const dtLower = (q.diagramType || "").toLowerCase();
                const qLower = (q.question || "").toLowerCase();

                // Strict exclusion: Calculations, power/units, number systems without explicit diagram
                if ((q.isCalculation || q.isPowerCalc || q.isZahlensysteme) && !q.isDiagram) return false;

                // Strict exclusion: Subnetting / VLSM tasks without explicit diagram
                if ((topicLower.includes("subnetz") || topicLower.includes("vlsm") || qLower.includes("subnetz") || qLower.includes("vlsm")) && !q.isDiagram) return false;

                // Strict exclusion: Meisterklasse non-diagram tasks (SQL, USV, Handelskalkulation, etc.)
                if (topicLower.includes("meisterklasse") && !topicLower.includes("netzplan") && !q.isDiagram && !dtLower) return false;

                // Direct diagram theme or explicit diagram flag or diagramType
                if (q.theme === "diagrams" || q.isDiagram === true || (dtLower && dtLower.length > 0)) {
                    return true;
                }

                // Explicit diagram keywords in topic
                return topicLower.includes("diagramm") ||
                       topicLower.includes("uml") ||
                       topicLower.includes("erd") ||
                       topicLower.includes("entity-relationship") ||
                       topicLower.includes("epk") ||
                       topicLower.includes("bpmn") ||
                       topicLower.includes("aktivität") ||
                       topicLower.includes("aktivitaet") ||
                       topicLower.includes("activity") ||
                       topicLower.includes("netzplan") ||
                       topicLower.includes("struktogramm") ||
                       topicLower.includes("pap") ||
                       topicLower.includes("use-case") ||
                       topicLower.includes("use case") ||
                       topicLower.includes("anwendungsfall") ||
                       topicLower.includes("klassendiagramm") ||
                       topicLower.includes("entscheidungstabelle");
            });
        } else if (theme === "uml-class" || theme === "klassendiagramm") {
            filteredQuestions = questions.filter(q => {
                const topicLower = (q.topic || "").toLowerCase();
                const dtLower = (q.diagramType || "").toLowerCase();
                const qLower = (q.question || "").toLowerCase();

                // Strict exclusion: Calculations, subnetting, non-class Meisterklasse
                if ((q.isCalculation || q.isPowerCalc || q.isZahlensysteme) && !q.isDiagram) return false;
                if ((topicLower.includes("subnetz") || topicLower.includes("vlsm") || qLower.includes("subnetz") || qLower.includes("vlsm")) && !q.isDiagram) return false;
                if (topicLower.includes("meisterklasse") && !topicLower.includes("klassendiagramm") && !dtLower.includes("klasse")) return false;

                if (dtLower.includes("klasse") || dtLower.includes("class")) return true;
                if (topicLower.includes("klassendiagramm") || topicLower.includes("uml klassendiagramm")) return true;
                if (topicLower.includes("beziehungstypen") && topicLower.includes("tabelle")) return true;
                if (topicLower.includes("kardinalität") && topicLower.includes("e-commerce")) return true;
                if (topicLower.includes("sichtbarkeitsmodifizierer")) return true;

                return false;
            });
        } else if (theme === "uml-usecase" || theme === "usecase") {
            filteredQuestions = questions.filter(q => {
                const topicLower = (q.topic || "").toLowerCase();
                const dtLower = (q.diagramType || "").toLowerCase();

                if (q.isCalculation || q.isPowerCalc || q.isZahlensysteme) return false;

                if (dtLower.includes("use-case") || dtLower.includes("use case") || dtLower.includes("anwendungsfall")) return true;
                if (topicLower.includes("use-case") || topicLower.includes("use case") || topicLower.includes("anwendungsfall")) return true;

                return false;
            });
        } else if (theme === "uml-activity" || theme === "aktivitaet") {
            filteredQuestions = questions.filter(q => {
                const topicLower = (q.topic || "").toLowerCase();
                const dtLower = (q.diagramType || "").toLowerCase();

                if (q.isCalculation || q.isPowerCalc || q.isZahlensysteme) return false;

                // Explicit exclusion: Class, state, sequence
                if (dtLower.includes("klasse") || dtLower.includes("zustand") || dtLower.includes("sequenz") || dtLower.includes("state") || dtLower.includes("sequence")) return false;

                if (dtLower.includes("aktivit") || dtLower.includes("activity")) return true;
                if (topicLower.includes("aktivitätsdiagramm") || topicLower.includes("aktivitaetsdiagramm")) return true;
                if (topicLower.includes("prozessmodellierung im ihk-vergleich")) return true;

                return false;
            });
        } else if (theme === "uml-state" || theme === "zustand") {
            filteredQuestions = questions.filter(q => {
                const topicLower = (q.topic || "").toLowerCase();
                const dtLower = (q.diagramType || "").toLowerCase();

                if (q.isCalculation || q.isPowerCalc || q.isZahlensysteme) return false;

                // Explicit exclusion: Activity, class, sequence
                if (dtLower.includes("aktivit") || dtLower.includes("activity") || dtLower.includes("klasse") || dtLower.includes("sequenz")) return false;

                if (dtLower.includes("zustand") || dtLower.includes("state")) return true;
                if (topicLower.includes("zustandsdiagramm") || topicLower.includes("state machine")) return true;

                return false;
            });
        } else if (theme === "uml-sequence" || theme === "sequenz") {
            filteredQuestions = questions.filter(q => {
                const topicLower = (q.topic || "").toLowerCase();
                const dtLower = (q.diagramType || "").toLowerCase();

                if (q.isCalculation || q.isPowerCalc || q.isZahlensysteme) return false;

                // Explicit exclusion: Activity, class, state
                if (dtLower.includes("aktivit") || dtLower.includes("activity") || dtLower.includes("klasse") || dtLower.includes("zustand")) return false;

                if (dtLower.includes("sequenz") || dtLower.includes("sequence")) return true;
                if (topicLower.includes("sequenzdiagramm") || topicLower.includes("lebenslinie")) return true;

                return false;
            });
        } else if (theme === "calculations" || theme === "rechnen") {
            filteredQuestions = questions.filter(q => 
                q.theme === "calculations" || 
                q.isCalculation === true || 
                (q.topic && (
                    q.topic.toLowerCase().includes("rechn") || 
                    q.topic.toLowerCase().includes("kalkulation") || 
                    q.topic.toLowerCase().includes("strom") || 
                    q.topic.toLowerCase().includes("leistung") || 
                    q.topic.toLowerCase().includes("übertragung") || 
                    q.topic.toLowerCase().includes("download") || 
                    q.topic.toLowerCase().includes("umrechnung") || 
                    q.topic.toLowerCase().includes("kredit") || 
                    q.topic.toLowerCase().includes("leasing") || 
                    q.topic.toLowerCase().includes("amortisation") || 
                    q.topic.toLowerCase().includes("skonto") || 
                    q.topic.toLowerCase().includes("zins") || 
                    q.topic.toLowerCase().includes("binär") || 
                    q.topic.toLowerCase().includes("hexadezimal") || 
                    q.topic.toLowerCase().includes("oktal") || 
                    q.topic.toLowerCase().includes("zahlensystem") || 
                    q.topic.toLowerCase().includes("subnetting") || 
                    q.topic.toLowerCase().includes("raid") || 
                    q.topic.toLowerCase().includes("pue") || 
                    q.topic.toLowerCase().includes("usv") || 
                    q.topic.toLowerCase().includes("speichereinheit")
                )) ||
                (q.question && (
                    q.question.toLowerCase().includes("berechne") || 
                    q.question.toLowerCase().includes("kalkulation") || 
                    q.question.toLowerCase().includes("bezugspreis") || 
                    q.question.toLowerCase().includes("einstandspreis") || 
                    q.question.toLowerCase().includes("selbstkosten") || 
                    q.question.toLowerCase().includes("barverkaufspreis") || 
                    q.question.toLowerCase().includes("listenverkaufspreis") || 
                    q.question.toLowerCase().includes("stromkosten") || 
                    q.question.toLowerCase().includes("kwh") || 
                    q.question.toLowerCase().includes("wirkleistung") || 
                    q.question.toLowerCase().includes("scheinleistung") || 
                    q.question.toLowerCase().includes("mbit/s") || 
                    q.question.toLowerCase().includes("übertragungszeit") || 
                    q.question.toLowerCase().includes("downloadzeit") || 
                    q.question.toLowerCase().includes("amortisation") || 
                    q.question.toLowerCase().includes("zinssatz") || 
                    q.question.toLowerCase().includes("skonto") || 
                    q.question.toLowerCase().includes("dezimal") || 
                    q.question.toLowerCase().includes("hexadezimal") || 
                    q.question.toLowerCase().includes("dualzahl") || 
                    q.question.toLowerCase().includes("oktal") || 
                    q.question.toLowerCase().includes("gibibyte") || 
                    q.question.toLowerCase().includes("tebibyte")
                ))
            );
        } else if (theme === "power-calc" || theme === "strom" || theme === "power") {
            filteredQuestions = questions.filter(q => 
                q.theme === "power-calc" || 
                q.isPowerCalc === true || 
                (q.topic && (
                    q.topic.toLowerCase().includes("strom") || 
                    q.topic.toLowerCase().includes("leistung") || 
                    q.topic.toLowerCase().includes("usv") || 
                    q.topic.toLowerCase().includes("pue") || 
                    q.topic.toLowerCase().includes("dcie") || 
                    q.topic.toLowerCase().includes("btu") || 
                    q.topic.toLowerCase().includes("eer") || 
                    q.topic.toLowerCase().includes("wirkleistung") || 
                    q.topic.toLowerCase().includes("scheinleistung") || 
                    q.topic.toLowerCase().includes("blindleistung") || 
                    q.topic.toLowerCase().includes("drehstrom") || 
                    q.topic.toLowerCase().includes("spannungsabfall") || 
                    q.topic.toLowerCase().includes("ohm") || 
                    q.topic.toLowerCase().includes("elektrotechnik")
                )) ||
                (q.question && (
                    q.question.toLowerCase().includes("wirkleistung") || 
                    q.question.toLowerCase().includes("scheinleistung") || 
                    q.question.toLowerCase().includes("blindleistung") || 
                    q.question.toLowerCase().includes("kvar") || 
                    q.question.toLowerCase().includes("kva") || 
                    q.question.toLowerCase().includes("stromkosten") || 
                    q.question.toLowerCase().includes("pue") || 
                    q.question.toLowerCase().includes("dcie") || 
                    q.question.toLowerCase().includes("klimatisierung") || 
                    q.question.toLowerCase().includes("autonomiezeit") || 
                    q.question.toLowerCase().includes("überbrückungszeit") || 
                    q.question.toLowerCase().includes("spannungsabfall") || 
                    q.question.toLowerCase().includes("leitungsverlust")
                ))
            );
        } else if (theme === "zahlensysteme" || theme === "binary" || theme === "hex") {
            filteredQuestions = questions.filter(q => 
                q.theme === "zahlensysteme" || 
                q.isZahlensysteme === true || 
                (q.topic && (
                    q.topic.toLowerCase().includes("zahlensystem") || 
                    q.topic.toLowerCase().includes("hexadezimal") || 
                    q.topic.toLowerCase().includes("hex") || 
                    q.topic.toLowerCase().includes("binär") || 
                    q.topic.toLowerCase().includes("dual") || 
                    q.topic.toLowerCase().includes("zweierkomplement") || 
                    q.topic.toLowerCase().includes("2er-komplement") || 
                    q.topic.toLowerCase().includes("nibble") || 
                    q.topic.toLowerCase().includes("kibibyte") || 
                    q.topic.toLowerCase().includes("mebibyte") || 
                    q.topic.toLowerCase().includes("gibibyte") || 
                    q.topic.toLowerCase().includes("speicherberechnung") || 
                    q.topic.toLowerCase().includes("speichereinheit") || 
                    q.topic.toLowerCase().includes("dateneinheit") || 
                    q.topic.toLowerCase().includes("übertragungsdauer") || 
                    q.topic.toLowerCase().includes("datenvolumen") || 
                    q.topic.toLowerCase().includes("bitweise")
                )) ||
                (q.question && (
                    q.question.toLowerCase().includes("zahlensystem") || 
                    q.question.toLowerCase().includes("hexadezimal") || 
                    q.question.toLowerCase().includes("0x") || 
                    q.question.toLowerCase().includes("binär") || 
                    q.question.toLowerCase().includes("dualzahl") || 
                    q.question.toLowerCase().includes("zweierkomplement") || 
                    q.question.toLowerCase().includes("2er-komplement") || 
                    q.question.toLowerCase().includes("nibble") || 
                    q.question.toLowerCase().includes("kibibyte") || 
                    q.question.toLowerCase().includes("mebibyte") || 
                    q.question.toLowerCase().includes("gibibyte") || 
                    q.question.toLowerCase().includes("tebibyte") || 
                    q.question.toLowerCase().includes("mbit/s") || 
                    q.question.toLowerCase().includes("gbit/s") || 
                    q.question.toLowerCase().includes("bitweise")
                ))
            );
        } else if (theme === "pruefungsblatt" || theme === "checkauthority") {
            const pool = (typeof staticQuestions !== "undefined" && Array.isArray(staticQuestions)) ? staticQuestions : questions;
            filteredQuestions = pool.filter(q => 
                (q.id >= 782 && q.id <= 790) ||
                (q.topic && (
                    q.topic.toLowerCase().includes("checkauthority") || 
                    q.topic.toLowerCase().includes("prüfungsblatt") || 
                    q.topic.toLowerCase().includes("pruefungsblatt") || 
                    q.topic.toLowerCase().includes("keydata") || 
                    q.topic.toLowerCase().includes("2d-array")
                )) ||
                (q.question && (
                    q.question.toLowerCase().includes("checkauthority") || 
                    q.question.toLowerCase().includes("keydata") || 
                    q.question.toLowerCase().includes("zutrittsberechtigung")
                ))
            );
            if (filteredQuestions.length === 0) {
                filteredQuestions = pool.filter(q => q.theme === "pseudocode" || q.isPseudocode === true);
            }
        } else if (theme === "pseudocode" || theme === "coding" || theme === "code" || theme === "algorithmen" || theme === "2d-arrays") {
            const pool = (typeof staticQuestions !== "undefined" && Array.isArray(staticQuestions)) ? staticQuestions : questions;
            filteredQuestions = pool.filter(q => 
                q.theme === "pseudocode" || 
                q.theme === "pruefungsblatt" || 
                q.isPseudocode === true || 
                q.isPruefungsblatt === true || 
                (q.id >= 770 && q.id <= 795) || 
                (q.topic && (
                    q.topic.toLowerCase().includes("pseudocode") || 
                    q.topic.toLowerCase().includes("schreibtischtest") || 
                    q.topic.toLowerCase().includes("trace-tabelle") || 
                    q.topic.toLowerCase().includes("trace tabelle") || 
                    q.topic.toLowerCase().includes("suchverfahren") || 
                    q.topic.toLowerCase().includes("binäre suche") || 
                    q.topic.toLowerCase().includes("binaere suche") || 
                    q.topic.toLowerCase().includes("bubble sort") || 
                    q.topic.toLowerCase().includes("sortier") || 
                    q.topic.toLowerCase().includes("checkauthority") || 
                    q.topic.toLowerCase().includes("prüfungsblatt") || 
                    q.topic.toLowerCase().includes("pruefungsblatt") || 
                    q.topic.toLowerCase().includes("2d-")
                )) || 
                (q.question && (
                    q.question.toLowerCase().includes("pseudocode") || 
                    q.question.toLowerCase().includes("schreibtischtest") || 
                    q.question.toLowerCase().includes("trace-tabelle") || 
                    q.question.toLowerCase().includes("trace tabelle") || 
                    q.question.toLowerCase().includes("checkauthority") || 
                    q.question.toLowerCase().includes("keydata") || 
                    q.question.toLowerCase().includes("prüfungsbogen") || 
                    q.question.toLowerCase().includes("pruefungsbogen")
                ))
            );
        } else if (theme === "subnetting" || theme === "ipv4-ipv6" || theme === "subnet" || theme === "ip-adressierung") {
            filteredQuestions = questions.filter(q => 
                q.theme === "subnetting" || 
                q.isSubnetting === true || 
                (q.topic && (
                    q.topic.toLowerCase().includes("subnet") || 
                    q.topic.toLowerCase().includes("vlsm") || 
                    q.topic.toLowerCase().includes("cidr") || 
                    q.topic.toLowerCase().includes("standortplanung") || 
                    q.topic.toLowerCase().includes("präfix") || 
                    q.topic.toLowerCase().includes("praefix") || 
                    q.topic.toLowerCase().includes("eui-64") || 
                    q.topic.toLowerCase().includes("ipv4") || 
                    q.topic.toLowerCase().includes("ipv6") || 
                    q.topic.toLowerCase().includes("adressklassifizierung") || 
                    q.topic.toLowerCase().includes("adressbereich") || 
                    q.topic.toLowerCase().includes("apipa")
                ))
            );
        } else if (theme === "osi" || theme === "osi-modell" || theme === "osi-schichten") {
            filteredQuestions = questions.filter(q => 
                q.theme === "osi" || 
                q.theme === "osi-modell" || 
                q.isOSI === true || 
                (q.topic && (
                    /\bosi\b/i.test(q.topic) ||
                    q.topic.toLowerCase().includes("schichtenmodell") || 
                    q.topic.toLowerCase().includes("kopplungselement") || 
                    q.topic.toLowerCase().includes("transportschicht") || 
                    q.topic.toLowerCase().includes("sicherungsschicht") || 
                    q.topic.toLowerCase().includes("vermittlungsschicht") || 
                    q.topic.toLowerCase().includes("bitübertragung") || 
                    q.topic.toLowerCase().includes("anwendungsschicht")
                )) ||
                (q.question && (
                    q.question.toLowerCase().includes("osi-") || 
                    q.question.toLowerCase().includes("osi ") || 
                    q.question.toLowerCase().includes("osi-referenzmodell") || 
                    q.question.toLowerCase().includes("schichtenmodell") || 
                    q.question.toLowerCase().includes("transportschicht") || 
                    q.question.toLowerCase().includes("sicherungsschicht") || 
                    q.question.toLowerCase().includes("vermittlungsschicht") || 
                    q.question.toLowerCase().includes("bitübertragungsschicht") || 
                    q.question.toLowerCase().includes("anwendungsschicht")
                ))
            );
        } else if (theme === "hard-mode" || theme === "hard") {
            filteredQuestions = questions.filter(q => 
                q.isHard === true || 
                q.difficulty === "hard" || 
                q.isMasterclass === true ||
                (q.topic && q.topic.includes("Meisterklasse")) ||
                (q.question && q.question.includes("Meisterklasse"))
            );
        } else {
            filteredQuestions = questions.filter(q => q.theme === theme);
        }
        
        // Apply Schwierigkeitsgrad filter if selected and not already in dedicated hard-mode or pruefungsblatt
        const isExemptTheme = (theme === "pruefungsblatt" || theme === "checkauthority" || theme === "2d-arrays" || currentPortalMode === "ap2" || theme.startsWith("pb") || theme.startsWith("fiae") || theme.startsWith("bawue"));
        if (!isExemptTheme && difficultySelect && difficultySelect.value === "hard" && theme !== "hard-mode") {
            const hardSubset = filteredQuestions.filter(q => 
                q.isHard === true || 
                q.difficulty === "hard" || 
                q.isMasterclass === true ||
                (q.topic && q.topic.includes("Meisterklasse")) ||
                (q.question && q.question.includes("Meisterklasse"))
            );
            if (hardSubset.length >= 5 || (theme !== "pseudocode" && hardSubset.length > 0)) {
                filteredQuestions = hardSubset;
            }
        } else if (!isExemptTheme && difficultySelect && difficultySelect.value === "standard" && theme !== "hard-mode") {
            const stdSubset = filteredQuestions.filter(q => 
                !q.isHard && q.difficulty !== "hard" && !q.isMasterclass &&
                !(q.topic && q.topic.includes("Meisterklasse")) &&
                !(q.question && q.question.includes("Meisterklasse"))
            );
            if (stdSubset.length >= 5 || (theme !== "pseudocode" && stdSubset.length > 0)) {
                filteredQuestions = stdSubset;
            }
        }

        // Safety: If open-text mode is active, ensure open-text questions are prioritized without zeroing out the list
        if (!isExemptTheme && typeSelect && typeSelect.value === "open") {
            const openSubset = filteredQuestions.filter(q => q.type === "open-text");
            if (openSubset.length > 0) {
                filteredQuestions = openSubset;
            }
        }
    }

    // Strict Deduplication: Garantiert keine doppelten oder fast identischen Fragen in einer Übungsrunde
    const seenRoundSigs = new Set();
    filteredQuestions = filteredQuestions.filter(q => {
        if (!q || !q.question) return false;
        const codeSnip = (q.code || '').slice(0, 45);
        const sig = (q.question + ' ' + codeSnip).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9äöüß]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
        if (seenRoundSigs.has(sig)) return false;
        seenRoundSigs.add(sig);
        return true;
    });
    
    currentTheme = theme;
    
    // Sort / Shuffle: Für Pseudocode & Prüfungsblatt IMMER die echten Prüfungsblatt-Aufgaben (checkAuthority 782-788) an Frage 1 bis 7 pinnen!
    if (theme === "pseudocode" || theme === "pruefungsblatt" || theme === "checkauthority" || theme === "code" || theme === "algorithmen") {
        const photoExamQs = filteredQuestions.filter(q => q.id >= 782 && q.id <= 790);
        const codeChipQs = filteredQuestions.filter(q => (q.id >= 770 && q.id < 782) || (q.topic && q.topic.includes("IHK Original")));
        const remainingQs = filteredQuestions.filter(q => !photoExamQs.includes(q) && !codeChipQs.includes(q));
        if (theme !== "pruefungsblatt" && theme !== "checkauthority") {
            shuffleArray(remainingQs);
        }
        filteredQuestions = [...photoExamQs, ...codeChipQs, ...remainingQs];
    } else {
        shuffleArray(filteredQuestions);
    }
    
    // Limit to exactly 30 questions per round (only if not in favorites, subnetting, osi, pseudocode or pruefungsblatt to let them practice all questions)
    if (theme !== "favorites" && theme !== "subnetting" && theme !== "osi" && theme !== "pseudocode" && theme !== "pruefungsblatt" && !theme.startsWith("ap2") && !theme.startsWith("pb") && !theme.startsWith("fiae") && theme !== "bawue-ap2" && theme !== "bawue-fiae" && filteredQuestions.length > 30) {
        filteredQuestions = filteredQuestions.slice(0, 30);
    }
    
    // Reset answers state for the current round
    answeredQuestions = new Array(filteredQuestions.length).fill(false);
    userAnswers = new Array(filteredQuestions.length).fill(null);
    
    currentQuestionIndex = 0;
    loadQuestion();
}

// Resume the saved normal round
function resumeNormalQuizRound() {
    if (!savedNormalRound) return;
    
    // Restore the saved round variables
    filteredQuestions = [...savedNormalRound.filteredQuestions];
    currentQuestionIndex = savedNormalRound.currentQuestionIndex;
    answeredQuestions = [...savedNormalRound.answeredQuestions];
    userAnswers = [...savedNormalRound.userAnswers];
    currentTheme = savedNormalRound.theme;
    
    // Update sidebar filters active state
    const filterButtons = themeFiltersContainer.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-theme") === currentTheme) {
            btn.classList.add("active");
        }
    });
    
    // Clear saved round state
    savedNormalRound = null;
    if (resumeQuizBtn) resumeQuizBtn.style.display = "none";
    
    loadQuestion();
}

// Shuffle helper
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Check if a question is currently starred
function isQuestionStarred(q) {
    if (!q) return false;
    if (q.id < 1000) {
        return starredStaticIds.includes(q.id);
    } else {
        return starredDynamicObjects.some(obj => obj.question === q.question);
    }
}

// Toggle star state for the current question
function toggleStarCurrentQuestion() {
    if (filteredQuestions.length === 0) return;
    const q = filteredQuestions[currentQuestionIndex];
    const isStarred = isQuestionStarred(q);
    
    if (isStarred) {
        // Remove from starred
        if (q.id < 1000) {
            starredStaticIds = starredStaticIds.filter(id => id !== q.id);
        } else {
            starredDynamicObjects = starredDynamicObjects.filter(obj => obj.question !== q.question);
        }
    } else {
        // Add to starred
        if (q.id < 1000) {
            if (!starredStaticIds.includes(q.id)) {
                starredStaticIds.push(q.id);
            }
        } else {
            if (!starredDynamicObjects.some(obj => obj.question === q.question)) {
                starredDynamicObjects.push(q);
            }
        }
    }
    
    localStorage.setItem("ap1_starred_static_ids", JSON.stringify(starredStaticIds));
    localStorage.setItem("ap1_starred_dynamic_objects", JSON.stringify(starredDynamicObjects));
    
    updateStarBtnUI();
    renderQuestionGrid();
}

// Update star button appearance
function updateStarBtnUI() {
    if (!starBtn || filteredQuestions.length === 0) return;
    const q = filteredQuestions[currentQuestionIndex];
    const isStarred = isQuestionStarred(q);
    const starIcon = starBtn.querySelector("i");
    
    if (isStarred) {
        starIcon.className = "fa-solid fa-star";
        starBtn.style.color = "#ffc107";
    } else {
        starIcon.className = "fa-regular fa-star";
        starBtn.style.color = "#a0aec0";
    }
}

// Render the navigation grid showing status of all 30 questions
function renderQuestionGrid() {
    const gridContainer = document.getElementById("question-grid");
    if (!gridContainer || filteredQuestions.length === 0) return;
    gridContainer.innerHTML = "";
    
    filteredQuestions.forEach((q, idx) => {
        const item = document.createElement("button");
        item.className = "grid-item";
        item.textContent = idx + 1;
        item.style.width = "2.2rem";
        item.style.height = "2.2rem";
        item.style.borderRadius = "6px";
        item.style.border = "none";
        item.style.fontSize = "0.95rem";
        item.style.fontWeight = "bold";
        item.style.cursor = "pointer";
        item.style.display = "flex";
        item.style.alignItems = "center";
        item.style.justifyContent = "center";
        item.style.transition = "all 0.2s";
        
        const isAnswered = answeredQuestions[idx];
        const isStarred = isQuestionStarred(q);
        const isActive = idx === currentQuestionIndex;
        
        if (isActive) {
            item.style.boxShadow = "0 0 0 3px #3182ce"; // Blue active ring
        }
        
        if (isStarred) {
            item.style.backgroundColor = "#feb2b2"; // Red background for marked/starred questions
            item.style.color = "#9b2c2c";
            item.style.border = "2px solid #e53e3e";
        } else if (isAnswered) {
            item.style.backgroundColor = "#4a5568"; // Dark grey for answered
            item.style.color = "white";
        } else {
            item.style.backgroundColor = "#edf2f7"; // Light grey for unanswered (hell)
            item.style.color = "#4a5568";
        }
        
        item.onclick = () => {
            currentQuestionIndex = idx;
            loadQuestion();
        };
        
        gridContainer.appendChild(item);
    });
}

// Load current question to UI
function loadQuestion() {
    // Hide feedback
    feedbackCard.style.display = "none";
    nextBtn.style.display = "none";
    submitBtn.style.display = "none";
    
    if (filteredQuestions.length === 0) {
        // Intelligent fallback: If specific difficulty or type filter resulted in 0 questions, recover pool from staticQuestions
        if (currentPortalMode === "ap2") {
            const sourcePool = (typeof staticQuestions !== "undefined" && Array.isArray(staticQuestions)) ? staticQuestions : (typeof questions !== "undefined" ? questions : []);
            const ap2Pool = sourcePool.filter(q => q.examLevel === "ap2" || (q.theme && (q.theme.startsWith("pb") || q.theme.startsWith("fiae"))) || q.isBawueAp2 === true || q.isBawueFiae === true);
            if (ap2Pool.length > 0) {
                filteredQuestions = [...ap2Pool];
            }
        } else if (typeof questions !== "undefined" && questions.length > 0) {
            filteredQuestions = [...questions];
        }
    }

    if (filteredQuestions.length === 0) {
        questionThemeEl.textContent = "Keine Fragen";
        questionNumberEl.textContent = "0 von 0";
        questionTextEl.textContent = "Für diese Filter-Kombination wurden aktuell keine Fragen gefunden.";
        codeBlockContainer.style.display = "none";
        answersContainer.innerHTML = `
            <div style="text-align: center; padding: 1.5rem; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 8px;">
                <p style="margin-bottom: 1rem; color: #64748b; font-size: 0.9rem;">Passe den Aufgabentyp ("Alle Aufgaben") oder den Schwierigkeitsgrad an, um mehr Fragen zu sehen.</p>
                <button class="btn btn-primary" onclick="if(typeSelect) typeSelect.value='mix'; if(difficultySelect) difficultySelect.value='all'; filterQuestions(currentTheme || (currentPortalMode === 'ap2' ? 'ap2-all' : 'all'));">
                    <i class="fa-solid fa-rotate-left"></i> Filter zurücksetzen &amp; Aufgaben anzeigen
                </button>
            </div>
        `;
        if (starBtn) starBtn.style.display = "none";
        return;
    } else {
        if (starBtn) starBtn.style.display = "inline-flex";
    }
    
    // Update navigation buttons status
    if (prevBtn) {
        prevBtn.disabled = currentQuestionIndex === 0;
        prevBtn.style.opacity = currentQuestionIndex === 0 ? "0.5" : "1";
        prevBtn.style.cursor = currentQuestionIndex === 0 ? "not-allowed" : "pointer";
    }
    
    const q = filteredQuestions[currentQuestionIndex];
    const isAnswered = answeredQuestions[currentQuestionIndex];
    
    // Update star button icon state
    updateStarBtnUI();
    
    // Render question grid dashboard
    renderQuestionGrid();
    
    // Update headers
    questionThemeEl.textContent = getThemeLabel(q.theme);
    questionNumberEl.textContent = `Frage ${currentQuestionIndex + 1} von ${filteredQuestions.length}`;
    questionTextEl.innerHTML = formatQuestionText(q.question);
    
    // Handle Visual Diagram Graphic (SVG)
    const diagContainer = document.getElementById("diagram-visual-container");
    if (diagContainer) {
        if (q.diagramSvg) {
            diagContainer.innerHTML = `
                <div class="svg-diagram-wrapper">
                    <span class="diagram-header-badge"><i class="fa-solid fa-image"></i> ${escapeHtml(q.diagramTitle || "Referenzdiagramm / Modell")}</span>
                    ${q.diagramSvg}
                    ${q.diagramCaption ? `<div class="diagram-caption">${escapeHtml(q.diagramCaption)}</div>` : ''}
                </div>
            `;
            diagContainer.style.display = "flex";
        } else {
            diagContainer.innerHTML = "";
            diagContainer.style.display = "none";
        }
    }
    
    // Handle code snippet
    if (q.code) {
        questionCodeEl.textContent = q.code;
        codeBlockContainer.style.display = "block";
    } else {
        codeBlockContainer.style.display = "none";
    }

    // Handle Diagram sketch helper banner or Pseudocode helper banner
    const diagBanner = document.getElementById("diagram-banner-container");
    if (diagBanner) {
        const isSubnet = q.isSubnetting === true || 
                         q.theme === "subnetting" ||
                         (q.topic && (q.topic.toLowerCase().includes("subnet") || q.topic.toLowerCase().includes("vlsm") || q.topic.toLowerCase().includes("ipv6") || q.topic.toLowerCase().includes("ipv4"))) || 
                         (q.question && (q.question.toLowerCase().includes("subnetz") || q.question.toLowerCase().includes("subnetting") || q.question.toLowerCase().includes("vlsm")));
        const isPureCalc = (q.isCalculation || q.isPowerCalc || q.isZahlensysteme) && !q.isDiagram;
        
        const isDiag = !isPureCalc && !isSubnet && (
            q.isDiagram === true || 
            (q.diagramType && q.diagramType.length > 0) || 
            q.theme === "diagrams" || 
            (q.topic && (
                q.topic.toLowerCase().includes("diagramm") || 
                q.topic.toLowerCase().includes("uml") || 
                q.topic.toLowerCase().includes("erd") || 
                q.topic.toLowerCase().includes("epk") || 
                q.topic.toLowerCase().includes("bpmn") || 
                (/\bnetzplan\b/i.test(q.topic) || /\bnetzplantechnik\b/i.test(q.topic)) || 
                q.topic.toLowerCase().includes("struktogramm")
            ))
        );
        const isPseudocode = q.isPseudocode === true || q.theme === "pseudocode" || (q.topic && (q.topic.toLowerCase().includes("pseudocode") || q.topic.toLowerCase().includes("schreibtischtest") || q.topic.toLowerCase().includes("trace-tabelle")));
        
        if (isDiag) {
            const diagName = q.diagramType || (q.topic ? q.topic : "Diagramm / Modell");
            diagBanner.style.display = "block";
            diagBanner.innerHTML = `
                <div style="background: linear-gradient(135deg, #f0fdf4, #ecfeff); border: 1px solid #06b6d4; border-radius: 8px; padding: 0.65rem 0.9rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; color: #0e7490;">
                        <i class="fa-solid fa-pen-ruler" style="color: #0891b2; font-size: 1.15rem;"></i>
                        <span><strong>Diagramm-Aufgabe (${escapeHtml(diagName)}):</strong> Skizziere oder prüfe dein Modell im Zeichenboard!</span>
                    </div>
                    <div style="display: flex; gap: 0.4rem; align-items: center;">
                        <a href="whiteboard.html?v=101" target="_blank" class="btn" style="background: white; color: #0891b2; border: 1px solid #0891b2; padding: 0.35rem 0.7rem; font-size: 0.85rem; border-radius: 6px; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem;">
                            <i class="fa-solid fa-up-right-from-square"></i> Im neuen Tab ↗
                        </a>
                        <button id="inline-quiz-wb-btn" class="btn" style="background: linear-gradient(135deg, #0891b2, #0284c7); color: white; padding: 0.35rem 0.75rem; font-size: 0.85rem; border-radius: 6px; border: none; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem;">
                            <i class="fa-solid fa-palette"></i> Als Fenster
                        </button>
                    </div>
                </div>
            `;
            const inlineBtn = document.getElementById("inline-quiz-wb-btn");
            if (inlineBtn) {
                inlineBtn.onclick = openWhiteboard;
            }
        } else if (isPseudocode) {
            diagBanner.style.display = "block";
            diagBanner.innerHTML = `
                <div style="background: linear-gradient(135deg, #ecfdf5, #f0fdf4); border: 1px solid #10b981; border-radius: 8px; padding: 0.65rem 0.9rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; color: #065f46;">
                        <i class="fa-solid fa-code" style="color: #059669; font-size: 1.15rem;"></i>
                        <span><strong>Pseudocode-Training:</strong> Nutze Trace-Tabellen für Variablenwerte &amp; saubere Kontrollstrukturen nach Prüfungsstandard (SOLANGE, FÜR, WENN-DANN)!</span>
                    </div>
                    <div style="display: flex; gap: 0.4rem; align-items: center;">
                        <button id="inline-quiz-wb-btn" class="btn" style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 0.35rem 0.75rem; font-size: 0.85rem; border-radius: 6px; border: none; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem;">
                            <i class="fa-solid fa-pen-ruler"></i> Zeichenboard / Notizen
                        </button>
                    </div>
                </div>
            `;
            const inlineBtn = document.getElementById("inline-quiz-wb-btn");
            if (inlineBtn) {
                inlineBtn.onclick = openWhiteboard;
            }
        } else if (isSubnet) {
            diagBanner.style.display = "block";
            diagBanner.innerHTML = `
                <div style="background: linear-gradient(135deg, #eff6ff, #f0fdf4); border: 1px solid #3b82f6; border-radius: 8px; padding: 0.65rem 0.9rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; color: #1e40af;">
                        <i class="fa-solid fa-network-wired" style="color: #2563eb; font-size: 1.15rem;"></i>
                        <span><strong>Subnetting &amp; VLSM Praxis:</strong> Starte bei VLSM immer mit dem größten Subnetz! Formel: 2<sup>n</sup> - 2 &ge; Hosts. Blockgröße = 256 - Masken-Oktett.</span>
                    </div>
                    <div style="display: flex; gap: 0.4rem; align-items: center;">
                        <button id="inline-quiz-wb-btn" class="btn" style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 0.35rem 0.75rem; font-size: 0.85rem; border-radius: 6px; border: none; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem;">
                            <i class="fa-solid fa-pen-ruler"></i> Notizen / Rechentabelle
                        </button>
                    </div>
                </div>
            `;
            const inlineBtn = document.getElementById("inline-quiz-wb-btn");
            if (inlineBtn) {
                inlineBtn.onclick = openWhiteboard;
            }
        } else {
            diagBanner.style.display = "none";
            diagBanner.innerHTML = "";
        }
    }
    
    answersContainer.innerHTML = "";
    
    if (isAnswered) {
        // Restore answered state
        const ans = userAnswers[currentQuestionIndex];
        const isMc = q.type === "multiple-choice" || q.type === "true-false" || (q.type === "standard" && Array.isArray(q.options));
        const correctIdx = q.correctAnswer !== undefined ? q.correctAnswer : q.answer;
        
        if (isMc) {
            q.options.forEach((opt, idx) => {
                const btn = document.createElement("button");
                btn.className = "answer-option disabled";
                
                const isSelected = idx === ans.selectedIndex;
                const isCorrect = idx === correctIdx;
                
                if (isCorrect) {
                    btn.classList.add("correct");
                    btn.innerHTML = `<span class="opt-marker"><i class="fa-solid fa-circle-check"></i></span> ${escapeHtml(opt)}`;
                } else if (isSelected) {
                    btn.classList.add("wrong");
                    btn.innerHTML = `<span class="opt-marker"><i class="fa-solid fa-circle-xmark"></i></span> ${escapeHtml(opt)}`;
                } else {
                    btn.innerHTML = `<span class="opt-marker"><i class="fa-regular fa-circle"></i></span> ${escapeHtml(opt)}`;
                }
                answersContainer.appendChild(btn);
            });
            showFeedback(ans.isCorrect, q.explanation);
        } else if (q.type === "text-input") {
            const inputContainer = document.createElement("div");
            inputContainer.className = "text-answer-container";
            
            const input = document.createElement("input");
            input.type = "text";
            input.className = `text-input ${ans.isCorrect ? 'correct' : 'wrong'}`;
            input.value = ans.userAnswer;
            input.disabled = true;
            
            inputContainer.appendChild(input);
            answersContainer.appendChild(inputContainer);
            
            const correctText = ans.isCorrect ? "" : `Richtige Antwort(en): ${q.correctAnswers.join(" oder ")}`;
            showFeedback(ans.isCorrect, q.explanation, correctText);
        } else if (q.type === "open-text" || q.type === "open-math") {
            renderOpenTextModelAnswerView(q, ans.typed, ans.isCorrect);
            showFeedback(ans.isCorrect, q.explanation, ans.isCorrect ? "Du hattest diese Frage gewusst." : "Du hattest diese Frage nicht gewusst.");
        }
        
        // Show Next button
        nextBtn.style.display = "inline-flex";
        nextBtn.innerHTML = 'Nächste <i class="fa-solid fa-arrow-right"></i>';
    } else {
        // Render empty state to be answered
        if (q.type === "multiple-choice" || q.type === "true-false" || (q.type === "standard" && Array.isArray(q.options))) {
            q.options.forEach((opt, idx) => {
                const btn = document.createElement("button");
                btn.className = "answer-option";
                btn.innerHTML = `<span class="opt-marker"><i class="fa-regular fa-circle"></i></span> ${escapeHtml(opt)}`;
                btn.addEventListener("click", () => handleSelectOption(btn, idx));
                answersContainer.appendChild(btn);
            });
            // For MC, skip serves as next
            nextBtn.style.display = "inline-flex";
            nextBtn.innerHTML = 'Überspringen <i class="fa-solid fa-angles-right"></i>';
        } else if (q.type === "text-input") {
            const inputContainer = document.createElement("div");
            inputContainer.className = "text-answer-container";
            
            const input = document.createElement("input");
            input.type = "text";
            input.className = "text-input";
            input.placeholder = "Gib deine Antwort ein...";
            input.id = "text-answer-input";
            
            input.addEventListener("keypress", (e) => {
                if (e.key === "Enter") {
                    checkTextInputAnswer(input.value.trim());
                }
            });
            
            inputContainer.appendChild(input);
            answersContainer.appendChild(inputContainer);
            
            submitBtn.style.display = "inline-flex";
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Antwort prüfen';
            submitBtn.onclick = () => checkTextInputAnswer(input.value.trim());
            
            nextBtn.style.display = "inline-flex";
            nextBtn.innerHTML = 'Überspringen <i class="fa-solid fa-angles-right"></i>';
        } else if (q.type === "open-text" || q.type === "open-math") {
            const inputContainer = document.createElement("div");
            inputContainer.className = "text-answer-container";
            
            const textarea = document.createElement("textarea");
            textarea.className = "text-input open-textarea";
            textarea.placeholder = "Schreibe deine Antwort hier...";
            textarea.id = "open-text-input";
            
            inputContainer.appendChild(textarea);
            answersContainer.appendChild(inputContainer);
            
            submitBtn.style.display = "inline-flex";
            submitBtn.innerHTML = '<i class="fa-solid fa-eye"></i> Musterlösung anzeigen';
            submitBtn.onclick = () => showOpenTextSolution();
            
            nextBtn.style.display = "inline-flex";
            nextBtn.innerHTML = 'Überspringen <i class="fa-solid fa-angles-right"></i>';
        }
    }
}

// Handle option selection for Multiple Choice
function handleSelectOption(selectedBtn, selectedIndex) {
    const q = filteredQuestions[currentQuestionIndex];
    const allOptions = answersContainer.querySelectorAll(".answer-option");
    
    allOptions.forEach(opt => opt.classList.add("disabled"));
    
    const correctIdx = q.correctAnswer !== undefined ? q.correctAnswer : q.answer;
    const isCorrect = selectedIndex === correctIdx;
    
    answeredQuestions[currentQuestionIndex] = true;
    userAnswers[currentQuestionIndex] = {
        selectedIndex: selectedIndex,
        isCorrect: isCorrect
    };
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        selectedBtn.querySelector(".opt-marker").innerHTML = '<i class="fa-solid fa-circle-check"></i>';
        updateScore(true);
        showFeedback(true, q.explanation);
    } else {
        selectedBtn.classList.add("wrong");
        selectedBtn.querySelector(".opt-marker").innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
        
        const correctBtn = allOptions[correctIdx];
        if (correctBtn) {
            correctBtn.classList.add("correct");
            correctBtn.querySelector(".opt-marker").innerHTML = '<i class="fa-solid fa-circle-check"></i>';
        }
        
        updateScore(false);
        showFeedback(false, q.explanation);
    }
    
    nextBtn.innerHTML = 'Nächste <i class="fa-solid fa-arrow-right"></i>';
    renderQuestionGrid();
}

// Check text input answer
function checkTextInputAnswer(userAnswer) {
    if (!userAnswer) return;
    
    const q = filteredQuestions[currentQuestionIndex];
    const input = document.getElementById("text-answer-input");
    input.disabled = true;
    submitBtn.style.display = "none";
    
    const normalizedUser = userAnswer.toLowerCase().replace(/\s+/g, "");
    const isCorrect = q.correctAnswers.some(ans => 
        ans.toLowerCase().replace(/\s+/g, "") === normalizedUser
    );
    
    answeredQuestions[currentQuestionIndex] = true;
    userAnswers[currentQuestionIndex] = {
        userAnswer: userAnswer,
        isCorrect: isCorrect
    };
    
    if (isCorrect) {
        input.classList.add("correct");
        updateScore(true);
        showFeedback(true, q.explanation);
    } else {
        input.classList.add("wrong");
        updateScore(false);
        
        const correctText = `Richtige Antwort(en): ${q.correctAnswers.join(" oder ")}`;
        showFeedback(false, q.explanation, correctText);
    }
    
    nextBtn.innerHTML = 'Nächste <i class="fa-solid fa-arrow-right"></i>';
    renderQuestionGrid();
}

// Safely resolve model solution text across all question schema variants
function getModelSolutionText(q) {
    if (!q) return "";
    let raw = q.musterloesung || q.sampleSolution || q.solution || q.modelAnswer || (typeof q.correctAnswer === "string" ? q.correctAnswer : "") || q.explanation || "";
    raw = String(raw).trim();
    raw = raw.replace(/^Musterlösung\s*:\s*/i, "");
    return raw || "Siehe Erklärung unten.";
}

// Render open-text model solution view (used both during self-grading and after grading)
function renderOpenTextModelAnswerView(q, userAnswer, gradedResult = null) {
    answersContainer.innerHTML = "";

    const modelAnswerTitle = document.createElement("div");
    modelAnswerTitle.className = "model-answer-title";
    modelAnswerTitle.innerHTML = gradedResult === null
        ? "<strong>Vergleiche deine Antwort mit der Musterlösung:</strong>"
        : "<strong>Vergleich mit der Musterlösung:</strong>";

    const solSvg = (typeof VisualDiagrams !== "undefined" && VisualDiagrams.getAutoDiagramSvg)
        ? VisualDiagrams.getAutoDiagramSvg(q)
        : (q.solutionDiagramSvg || (q.isDiagram ? q.diagramSvg : null));
    const diagSvgHTML = solSvg ? `
        <div class="svg-diagram-wrapper" style="margin-top: 1rem; border-color: #86efac; background: #f0fdf4;">
            <span class="solution-diagram-badge"><i class="fa-solid fa-circle-check"></i> Grafische Musterlösung / Tabellenschema:</span>
            ${solSvg}
            ${q.solutionDiagramCaption ? `<div class="diagram-caption">${escapeHtml(q.solutionDiagramCaption)}</div>` : ''}
        </div>
    ` : '';

    const solutionText = getModelSolutionText(q);
    const modelAnswerBody = document.createElement("div");
    modelAnswerBody.className = "model-answer-body";
    modelAnswerBody.innerHTML = `
        <div class="user-typed-preview">
            <strong>Deine Antwort:</strong><br>
            ${escapeHtml(userAnswer || "(Keine Antwort eingegeben)").replace(/\n/g, "<br>")}
        </div>
        <div class="musterloesung-text">
            <strong>Musterlösung:</strong><br>
            ${formatQuestionText(solutionText)}
        </div>
        ${diagSvgHTML}
    `;

    answersContainer.appendChild(modelAnswerTitle);
    answersContainer.appendChild(modelAnswerBody);

    if (gradedResult !== null) {
        const statusText = document.createElement("div");
        statusText.style.fontWeight = "bold";
        statusText.style.marginTop = "1rem";
        statusText.style.textAlign = "center";
        statusText.style.color = gradedResult ? "#2f855a" : "#c53030";
        statusText.innerHTML = gradedResult
            ? '<i class="fa-solid fa-circle-check"></i> Du hast diese Antwort als RICHTIG bewertet.'
            : '<i class="fa-solid fa-circle-xmark"></i> Du hast diese Antwort als FALSCH bewertet.';
        answersContainer.appendChild(statusText);
    }
}

// Show the model solution for open text questions and render rating buttons
function showOpenTextSolution() {
    const q = filteredQuestions[currentQuestionIndex];
    const textarea = document.getElementById("open-text-input");
    const userAnswer = (textarea ? textarea.value.trim() : "") || "(Keine Antwort eingegeben)";
    
    submitBtn.style.display = "none";
    nextBtn.style.display = "none"; // Hide Skip while self-grading
    
    renderOpenTextModelAnswerView(q, userAnswer, null);
    
    const ratingContainer = document.createElement("div");
    ratingContainer.className = "rating-container";
    ratingContainer.style.display = "flex";
    ratingContainer.style.gap = "0.5rem";
    ratingContainer.style.marginTop = "1rem";
    
    const correctBtn = document.createElement("button");
    correctBtn.className = "btn btn-correct";
    correctBtn.style.backgroundColor = "#48bb78";
    correctBtn.style.color = "white";
    correctBtn.innerHTML = '<i class="fa-solid fa-check"></i> Hatte ich gewusst (Richtig)';
    correctBtn.onclick = () => handleOpenTextResult(true, userAnswer);
    
    const wrongBtn = document.createElement("button");
    wrongBtn.className = "btn btn-wrong";
    wrongBtn.style.backgroundColor = "#f56565";
    wrongBtn.style.color = "white";
    wrongBtn.innerHTML = '<i class="fa-solid fa-xmark"></i> Nicht gewusst (Falsch)';
    wrongBtn.onclick = () => handleOpenTextResult(false, userAnswer);
    
    ratingContainer.appendChild(correctBtn);
    ratingContainer.appendChild(wrongBtn);
    
    answersContainer.appendChild(ratingContainer);
}

// Handle self-graded open-text result
function handleOpenTextResult(isCorrect, userAnswer) {
    const q = filteredQuestions[currentQuestionIndex];
    
    answeredQuestions[currentQuestionIndex] = true;
    userAnswers[currentQuestionIndex] = {
        typed: userAnswer,
        isCorrect: isCorrect
    };
    
    // Keep the user's answer & Musterlösung visible after self-grading
    renderOpenTextModelAnswerView(q, userAnswer, isCorrect);
    
    updateScore(isCorrect);
    showFeedback(isCorrect, q.explanation, isCorrect ? "Sehr gut! Du hast deine Antwort als richtig bewertet." : "Kein Problem! Verinnerliche die Musterlösung für das nächste Mal.");
    
    nextBtn.style.display = "inline-flex";
    nextBtn.innerHTML = 'Nächste <i class="fa-solid fa-arrow-right"></i>';
    renderQuestionGrid();
}

// Show feedback details
function showFeedback(isCorrect, explanation, extraText = "") {
    feedbackCard.style.display = "block";
    feedbackCard.className = `card feedback-card ${isCorrect ? 'correct' : 'wrong'}`;
    
    if (isCorrect) {
        feedbackTitle.innerHTML = '<i class="fa-solid fa-face-smile"></i> Richtig!';
        feedbackText.textContent = "Sehr gut! Du hast die Frage richtig beantwortet.";
    } else {
        feedbackTitle.innerHTML = '<i class="fa-solid fa-face-frown"></i> Leider falsch...';
        feedbackText.textContent = extraText || "Das war leider nicht die korrekte Antwort.";
    }
    
    explanationText.innerHTML = (explanation || "Keine Erklärung verfügbar.").replace(/\n/g, "<br>");
    
    const q = filteredQuestions && filteredQuestions[currentQuestionIndex] ? filteredQuestions[currentQuestionIndex] : null;
    const solDiagContainer = document.getElementById("solution-diagram-container");
    if (solDiagContainer) {
        const solSvg = q ? ((typeof VisualDiagrams !== "undefined" && VisualDiagrams.getAutoDiagramSvg) ? VisualDiagrams.getAutoDiagramSvg(q) : (q.solutionDiagramSvg || (q.isDiagram ? q.diagramSvg : null))) : null;
        if (solSvg) {
            solDiagContainer.innerHTML = `
                <div class="svg-diagram-wrapper" style="border-color: #86efac; background: #f0fdf4;">
                    <span class="solution-diagram-badge"><i class="fa-solid fa-circle-check"></i> Musterlösung (Grafisches Diagramm / Tabellenschema):</span>
                    ${solSvg}
                    ${q.solutionDiagramCaption ? `<div class="diagram-caption">${escapeHtml(q.solutionDiagramCaption)}</div>` : ''}
                </div>
            `;
            solDiagContainer.style.display = "flex";
        } else {
            solDiagContainer.innerHTML = "";
            solDiagContainer.style.display = "none";
        }
    }
}

// Load next question
function loadNextQuestion() {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        alert(`Glückwunsch! Du hast das Ende der Runde erreicht. Du kannst auf der Übersichtstafel unten deine Antworten noch einmal überprüfen, die markierten Fragen lernen oder auf "Neu generieren" klicken für eine neue Runde!`);
    }
}

// Load previous question
function loadPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Update Score statistics
function updateScore(isCorrect) {
    stats.total++;
    if (isCorrect) {
        stats.correct++;
    } else {
        stats.wrong++;
    }
    
    saveStats();
    updateStatsUI();
}

// Update UI stats
function updateStatsUI() {
    statCorrectEl.textContent = stats.correct;
    statWrongEl.textContent = stats.wrong;
    statTotalEl.textContent = stats.total;
    
    const percent = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    statPercentEl.textContent = `${percent}%`;
    progressBar.style.width = `${percent}%`;
}

// Save stats to LocalStorage
function saveStats() {
    localStorage.setItem("ap1_quiz_stats", JSON.stringify(stats));
}

// Load stats from LocalStorage
function loadStats() {
    const saved = localStorage.getItem("ap1_quiz_stats");
    if (saved) {
        stats = JSON.parse(saved);
    }
    updateStatsUI();
}

// Reset Stats
function resetStats() {
    if (confirm("Möchtest du deine Lernstatistik wirklich zurücksetzen?")) {
        stats = { correct: 0, wrong: 0, total: 0 };
        saveStats();
        updateStatsUI();
    }
}

// Translate theme keys to Labels
function getThemeLabel(key) {
    const labels = {
        pruefungsblatt: "📋 IHK-Prüfungsblatt: checkAuthority & 2D-Arrays",
        checkauthority: "📋 IHK-Prüfungsblatt: checkAuthority & 2D-Arrays",
        osi: "📡 OSI-Schichtenmodell (7 Schichten, LF 3)",
        "osi-modell": "📡 OSI-Schichtenmodell (7 Schichten, LF 3)",
        "it-arbeitsplatz": "🎯 AP1: Einrichten eines IT-gestützten Arbeitsplatzes",
        arbeitsplatz: "🎯 AP1: Einrichten eines IT-gestützten Arbeitsplatzes",
        lf1: "LF 1: Unternehmen & Markt",
        lf2: "LF 2: Arbeitsplatz & Hardware",
        lf3: "LF 3: Netzwerke & Protokolle",
        lf4: "LF 4: Schutz & Sicherheit",
        lf5: "LF 5: Software & SQL",
        lf6: "LF 6: Services & WiSo",
        lf7: "🤖 LF 7: Cyber-physische Systeme (CPS & IoT)",
        cps: "🤖 LF 7: Cyber-physische Systeme (CPS & IoT)",
        wiso: "WiSo: Wirtschafts- & Sozialkunde",
        "bawue-special": "BW Spezial: IT-Systeme & Prozesse",
        "bawue-focus": "🔮 Prüfungsfokus BaWü",
        diagrams: "📐 Diagramme & Modellierung",
        "diagram-training": "📐 Diagramme & Modellierung",
        "uml-class": "🏛️ UML Klassendiagramm",
        "uml-usecase": "🎯 UML Use-Case-Diagramm",
        "uml-activity": "🔀 UML Aktivitätsdiagramm",
        "uml-state": "🔄 UML Zustandsdiagramm",
        "uml-sequence": "⚡ UML Sequenzdiagramm",
        calculations: "🧮 Rechnen & Handelskalkulation",
        rechnen: "🧮 Rechnen & Handelskalkulation",
        "power-calc": "⚡ Strom, Leistung & Einheiten (LF 2/6)",
        power: "⚡ Strom, Leistung & Einheiten (LF 2/6)",
        strom: "⚡ Strom, Leistung & Einheiten (LF 2/6)",
        zahlensysteme: "🔢 Zahlensysteme & Dateneinheiten (LF 2/3)",
        binary: "🔢 Zahlensysteme & Dateneinheiten (LF 2/3)",
        hex: "🔢 Zahlensysteme & Dateneinheiten (LF 2/3)",
        subnetting: "🌐 IPv4 & IPv6 Subnetting (Gleich groß & VLSM)",
        "ipv4-ipv6": "🌐 IPv4 & IPv6 Subnetting (Gleich groß & VLSM)",
        pseudocode: "💻 Coding & Pseudocode (Algorithmen & Logik)",
        "hard-mode": "🔥 Prüfungsschwerpunkte (Schwer)",
        hard: "🔥 Prüfungsschwerpunkte (Schwer)",
        "ap2-all": "🎓 AP2 FIAE (Alle Prüfungsbereiche)",
        "pb2-fiae-software": "📱 PB 2: Planen eines Softwareproduktes (FIAE)",
        "pb2-software": "📱 PB 2: Planen eines Softwareproduktes (FIAE)",
        "pb3-fiae-algo": "💻 PB 3: Algorithmen & Logik (FIAE)",
        "pb3-algo": "💻 PB 3: Algorithmen & Logik (FIAE)",
        "pb4-wiso": "⚖️ PB 4: Wirtschafts- & Sozialkunde (WiSo)",
        "fiae-diagrams": "📐 PB 2/3: UML-Diagramme & Modellierung (FIAE)",
        "fiae-testing": "🧪 PB 3: Software-Testen & Clean Code (FIAE)",
        "bawue-fiae": "🏛️ BaWü FIAE Original-Aufgaben",
        "bawue-ap2": "🏛️ BaWü AP2 Original-Aufgaben"
    };
    return labels[key] || key;
}

// Helper to escape HTML characters
function escapeHtml(text) {
    if (text === null || text === undefined) return "";
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, function(m) { return map[m]; });
}

// Helper to format question text with markdown bolding, code and line breaks
function formatQuestionText(text) {
    if (!text) return "";
    let formatted = escapeHtml(text);
    
    // Bold markdown: **text** -> <strong>text</strong>
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Inline code markdown: `code` -> <code>code</code>
    formatted = formatted.replace(/\x60([^\x60]+)\x60/g, '<code style="background: #f1f5f9; padding: 0.15rem 0.35rem; border-radius: 4px; font-size: 0.9em; border: 1px solid #e2e8f0; font-family: monospace;">$1</code>');
    
    // Convert newlines to <br>
    formatted = formatted.replace(/\n/g, '<br>');
    
    return formatted;
}

// ==================== EXAM MODE LOGIC (1:1 DIN-A4 PRÜFUNGSBOGEN) ====================

// Helper to format seconds into mm:ss
function formatExamTime(totalSeconds) {
    if (isNaN(totalSeconds) || totalSeconds < 0) totalSeconds = 0;
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const padMins = mins < 10 ? "0" + mins : String(mins);
    const padSecs = secs < 10 ? "0" + secs : String(secs);
    return `${padMins}:${padSecs}`;
}

// Starts the authentic 100-point exam or 90-min simulation
function startExamMode(simulation, forcedSetId) {
    if (isExamActive && !isExamSubmitted && !forcedSetId) {
        if (!confirm("Du befindest dich bereits in einer Prüfung. Möchtest du diese abbrechen und neu starten?")) {
            return;
        }
    }

    if (examTimerInterval) {
        clearInterval(examTimerInterval);
        examTimerInterval = null;
    }

    isExamActive = true;
    isSimulationMode = simulation;
    isExamSubmitted = false;
    examCurrentPage = 0; // Start on Deckblatt

    // Determine chosen exam set from parameter or sidebar dropdown
    const sidebarSelect = document.getElementById("sidebar-exam-set-select");
    const defaultSetId = (currentPortalMode === "ap2") ? "exam_ap2_1" : "exam_22";
    const chosenSetId = forcedSetId || (sidebarSelect && sidebarSelect.value ? sidebarSelect.value : defaultSetId);

    loadExamSetById(chosenSetId);

    // Reset user answers and scores for this attempt
    examAnswersData = {};
    examScores = {};

    // Synchronize booklet selector dropdown and sidebar dropdown
    if (sidebarSelect) sidebarSelect.value = chosenSetId;
    const bookletSelect = document.getElementById("booklet-exam-select");
    if (bookletSelect) {
        bookletSelect.value = chosenSetId;
    }

    // Setup view containers
    document.body.classList.add("exam-mode-active-body");
    document.querySelector(".container").classList.add("exam-mode-active");
    document.querySelectorAll(".sidebar").forEach(s => s.style.display = "none");
    document.querySelector(".quiz-area").style.display = "none";
    document.getElementById("exam-area").style.display = "flex";
    const resArea = document.getElementById("exam-results-area");
    if (resArea) resArea.style.display = "none";

    // Setup Timer & Pause
    const timerContainer = document.getElementById("exam-timer-container");
    const pauseBtn = document.getElementById("exam-pause-btn");
    const pauseOverlay = document.getElementById("exam-pause-overlay");

    isExamPaused = false;
    if (pauseOverlay) pauseOverlay.style.display = "none";
    if (pauseBtn) {
        pauseBtn.style.display = "inline-flex";
        pauseBtn.style.background = "#fffbeb";
        pauseBtn.style.borderColor = "#f59e0b";
        pauseBtn.style.color = "#b45309";
        pauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i> <span id="exam-pause-btn-text">Pause</span>`;
    }

    if (simulation) {
        examSecondsRemaining = 90 * 60;
        examSecondsElapsed = 0;
        if (timerContainer) {
            timerContainer.style.display = "flex";
            timerContainer.style.background = "#450a0a";
            timerContainer.style.borderColor = "#ef4444";
            timerContainer.style.color = "#fca5a5";
            timerContainer.style.opacity = "1";
            timerContainer.innerHTML = `<i class="fa-solid fa-stopwatch fa-spin" style="color: #f87171;"></i> <span id="exam-timer">${formatExamTime(examSecondsRemaining)}</span> <span style="font-size: 0.72rem; text-transform: uppercase; background: #ef4444; color: white; padding: 0.1rem 0.4rem; border-radius: 4px; font-family: sans-serif; font-weight: 700; margin-left: 0.25rem;">Simulation</span>`;
        }

        examTimerInterval = setInterval(() => {
            if (isExamPaused) return;
            examSecondsRemaining--;
            examSecondsElapsed++;
            const tEl = document.getElementById("exam-timer");
            if (tEl) tEl.textContent = formatExamTime(examSecondsRemaining);

            if (examSecondsRemaining <= 600 && timerContainer) {
                timerContainer.style.borderColor = "#f59e0b";
                timerContainer.style.color = "#fef08a";
            }

            if (examSecondsRemaining <= 0) {
                clearInterval(examTimerInterval);
                examTimerInterval = null;
                alert("Die Prüfungszeit von 90 Minuten ist abgelaufen! Deine Prüfung wird nun automatisch abgegeben.");
                submitExam();
            }
        }, 1000);
    } else {
        examSecondsElapsed = 0;
        if (timerContainer) {
            timerContainer.style.display = "flex";
            timerContainer.style.background = "#0f172a";
            timerContainer.style.borderColor = "#38bdf8";
            timerContainer.style.color = "#bae6fd";
            timerContainer.style.opacity = "1";
            timerContainer.innerHTML = `<i class="fa-solid fa-clock" style="color: #38bdf8;"></i> <span id="exam-timer">${formatExamTime(0)}</span> <span style="font-size: 0.72rem; text-transform: uppercase; background: #0284c7; color: white; padding: 0.1rem 0.4rem; border-radius: 4px; font-family: sans-serif; font-weight: 700; margin-left: 0.25rem;">Übung</span>`;
        }

        examTimerInterval = setInterval(() => {
            if (isExamPaused) return;
            examSecondsElapsed++;
            const tEl = document.getElementById("exam-timer");
            if (tEl) tEl.textContent = formatExamTime(examSecondsElapsed);
        }, 1000);
    }

    // Render page 0 (Deckblatt)
    renderCurrentExamPage();
}

// Pauses or resumes the active exam timer and displays the pause overlay
function toggleExamPause() {
    if (!isExamActive || isExamSubmitted) return;

    isExamPaused = !isExamPaused;

    const pauseBtn = document.getElementById("exam-pause-btn");
    const pauseOverlay = document.getElementById("exam-pause-overlay");
    const timerContainer = document.getElementById("exam-timer-container");

    if (isExamPaused) {
        if (pauseBtn) {
            pauseBtn.style.background = "#ecfdf5";
            pauseBtn.style.borderColor = "#10b981";
            pauseBtn.style.color = "#047857";
            pauseBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span id="exam-pause-btn-text">Fortsetzen</span>`;
        }
        if (pauseOverlay) {
            pauseOverlay.style.display = "flex";
        }
        if (timerContainer) {
            timerContainer.style.opacity = "0.65";
        }
    } else {
        if (pauseBtn) {
            pauseBtn.style.background = "#fffbeb";
            pauseBtn.style.borderColor = "#f59e0b";
            pauseBtn.style.color = "#b45309";
            pauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i> <span id="exam-pause-btn-text">Pause</span>`;
        }
        if (pauseOverlay) {
            pauseOverlay.style.display = "none";
        }
        if (timerContainer) {
            timerContainer.style.opacity = "1";
        }
    }
}

// Loads an exam set by ID
function loadExamSetById(setId) {
    if (typeof EXAM_SETS === "undefined" || !EXAM_SETS.length) {
        console.error("EXAM_SETS not loaded!");
        return;
    }

    if (setId === "exam_random" && typeof generateDynamicFullExam === "function") {
        activeExamSet = generateDynamicFullExam();
    } else {
        const found = EXAM_SETS.find(e => e.id === setId);
        activeExamSet = found ? JSON.parse(JSON.stringify(found)) : JSON.parse(JSON.stringify(EXAM_SETS[0]));
    }
}

// Switches exam set from the booklet dropdown
function switchActiveExamSet(setId) {
    if (!confirm("Möchtest du zu diesem Prüfungssatz wechseln? Deine aktuellen Eingaben in dieser Prüfung werden zurückgesetzt.")) {
        const bookletSelect = document.getElementById("booklet-exam-select");
        if (bookletSelect && activeExamSet) bookletSelect.value = activeExamSet.id;
        return;
    }

    if (isExamPaused) {
        toggleExamPause();
    }

    loadExamSetById(setId);
    examAnswersData = {};
    examScores = {};
    isExamSubmitted = false;
    examCurrentPage = 0;
    renderCurrentExamPage();
}

// Dynamically updates the booklet tab pill buttons for any number of tasks
function updateBookletTabs() {
    const pillContainer = document.getElementById("booklet-tab-pills");
    if (!pillContainer || !activeExamSet) return;

    const numTasks = activeExamSet.tasks ? activeExamSet.tasks.length : 4;
    let html = `<button class="exam-tab-btn ${examCurrentPage === 0 ? 'active' : ''}" data-page="0"><i class="fa-solid fa-file-contract"></i> Deckblatt</button>`;

    for (let i = 1; i <= numTasks; i++) {
        const t = activeExamSet.tasks[i - 1];
        const pts = t ? (t.totalPoints || t.maxPoints || 25) : 25;
        html += `<button class="exam-tab-btn ${examCurrentPage === i ? 'active' : ''}" data-page="${i}"><i class="fa-solid fa-pen-clip"></i> ${i}. Aufgabe (${pts} P.)</button>`;
    }

    pillContainer.innerHTML = html;
}

// Changes page (0 = Deckblatt, 1..N = Aufgaben)
function changeExamPage(targetPage) {
    const maxPage = activeExamSet && activeExamSet.tasks ? activeExamSet.tasks.length : 4;
    if (targetPage < 0 || targetPage > maxPage) return;
    examCurrentPage = targetPage;
    renderCurrentExamPage();
}

// Renders either Deckblatt (0) or one of the Tasks (1..N)
let isExamSplitView = false;
let splitRatio = parseFloat(localStorage.getItem("ap1_split_ratio")) || 50; // percentage for left pane

function applySplitRatio(ratio) {
    const leftPane = document.getElementById("exam-split-task-pane");
    const rightPane = document.getElementById("exam-split-attachments-pane");
    if (!leftPane || !rightPane) return;

    // Resizer is 16px wide + 8px total margins = 24px footprint
    leftPane.style.flex = `0 0 calc(${ratio}% - 12px)`;
    leftPane.style.maxWidth = `calc(${ratio}% - 12px)`;
    leftPane.style.width = `calc(${ratio}% - 12px)`;
    leftPane.style.minWidth = "0";
    
    rightPane.style.flex = `0 0 calc(${100 - ratio}% - 12px)`;
    rightPane.style.maxWidth = `calc(${100 - ratio}% - 12px)`;
    rightPane.style.width = `calc(${100 - ratio}% - 12px)`;
    rightPane.style.minWidth = "0";

    // Update active state on ratio buttons
    document.querySelectorAll(".split-ratio-btn").forEach(btn => {
        const text = btn.textContent.trim();
        if ((ratio <= 40 && text === "35:65") ||
            (ratio > 40 && ratio < 60 && text === "50:50") ||
            (ratio >= 60 && text === "65:35")) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

function setSplitRatioPreset(ratio) {
    splitRatio = ratio;
    applySplitRatio(splitRatio);
    localStorage.setItem("ap1_split_ratio", splitRatio);
}
window.setSplitRatioPreset = setSplitRatioPreset;

function initSplitResizer() {
    const resizer = document.getElementById("exam-split-resizer");
    const wrapper = document.querySelector(".exam-split-wrapper");
    if (!resizer || !wrapper) return;

    applySplitRatio(splitRatio);

    let isDragging = false;

    const setPanesPointerEvents = (val) => {
        const leftPane = document.getElementById("exam-split-task-pane");
        const rightPane = document.getElementById("exam-split-attachments-pane");
        if (leftPane) leftPane.style.pointerEvents = val;
        if (rightPane) rightPane.style.pointerEvents = val;
    };

    const onMouseDown = (e) => {
        isDragging = true;
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";
        resizer.classList.add("dragging");
        setPanesPointerEvents("none");
    };

    const onMouseMove = (e) => {
        if (!isDragging) return;
        const rect = wrapper.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        let percentage = (offsetX / rect.width) * 100;
        
        // Clamp between 25% and 75%
        if (percentage < 25) percentage = 25;
        if (percentage > 75) percentage = 75;

        splitRatio = Math.round(percentage * 10) / 10;
        applySplitRatio(splitRatio);
    };

    const onMouseUp = () => {
        if (isDragging) {
            isDragging = false;
            document.body.style.cursor = "";
            document.body.style.userSelect = "";
            resizer.classList.remove("dragging");
            setPanesPointerEvents("");
            localStorage.setItem("ap1_split_ratio", splitRatio);
        }
    };

    resizer.onmousedown = onMouseDown;
    document.onmousemove = onMouseMove;
    document.onmouseup = onMouseUp;

    // Touch support
    resizer.ontouchstart = (e) => {
        isDragging = true;
        resizer.classList.add("dragging");
    };

    document.ontouchmove = (e) => {
        if (!isDragging || !e.touches || !e.touches[0]) return;
        const rect = wrapper.getBoundingClientRect();
        const offsetX = e.touches[0].clientX - rect.left;
        let percentage = (offsetX / rect.width) * 100;
        if (percentage < 25) percentage = 25;
        if (percentage > 75) percentage = 75;
        splitRatio = Math.round(percentage * 10) / 10;
        applySplitRatio(splitRatio);
    };

    document.ontouchend = () => {
        if (isDragging) {
            isDragging = false;
            resizer.classList.remove("dragging");
            localStorage.setItem("ap1_split_ratio", splitRatio);
        }
    };
}


function toggleExamSplitView() {
    isExamSplitView = !isExamSplitView;
    const btnText = document.getElementById("exam-split-toggle-text");
    if (btnText) {
        btnText.innerHTML = isExamSplitView ? '<i class="fa-solid fa-table-columns"></i> Split-View (Nebeneinander)' : '<i class="fa-solid fa-file-invoice" style="color: #f59e0b;"></i> Anlageblatt einblenden';
    }
    const btn = document.getElementById("exam-split-toggle-btn");
    if (btn) {
        if (isExamSplitView) {
            btn.style.background = "#f0f9ff";
            btn.style.borderColor = "#0284c7";
            btn.style.color = "#0369a1";
        } else {
            btn.style.background = "#fffbeb";
            btn.style.borderColor = "#f59e0b";
            btn.style.color = "#b45309";
        }
    }
    renderCurrentExamPage();
}
window.toggleExamSplitView = toggleExamSplitView;

function closeAttachmentPane() {
    isExamSplitView = false;
    const btnText = document.getElementById("exam-split-toggle-text");
    if (btnText) {
        btnText.innerHTML = '<i class="fa-solid fa-file-invoice" style="color: #f59e0b;"></i> Anlageblatt einblenden';
    }
    const btn = document.getElementById("exam-split-toggle-btn");
    if (btn) {
        btn.style.background = "#fffbeb";
        btn.style.borderColor = "#f59e0b";
        btn.style.color = "#b45309";
    }
    renderCurrentExamPage();
}
window.closeAttachmentPane = closeAttachmentPane;


function renderCurrentExamPage() {
    if (!activeExamSet) return;

    const numTasks = activeExamSet.tasks ? activeExamSet.tasks.length : 4;
    const totalPages = numTasks + 1;

    // Dynamically rebuild and update tab button active states
    updateBookletTabs();

    // Update page indicator text & navigation buttons
    const indicator = document.getElementById("exam-page-indicator");
    const prevBtn = document.getElementById("exam-prev-page-btn");
    const nextBtn = document.getElementById("exam-next-page-btn");

    if (prevBtn) {
        prevBtn.disabled = examCurrentPage === 0;
        prevBtn.style.opacity = examCurrentPage === 0 ? "0.5" : "1";
    }

    if (nextBtn) {
        nextBtn.disabled = examCurrentPage === numTasks;
        nextBtn.style.opacity = examCurrentPage === numTasks ? "0.5" : "1";
    }

    if (indicator) {
        if (examCurrentPage === 0) {
            indicator.textContent = `Seite 1 von ${totalPages} (Deckblatt)`;
        } else {
            const curTask = activeExamSet.tasks[examCurrentPage - 1];
            const pts = curTask ? (curTask.totalPoints || curTask.maxPoints || 25) : 25;
            indicator.textContent = `Seite ${examCurrentPage + 1} von ${totalPages} (${examCurrentPage}. Aufgabe - ${pts} Punkte)`;
        }
    }

    const container = document.getElementById("exam-paper-container");
    if (!container) return;

    const deskContainer = document.querySelector(".exam-desk-container");
    const bookletNavbar = document.querySelector(".exam-booklet-navbar");
    const bottomBar = document.getElementById("exam-prev-page-btn") ? document.getElementById("exam-prev-page-btn").parentElement : null;

    if (isExamSplitView) {
        if (deskContainer) deskContainer.classList.add("split-mode");
        if (bookletNavbar) bookletNavbar.classList.add("split-mode");
        if (bottomBar) bottomBar.classList.add("split-mode");

        container.innerHTML = `
            <div class="exam-split-wrapper">
                <!-- Left Pane: Authentic Task / Sheet (Separately scrollable) -->
                <div class="exam-split-col exam-task-col" id="exam-split-task-pane"></div>

                <!-- Draggable Resizer Bar (Breite frei verstellbar) -->
                <div class="exam-split-resizer" id="exam-split-resizer" title="Breite frei verstellen: Mit der Maus nach links oder rechts ziehen">
                    <button type="button" class="resizer-preset-btn" onclick="event.stopPropagation(); setSplitRatioPreset(35)" title="Aufgabe 35% / Anlagen 65%">◧</button>
                    <div class="resizer-grip"></div>
                    <button type="button" class="resizer-preset-btn" onclick="event.stopPropagation(); setSplitRatioPreset(50)" title="Gleichmäßig 50% / 50%">▥</button>
                    <div class="resizer-grip"></div>
                    <button type="button" class="resizer-preset-btn" onclick="event.stopPropagation(); setSplitRatioPreset(65)" title="Aufgabe 65% / Anlagen 35%">◨</button>
                </div>

                <!-- Right Pane: Authentic Anlageblätter / Attachments (Separately scrollable) -->
                <div class="exam-split-col exam-attachments-col" id="exam-split-attachments-pane"></div>
            </div>
        `;

        const taskPane = document.getElementById("exam-split-task-pane");
        const attPane = document.getElementById("exam-split-attachments-pane");

        if (examCurrentPage === 0) {
            renderDeckblatt(taskPane);
        } else {
            renderTaskPage(taskPane, examCurrentPage);
        }

        if (typeof ExamAttachments !== "undefined" && attPane) {
            attPane.innerHTML = ExamAttachments.renderAttachmentsForPage(activeExamSet, examCurrentPage);
        }

        if (taskPane) taskPane.scrollTop = 0;
        if (attPane) attPane.scrollTop = 0;

        initSplitResizer();
    } else {
        if (deskContainer) deskContainer.classList.remove("split-mode");
        if (bookletNavbar) bookletNavbar.classList.remove("split-mode");
        if (bottomBar) bottomBar.classList.remove("split-mode");

        if (examCurrentPage === 0) {
            renderDeckblatt(container);
        } else {
            renderTaskPage(container, examCurrentPage);
        }

        container.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

// Renders the official Deckblatt (Page 0)
function renderDeckblatt(container) {
    const scores = calculateExamScoresSummary();

    let stampHtml = "";
    if (isExamSubmitted) {
        const stampClass = scores.isPassed ? "ihk-stamp-pass" : "ihk-stamp-fail";
        const stampText = scores.isPassed ? "✓ BESTANDEN (Simuliert)" : "✗ NICHT BESTANDEN";
        stampHtml = `
            <div style="text-align: center; margin: 15px 0;">
                <div class="ihk-stamp ${stampClass}">${stampText}</div>
                <div style="font-size: 1.1rem; font-weight: bold; color: ${scores.isPassed ? '#15803d' : '#b91c1c'}; margin-top: 4px;">
                    Gesamtergebnis: ${scores.totalPoints} von 100 Punkten (Note ${scores.gradeNum} • ${scores.gradeText})
                </div>
            </div>
        `;
    }

    const isAp2Exam = activeExamSet && activeExamSet.examLevel === "ap2";

    container.innerHTML = `
        <div class="exam-paper-sheet">
            <!-- Header bar -->
            <div class="exam-paper-header">
                <span>${isAp2Exam ? "Abschlussprüfung Teil 2 (AP2 FIAE) • Simulation" : "Abschlussprüfung Teil 1 • IT-Berufe (Simulation)"}</span>
                <span>Termin: ${escapeHtml(examCandidateInfo.termin)}</span>
                <span>Prüfungszeit: 90 Minuten</span>
            </div>

            <!-- Main Sheet Body -->
            <div class="exam-sheet-content" style="padding-right: 0;">
                <!-- Kopfleiste (Candidate details) -->
                <div class="deckblatt-header-box">
                    <div class="deckblatt-grid">
                        <div class="deckblatt-field">
                            <label>Name, Vorname des Prüflings</label>
                            <input type="text" id="cand-name" value="${escapeHtml(examCandidateInfo.name)}" oninput="examCandidateInfo.name = this.value">
                        </div>
                        <div class="deckblatt-field">
                            <label>Prüflingsnummer</label>
                            <input type="text" id="cand-id" value="${escapeHtml(examCandidateInfo.prueflingsnummer)}" oninput="examCandidateInfo.prueflingsnummer = this.value">
                        </div>
                        <div class="deckblatt-field">
                            <label>Berufs-Nr. / Bereich</label>
                            <input type="text" value="1202 / 64" readonly style="background:#f1f5f9;">
                        </div>
                        <div class="deckblatt-field">
                            <label>Ausbildungsberuf</label>
                            <input type="text" id="cand-beruf" value="${escapeHtml(examCandidateInfo.beruf)}" oninput="examCandidateInfo.beruf = this.value">
                        </div>
                        <div class="deckblatt-field" style="grid-column: span 2;">
                            <label>Zuständige Kammer / Prüfungsbezirk</label>
                            <input type="text" id="cand-ihk" value="${escapeHtml(examCandidateInfo.ihk)}" oninput="examCandidateInfo.ihk = this.value">
                        </div>
                    </div>
                </div>

                <!-- Exam Title Area -->
                <div class="deckblatt-title-area">
                    <div style="font-size: 0.88rem; font-weight: bold; text-transform: uppercase; color: #475569; letter-spacing: 0.04em; margin-bottom: 4px;">
                        ${isAp2Exam ? "Übungsaufgaben nach IHK / BaWü AP2-FIAE-Prüfungsstandard" : "Übungsaufgaben nach bundesweitem AP1-Prüfungsstandard (IHK-orientiert)"}
                    </div>
                    <div class="deckblatt-exam-title">${isAp2Exam ? "Abschlussprüfung Teil 2 (AP2 FIAE) • Simulation" : "Abschlussprüfung Teil 1 (AP1) • Simulation"}</div>
                    <div class="deckblatt-exam-subtitle">${isAp2Exam ? escapeHtml(activeExamSet.subtitle || "Fachinformatiker Anwendungsentwicklung") : "Einrichten eines IT-gestützten Arbeitsplatzes"}</div>
                    <div style="font-size: 1.05rem; font-weight: 700; color: #0284c7; margin-top: 6px;">
                        ${escapeHtml(activeExamSet.title)}
                    </div>
                    <div style="margin-top: 10px; display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
                        <button type="button" onclick="openExamOverviewModal()" style="background: #f0fdf4; border: 1.5px solid #10b981; color: #047857; font-weight: 700; font-size: 0.84rem; padding: 5px 14px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s; box-shadow: 0 1px 3px rgba(16, 185, 129, 0.15);">
                            <i class="fa-solid fa-layer-group"></i> 📚 Alle ${typeof EXAM_SETS !== 'undefined' ? EXAM_SETS.length : 21} Prüfungen ansehen &amp; wechseln
                        </button>
                        <button type="button" onclick="exitExamMode()" style="background: #fef2f2; border: 1.5px solid #ef4444; color: #b91c1c; font-weight: 700; font-size: 0.84rem; padding: 5px 14px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s; box-shadow: 0 1px 3px rgba(239, 68, 68, 0.15);">
                            <i class="fa-solid fa-house"></i> 🏠 Zurück zur Hauptseite
                        </button>
                    </div>
                </div>

                ${stampHtml}

                ${isExamSubmitted ? `
                <div style="background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%); border: 1.5px solid #6ee7b7; border-radius: 8px; padding: 12px 16px; margin: 12px 0; text-align: left; box-shadow: 0 2px 6px rgba(16, 185, 129, 0.08);">
                    <div style="font-weight: bold; color: #065f46; font-size: 0.95rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
                        <span><i class="fa-solid fa-file-circle-check" style="color: #059669;"></i> Deine Antworten sind vollständig gespeichert!</span>
                        <span style="font-size: 0.78rem; background: #d1fae5; color: #047857; padding: 2px 8px; border-radius: 4px; font-weight: 700;">IHK-Prüfungsheft Simulation</span>
                    </div>
                    <p style="font-size: 0.85rem; color: #064e3b; margin: 6px 0 0 0; line-height: 1.45;">
                        Bei handschriftlichen IHK-Freitextaufgaben werden die Punkte im <strong>rechten Korrekturrand</strong> jeder Aufgabe eingetragen. Deine Antworten wurden automatisch mit der Musterlösung abgeglichen. Du kannst die Punkte unten mit der <strong>⚡ Auto-Korrektur</strong> neu berechnen, deine <strong>Punkte direkt eingeben (z. B. 55 Punkte)</strong> oder zu <strong>Aufgabe 1 bis 4</strong> blättern, um deine Texte mit der offiziellen Musterlösung zu vergleichen!
                    </p>
                    <div style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
                        <button type="button" onclick="autoGradeEntireExam(true); renderCurrentExamPage();" style="background: #0284c7; color: white; border: none; font-size: 0.82rem; font-weight: 700; padding: 6px 14px; border-radius: 5px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 1px 3px rgba(2, 132, 199, 0.2);">
                            <i class="fa-solid fa-wand-magic-sparkles"></i> ⚡ Auto-Korrektur (Schlüsselwörter auswerten)
                        </button>
                        <button type="button" onclick="setCustomTotalExamScore()" style="background: #10b981; color: white; border: none; font-size: 0.82rem; font-weight: 700; padding: 6px 14px; border-radius: 5px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 1px 3px rgba(16, 185, 129, 0.2);">
                            <i class="fa-solid fa-pen-to-square"></i> ✏️ Gesamtpunkte anpassen (z. B. 55 Pkt)
                        </button>
                    </div>
                </div>` : ''}

                <!-- Two-column info boxes -->
                <div class="deckblatt-columns">
                    <!-- Scope box (Left) -->
                    <div class="deckblatt-scope-box">
                        <h4><i class="fa-solid fa-list-check"></i> Prüfungsumfang</h4>
                        <ul>
                            <li><strong>${activeExamSet.tasks ? activeExamSet.tasks.length : 4} gebundene / ungebundene Aufgaben</strong></li>
                            <li><strong>Bearbeitungszeit: 90 Minuten</strong></li>
                            <li><strong>Gesamtpunktzahl: 100 Punkte</strong></li>
                            <li>Die Aufgaben werden gemäß amtlichem Prüfungsschlüssel bewertet (insgesamt 100 Punkte).</li>
                            <li><strong>Erlaubte Hilfsmittel:</strong> IT-Handbuch / Tabellenbuch, netzunabhängiger, nicht programmierbarer Taschenrechner.</li>
                        </ul>

                        <div style="margin-top: 15px; padding: 10px; background: #e0f2fe; border: 1px solid #7dd3fc; border-radius: 4px; font-size: 0.85rem;">
                            <strong>100-Punkte-Notenschlüssel (Kammer-Standard):</strong><br>
                            100 – 92 Pkt: Note 1 (sehr gut)<br>
                            &lt; 92 – 81 Pkt: Note 2 (gut)<br>
                            &lt; 81 – 67 Pkt: Note 3 (befriedigend)<br>
                            &lt; 67 – 50 Pkt: Note 4 (ausreichend)<br>
                            &lt; 50 – 30 Pkt: Note 5 (mangelhaft)<br>
                            &lt; 30 – 0 Pkt: Note 6 (ungenügend)
                        </div>
                    </div>

                    <!-- Instructions box (Right) -->
                    <div class="deckblatt-instructions-box">
                        <h4><i class="fa-solid fa-triangle-exclamation"></i> Amtliche Bearbeitungshinweise</h4>
                        <ol>
                            <li>Prüfen Sie diesen Prüfungssatz vor Beginn auf Vollständigkeit (Deckblatt und Aufgaben 1 bis 4).</li>
                            <li>Tragen Sie Ihren Namen und Ihre Prüflingsnummer oben in die Kopfleiste ein.</li>
                            <li>Lösungen sind handschriftlich auf den vorgegebenen Linien oder in den Tabellen einzutragen.</li>
                            <li>Für Berechnungen ist das dafür vorgesehene 5-mm-Rechengitter (Kästchen) zu nutzen. Rechenwege müssen nachvollziehbar sein.</li>
                            <li>Werden mehr Angaben gemacht als ausdrücklich verlangt (z. B. 4 statt 2 Gründe), werden ausschließlich die ersten verlangten Angaben bewertet.</li>
                            <li>Nicht zutreffende Tabellenfelder sind mit einem Schrägstrich (/) zu sperren.</li>
                            <li>Bei Diagrammen sind standardisierte Notationen (UML, EPK, BPMN 2.0, DIN 69900) zu verwenden.</li>
                            <li>Der rechte Rand (Korrekturrand) ist für die Korrektur bestimmt und darf nicht beschrieben werden.</li>
                        </ol>
                    </div>
                </div>

                <!-- Official Evaluation Table (Bewertungsfeld) -->
                <div style="margin-top: 14px;">
                    <div style="font-weight: bold; font-size: 0.95rem; margin-bottom: 4px; text-transform: uppercase;">
                        Bewertung durch den Prüfungsausschuss (Ergebnisübersicht):
                    </div>
                    <div class="deckblatt-eval-table-wrap">
                        <table class="deckblatt-eval-table">
                            <thead>
                                <tr>
                                    <th style="text-align: left;">Prüfungsaufgabe</th>
                                    <th>Höchstpunktzahl</th>
                                    <th>Erreichte Punkte</th>
                                    <th>Korrektor-Paraphe</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${activeExamSet.tasks.map((t, idx) => {
                                    const pts = t.totalPoints || t.maxPoints || 25;
                                    const titleStr = t.title || '';
                                    const label = titleStr.includes(':') ? titleStr.split(':')[1].trim() : titleStr;
                                    const scoreVal = (scores.taskPoints && scores.taskPoints[idx] !== undefined) ? scores.taskPoints[idx] : 0;
                                    return `<tr>
                                        <td class="label-col">${idx + 1}. Aufgabe: ${escapeHtml(label)}</td>
                                        <td>${pts}</td>
                                        ${isExamSubmitted ? `
                                        <td style="text-align: center; padding: 4px;">
                                            <input type="number" min="0" max="${pts}" step="0.5" value="${scoreVal}"
                                                   onchange="setTaskScoreDirectly(${idx}, this.value)"
                                                   style="width: 65px; text-align: center; font-weight: bold; font-size: 1rem; border: 1.5px solid ${scoreVal >= (pts*0.5) ? '#10b981' : '#f87171'}; border-radius: 4px; padding: 3px; color: ${scoreVal >= (pts*0.5) ? '#065f46' : '#991b1b'}; background: ${scoreVal >= (pts*0.5) ? '#ecfdf5' : '#fef2f2'};"
                                                   title="Punkte für ${idx + 1}. Aufgabe direkt anpassen">
                                        </td>
                                    ` : `<td style="font-weight: bold; font-size: 1.05rem; color: #dc2626;">${scoreVal}</td>`}
                                        <td style="color: #64748b; font-style: italic;">${isExamSubmitted ? 'gez. Prüfer' : ''}</td>
                                    </tr>`;
                                }).join('')}
                                <tr class="total-row">
                                    <td class="label-col">Gesamtpunktzahl / Endnote:</td>
                                    <td>100</td>
                                    <td style="color: #dc2626; font-size: 1.15rem;">${scores.totalPoints} Punkte</td>
                                    <td><strong>Note: ${isExamSubmitted ? scores.gradeNum + ' (' + scores.gradeText + ')' : '—'}</strong></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Start Action Button -->
                <div style="text-align: center; margin-top: 24px;">
                    <button class="btn btn-primary" onclick="changeExamPage(1)" style="font-size: 1.05rem; padding: 0.75rem 1.6rem; font-weight: bold; display: inline-flex; align-items: center; gap: 0.5rem; box-shadow: 0 4px 10px rgba(16, 185, 129, 0.3);">
                        <i class="fa-solid fa-play"></i> Mit 1. Aufgabe (25 Punkte) beginnen →
                    </button>
                    <div style="text-align: center; margin-top: 10px; font-size: 0.72rem; color: #64748b; font-style: italic;">
                        Unabhängige Prüfungssimulation zur Prüfungsvorbereitung • Fiktive Modellunternehmen nach bundesweitem IHK-Prüfungsschema
                    </div>
                </div>
            </div>

            <!-- Page Footer -->
            <div class="exam-paper-footer">
                <span>${isAp2Exam ? 'AP2-Prüfungssimulation (FIAE)' : 'AP1-Prüfungssimulation'} • IT-Berufe (Kammer-Standard)</span>
                <span>Deckblatt (Seite 1 von ${activeExamSet.tasks.length + 1})</span>
                <span>Weiterblättern zur 1. Aufgabe →</span>
            </div>
        </div>
    `;
}

// Renders an authentic Task Page (1..4)
function renderTaskPage(container, pageIndex) {
    const task = activeExamSet.tasks[pageIndex - 1];
    if (!task) return;

    // Check if Ausgangssituation should be displayed (on page 1 or always if applicable)
    let ausgangssituationHtml = "";
    if (pageIndex === 1 && activeExamSet.ausgangssituation) {
        ausgangssituationHtml = `
            <div class="exam-ausgangssituation-frame">
                <div class="exam-ausgangssituation-title">
                    Die Aufgaben 1 bis ${activeExamSet.tasks ? activeExamSet.tasks.length : 4} beziehen sich auf die folgende Ausgangssituation:
                </div>
                <div class="exam-ausgangssituation-body">
                    ${escapeHtml(activeExamSet.ausgangssituation)}
                </div>
            </div>
        `;
    }

    // Build Subtasks HTML & Korrekturrand HTML
    let subtasksHtml = "";
    let korrekturrandHtml = "";

    task.subtasks.forEach(sub => {
        // Saved response
        const userVal = examAnswersData[sub.id] || "";
        const earnedPts = examScores[sub.id] !== undefined ? examScores[sub.id] : (isExamSubmitted ? 0 : "");

        // Korrekturrand Item
        const shortLabel = sub.label.split(')')[0] + ')';
        korrekturrandHtml += `
            <div class="exam-korrekturrand-item">
                <span class="exam-korrekturrand-pts">${shortLabel} [ / ${sub.points} P ]</span>
                <div class="exam-korrekturrand-box">
                    <input type="number" min="0" max="${sub.points}" class="exam-korrekturrand-input" 
                           value="${earnedPts}" 
                           placeholder="${sub.points}"
                           onchange="updateSubtaskScore('${sub.id}', this.value, ${sub.points})">
                </div>
            </div>
        `;

        // Stencil banner
        let stencilHtml = "";
        if (sub.stencil) {
            stencilHtml = `<div class="exam-stencil-banner">[ ${escapeHtml(sub.stencil)} ]</div>`;
        }

        // SVG Illustration
        let svgHtml = "";
        if (sub.svgIllustration) {
            svgHtml = `<div style="margin: 10px 0;">${sub.svgIllustration}</div>`;
        }

        // Input element according to type
        let inputHtml = "";
        if (sub.type === "lines") {
            const lines = sub.linesCount || 4;
            const heightPx = lines * 28;
            inputHtml = `
                <div class="exam-ruled-lines-wrapper" style="height: ${heightPx}px;">
                    <textarea class="exam-ruled-textarea" 
                              style="height: ${heightPx}px;" 
                              placeholder="Antwort hier formulieren..." 
                              oninput="saveSubtaskAnswer('${sub.id}', this.value)">${escapeHtml(userVal)}</textarea>
                </div>
            `;
        } else if (sub.type === "math-grid") {
            const rows = (sub.gridConfig && sub.gridConfig.rows) ? sub.gridConfig.rows : 6;
            const heightPx = rows * 20 + 20;
            inputHtml = `
                <div class="exam-math-grid-wrapper" style="height: ${heightPx}px;">
                    <textarea class="exam-math-textarea" 
                              style="height: ${heightPx}px;"
                              placeholder="Rechenweg und Ergebnis hier eintragen (1 Kästchen = 1 Zeichen)..." 
                              oninput="saveSubtaskAnswer('${sub.id}', this.value)">${escapeHtml(userVal)}</textarea>
                </div>
            `;
        } else if (sub.type === "table" && sub.tableConfig) {
            const cfg = sub.tableConfig;
            const isMatching = cfg.type === "matching";
            const targetCols = cfg.targetCols || (cfg.targetCol !== undefined ? [cfg.targetCol] : (isMatching ? [0] : []));
            const options = cfg.options || [];

            // Headers
            let thead = "<tr>";
            cfg.headers.forEach(h => {
                thead += `<th>${escapeHtml(h)}</th>`;
            });
            thead += "</tr>";

            let tbody = "";
            cfg.rows.forEach((row, rIdx) => {
                tbody += "<tr>";
                row.forEach((cell, cIdx) => {
                    const cellKey = `${sub.id}_tbl_${rIdx}_${cIdx}`;
                    const solKey = `${rIdx}_${cIdx}`;
                    const expectedVal = (cfg.solutions && cfg.solutions[solKey] !== undefined)
                                        ? cfg.solutions[solKey].trim()
                                        : (cell || "").trim();
                    const isSlash = cell === "/" || expectedVal === "/";
                    const isMatchingTarget = isMatching && targetCols.includes(cIdx);
                    const isBlankInput = !isMatching && cell === "";

                    if (isSlash) {
                        tbody += `<td class="diagonal-slash" style="text-align: center; font-weight: bold;">/</td>`;
                    } else if (isMatchingTarget) {
                        // Dropdown selection cell (starts empty on -- Bitte zuordnen --)
                        const userVal = examAnswersData[cellKey] !== undefined ? examAnswersData[cellKey] : "";
                        const colOptions = (cfg.colOptions && cfg.colOptions[cIdx]) ? cfg.colOptions[cIdx] : options;
                        
                        let selectHtml = `<select class="exam-table-select" data-sub-id="${sub.id}" data-row-idx="${rIdx}" data-col-idx="${cIdx}" id="${cellKey}" onchange="saveSubtaskAnswer('${cellKey}', this.value)" ${isExamSubmitted ? "disabled" : ""}>`;
                        selectHtml += `<option value="">-- Bitte zuordnen --</option>`;
                        colOptions.forEach(opt => {
                            const sel = userVal === opt ? "selected" : "";
                            selectHtml += `<option value="${escapeHtml(opt)}" ${sel}>${escapeHtml(opt)}</option>`;
                        });
                        selectHtml += `</select>`;

                        // Submission feedback
                        let evalHtml = "";
                        let tdClass = "";
                        if (isExamSubmitted) {
                            tdClass = "cell-evaluated ";
                            if (userVal === expectedVal) {
                                tdClass += "cell-correct";
                                evalHtml = `<span class="cell-correct-check"><i class="fa-solid fa-check"></i> Richtig</span>`;
                            } else {
                                tdClass += "cell-incorrect";
                                evalHtml = `<span class="cell-solution-hint">Lösung: ${escapeHtml(expectedVal)}</span>`;
                            }
                        }

                        tbody += `<td class="${tdClass}" style="min-width: 170px;">${selectHtml}${evalHtml}</td>`;

                    } else if (isBlankInput) {
                        // Editable text input cell for blanks to be calculated by student
                        // Starts completely empty before submission
                        const userVal = examAnswersData[cellKey] !== undefined ? examAnswersData[cellKey] : "";
                        
                        let evalHtml = "";
                        let tdClass = "";
                        if (isExamSubmitted) {
                            tdClass = "cell-evaluated ";
                            const userNorm = userVal.trim().toLowerCase().replace(/[\s\.,€\/]/g, '');
                            const expectedNorm = expectedVal.toLowerCase().replace(/[\s\.,€\/]/g, '');
                            if (userNorm && (userNorm === expectedNorm || expectedNorm.includes(userNorm))) {
                                tdClass += "cell-correct";
                                evalHtml = `<span class="cell-correct-check"><i class="fa-solid fa-check"></i> Korrekt</span>`;
                            } else {
                                tdClass += "cell-incorrect";
                                evalHtml = `<span class="cell-solution-hint">Musterlösung: ${escapeHtml(expectedVal)}</span>`;
                            }
                        }

                        tbody += `
                            <td class="${tdClass}">
                                <input type="text" class="exam-table-input" 
                                       id="${cellKey}"
                                       value="${escapeHtml(userVal)}" 
                                       placeholder="Eintragen..." 
                                       oninput="saveSubtaskAnswer('${cellKey}', this.value)"
                                       ${isExamSubmitted ? "readonly" : ""}>
                                ${evalHtml}
                            </td>
                        `;
                    } else {
                        // Given value / readable static prompt text
                        const isHeaderCol = cIdx === 0;
                        const cellStyle = isHeaderCol ? "font-weight: 600; background: #f8fafc; color: #1e293b;" : "background: #fafafa; color: #1e293b;";
                        tbody += `
                            <td style="${cellStyle}">
                                <div class="exam-table-cell-text">${escapeHtml(cell)}</div>
                            </td>
                        `;
                    }
                });
                tbody += "</tr>";
            });

            // Options Pool Box for matching tasks
            let optionsPoolHtml = "";
            if (isMatching && options.length > 0) {
                let badgesHtml = "";
                options.forEach((opt, oIdx) => {
                    const parts = opt.split(/[-–:]/);
                    const keyBadge = parts.length > 1 ? parts[0].trim() : `${oIdx + 1}`;
                    const labelText = parts.length > 1 ? parts.slice(1).join('-').trim() : opt;
                    badgesHtml += `
                        <button type="button" class="option-badge" onclick="fillNextMatchingDropdown('${sub.id}', '${escapeHtml(opt).replace(/'/g, "\\'")}')" title="Klicken, um '${escapeHtml(opt)}' in das nächste freie Tabellenfeld einzutragen">
                            <span class="badge-key">${escapeHtml(keyBadge)}</span>
                            <span>${escapeHtml(labelText)}</span>
                        </button>
                    `;
                });

                optionsPoolHtml = `
                    <div class="exam-table-options-pool">
                        <div class="options-pool-header">
                            <i class="fa-solid fa-list-check"></i>
                            <span>Verfügbare Optionen zur Zuordnung:</span>
                            <span class="options-pool-hint">(Klicken Sie auf eine Option oder wählen Sie im Dropdown)</span>
                        </div>
                        <div class="options-pool-badges">
                            ${badgesHtml}
                        </div>
                    </div>
                `;
            }

            inputHtml = `
                <div class="exam-din-table-wrap">
                    <table class="exam-din-table">
                        <thead>${thead}</thead>
                        <tbody>${tbody}</tbody>
                    </table>
                </div>
                ${optionsPoolHtml}
            `;
        }

        // Model Solution Box (always visible after submit; toggleable during non-timed practice mode)
        const subSolText = sub.solution || sub.musterloesung || "";
        const hasSubSolution = Boolean(subSolText || sub.solutionSvgIllustration);
        let solutionHtml = "";
        if (hasSubSolution && isExamSubmitted) {
            solutionHtml = `
                <div class="exam-solution-box">
                    <h5><i class="fa-solid fa-circle-check"></i> Musterlösung &amp; Bewertungshinweise (${sub.points} Punkte):</h5>
                    ${sub.solutionSvgIllustration ? `<div style="margin: 12px 0;">${sub.solutionSvgIllustration}</div>` : ""}
                    <div class="exam-solution-body" style="white-space: pre-line;">${escapeHtml(subSolText)}</div>
                    <div style="margin-top: 8px; display: flex; align-items: center; justify-content: space-between; border-top: 1px dashed #86efac; padding-top: 6px;">
                        <span style="font-size: 0.82rem; font-weight: 700; color: #15803d;">Punkte für Teilaufgabe im Korrekturrand vergeben:</span>
                        <div style="display: flex; gap: 4px;">
                            <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.8rem;" onclick="updateSubtaskScore('${sub.id}', 0, ${sub.points})">0 Pkt</button>
                            <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.8rem;" onclick="updateSubtaskScore('${sub.id}', Math.round(${sub.points}/2), ${sub.points})">Halbe Pkt</button>
                            <button class="btn btn-primary" style="padding: 2px 8px; font-size: 0.8rem;" onclick="updateSubtaskScore('${sub.id}', ${sub.points}, ${sub.points})">Volle ${sub.points} Pkt</button>
                        </div>
                    </div>
                </div>
            `;
        } else if (hasSubSolution && !isSimulationMode) {
            solutionHtml = `
                <div style="margin-top: 8px;">
                    <button type="button" class="btn btn-secondary" id="exam-sol-btn-${sub.id}" onclick="toggleExamSubtaskSolution('${sub.id}')" style="font-size: 0.82rem; padding: 4px 10px; border: 1px solid #16a34a; color: #15803d; background: #f0fdf4;">
                        <i class="fa-solid fa-eye"></i> Musterlösung prüfen
                    </button>
                    <div class="exam-solution-box" id="exam-sol-box-${sub.id}" style="display: none; margin-top: 6px;">
                        <h5><i class="fa-solid fa-circle-check"></i> Musterlösung &amp; Bewertungshinweise (${sub.points} Punkte):</h5>
                        ${sub.solutionSvgIllustration ? `<div style="margin: 12px 0;">${sub.solutionSvgIllustration}</div>` : ""}
                        <div class="exam-solution-body" style="white-space: pre-line;">${escapeHtml(subSolText)}</div>
                        <div style="margin-top: 8px; display: flex; align-items: center; justify-content: space-between; border-top: 1px dashed #86efac; padding-top: 6px;">
                            <span style="font-size: 0.82rem; font-weight: 700; color: #15803d;">Selbstbewertung (Korrekturrand):</span>
                            <div style="display: flex; gap: 4px;">
                                <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.8rem;" onclick="updateSubtaskScore('${sub.id}', 0, ${sub.points})">0 Pkt</button>
                                <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.8rem;" onclick="updateSubtaskScore('${sub.id}', Math.round(${sub.points}/2), ${sub.points})">Halbe Pkt</button>
                                <button class="btn btn-primary" style="padding: 2px 8px; font-size: 0.8rem;" onclick="updateSubtaskScore('${sub.id}', ${sub.points}, ${sub.points})">Volle ${sub.points} Pkt</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        subtasksHtml += `
            <div class="exam-subtask-container">
                <div class="exam-subtask-title-row">
                    <div class="exam-subtask-text">
                        <strong>${escapeHtml(sub.label)}</strong>
                    </div>
                    <div class="exam-subtask-points">${sub.points} Punkte</div>
                </div>
                <div style="font-size: 0.93rem; line-height: 1.5; color: #000; margin-bottom: 6px; white-space: pre-line;">
                    ${escapeHtml(sub.text)}
                </div>
                ${stencilHtml}
                ${svgHtml}
                ${inputHtml}
                ${solutionHtml}
            </div>
        `;
    });

    const totalPages = activeExamSet.tasks.length + 1;
    const examTypeLabel = activeExamSet.examLevel === "ap2" ? "AP2-Prüfungssimulation (FIAE)" : "AP1-Prüfungssimulation";
    container.innerHTML = `
        <div class="exam-paper-sheet">
            <!-- Header bar -->
            <div class="exam-paper-header">
                <span>${examTypeLabel} • Fachinformatiker/-in</span>
                <span>${task.title.split(':')[0]}</span>
                <span>Seite ${pageIndex + 1} von ${totalPages}</span>
            </div>

            <!-- Sheet Main (Two Columns) -->
            <div class="exam-sheet-main">
                <!-- Left Content Column -->
                <div class="exam-sheet-content">
                    ${ausgangssituationHtml}
                    <h3 class="exam-task-header">${escapeHtml(task.title)}</h3>
                    ${subtasksHtml}
                </div>

                <!-- Right Korrekturrand Column -->
                <div class="exam-korrekturrand">
                    <div class="exam-korrekturrand-title">Korrekturrand</div>
                    ${korrekturrandHtml}
                </div>
            </div>

            <!-- Page Footer -->
            <div class="exam-paper-footer">
                <span>${examTypeLabel} • ${escapeHtml(activeExamSet.title.split(':')[0])}</span>
                <span>${pageIndex < activeExamSet.tasks.length ? 'Fortsetzung ' + (pageIndex + 1) + '. Aufgabe →' : 'Ende der Prüfungsaufgaben'}</span>
            </div>
        </div>
    `;
}

// Toggle individual subtask model solution during non-timed practice mode
function toggleExamSubtaskSolution(subId) {
    const box = document.getElementById(`exam-sol-box-${subId}`);
    const btn = document.getElementById(`exam-sol-btn-${subId}`);
    if (!box) return;
    const isHidden = box.style.display === "none" || !box.style.display;
    box.style.display = isHidden ? "block" : "none";
    if (btn) {
        btn.innerHTML = isHidden
            ? '<i class="fa-solid fa-eye-slash"></i> Musterlösung ausblenden'
            : '<i class="fa-solid fa-eye"></i> Musterlösung prüfen';
    }
}
window.toggleExamSubtaskSolution = toggleExamSubtaskSolution;

// Saves a subtask's user answer in memory
function saveSubtaskAnswer(key, value) {
    examAnswersData[key] = value;
}

// Helper for matching tables: assigns selected option to active or next empty dropdown
function fillNextMatchingDropdown(subId, val) {
    if (isExamSubmitted) return;
    const selects = document.querySelectorAll(`select[data-sub-id="${subId}"]`);
    if (!selects || selects.length === 0) return;
    
    let target = null;
    if (document.activeElement && document.activeElement.matches && document.activeElement.matches(`select[data-sub-id="${subId}"]`)) {
        target = document.activeElement;
    } else {
        for (const sel of selects) {
            if (!sel.value) {
                target = sel;
                break;
            }
        }
    }
    if (!target) {
        target = selects[0];
    }
    if (target) {
        target.value = val;
        // Trigger save
        const cellKey = target.id;
        if (cellKey) {
            saveSubtaskAnswer(cellKey, val);
        }
        target.dispatchEvent(new Event('change'));
        target.style.backgroundColor = '#dcfce7';
        setTimeout(() => { target.style.backgroundColor = ''; }, 350);
    }
}
window.fillNextMatchingDropdown = fillNextMatchingDropdown;
window.saveSubtaskAnswer = saveSubtaskAnswer;

// Updates a subtask score in memory and re-evaluates
function updateSubtaskScore(subId, pointsStr, maxPoints) {
    let p = parseFloat(pointsStr);
    if (isNaN(p) || p < 0) p = 0;
    if (p > maxPoints) p = maxPoints;

    examScores[subId] = p;

    // Update input field if present on current page
    const inp = document.querySelector(`input[data-subid="${subId}"]`);
    if (inp) inp.value = p;
}

// Calculates scores across all tasks (dynamic task count)

// =========================================================================
// INTELLIGENTE AUTO-KORREKTUR & PUNKTE-VERWALTUNG FÜR FREITEXT-PRÜFUNGEN
// =========================================================================

// Bewertet eine einzelne Teilaufgabe anhand der Musterlösung und Schlüsselwörter
function autoGradeSubtask(sub) {
    if (!sub) return 0;
    const maxPts = sub.points || 0;
    if (maxPts <= 0) return 0;

    // A) Zuordnungstabellen & Rechentabellen (gespeichert unter `${sub.id}_tbl_${rIdx}_${cIdx}`)
    if ((sub.type === "table" || sub.tableConfig) && sub.tableConfig && sub.tableConfig.rows) {
        const cfg = sub.tableConfig;
        const isMatching = cfg.type === "matching";
        const targetCols = cfg.targetCols || (cfg.targetCol !== undefined ? [cfg.targetCol] : (isMatching ? [0] : []));
        let gradableCells = 0;
        let correctCells = 0;

        cfg.rows.forEach((row, rIdx) => {
            if (!Array.isArray(row)) return;
            row.forEach((cell, cIdx) => {
                const solKey = `${rIdx}_${cIdx}`;
                const expectedVal = (cfg.solutions && cfg.solutions[solKey] !== undefined)
                    ? String(cfg.solutions[solKey]).trim()
                    : String(cell || "").trim();
                const isSlash = cell === "/" || expectedVal === "/";
                const isMatchingTarget = isMatching && targetCols.includes(cIdx);
                const isBlankInput = !isMatching && cell === "";

                if (!isSlash && (isMatchingTarget || isBlankInput)) {
                    gradableCells++;
                    const cellKey = `${sub.id}_tbl_${rIdx}_${cIdx}`;
                    const rawVal = examAnswersData[cellKey] !== undefined ? String(examAnswersData[cellKey]).trim() : "";
                    if (!rawVal) return;

                    if (isMatchingTarget) {
                        if (rawVal === expectedVal) correctCells++;
                    } else {
                        const userNorm = rawVal.toLowerCase().replace(/[\s\.,€\/]/g, "");
                        const expNorm = expectedVal.toLowerCase().replace(/[\s\.,€\/]/g, "");
                        if (userNorm && (userNorm === expNorm || expNorm.includes(userNorm))) {
                            correctCells++;
                        }
                    }
                }
            });
        });

        if (gradableCells > 0) {
            return Math.min(maxPts, Math.round((correctCells / gradableCells) * maxPts * 10) / 10);
        }
    }

    const userVal = examAnswersData[sub.id];
    if (userVal === undefined || userVal === null) return 0;

    const userStr = typeof userVal === "string" ? userVal.trim() : JSON.stringify(userVal);
    if (!userStr || userStr.length < 3) return 0;

    // B) Freitext (lines) & Rechengitter (math-grid)
    const solText = sub.solution || sub.musterloesung || "";
    if (!solText) {
        return Math.min(maxPts, Math.round(maxPts * Math.min(1.0, userStr.length / 120) * 0.7 * 10) / 10);
    }

    const stopWords = new Set(["der","die","das","ein","eine","einer","eines","einem","einen","und","oder","aber","wenn","dann","nach","mit","von","für","über","unter","vor","hinter","durch","bei","aus","auf","zu","zum","zur","im","in","am","an","ist","sind","war","waren","wird","werden","wurde","wurden","kann","können","konnte","könnten","muss","müssen","sollte","sollten","wie","als","auch","nicht","dass","sich","man","es","er","sie","ihre","ihrer","ihrem","ihren","seine","seiner","seinem","seinen","welche","welcher","welches","dieser","diese","dieses"]);

    const words = solText.toLowerCase().match(/[a-z0-9äöüß\-\.\/]{3,}/g) || [];
    const keywords = [];
    const seen = new Set();
    words.forEach(w => {
        if (!stopWords.has(w) && !seen.has(w) && !/^\d+$/.test(w)) {
            seen.add(w);
            keywords.push(w);
        }
    });

    if (keywords.length === 0) {
        return Math.min(maxPts, Math.round(maxPts * 0.6 * 10) / 10);
    }

    const userLower = userStr.toLowerCase();
    let matches = 0;
    keywords.forEach(kw => {
        const stem = kw.length > 5 ? kw.slice(0, 5) : kw;
        if (userLower.includes(kw) || (stem.length >= 4 && userLower.includes(stem))) {
            matches++;
        }
    });

    const keywordRatio = matches / Math.max(keywords.length * 0.35, 4);
    const lengthBonus = Math.min(1.0, userStr.length / 100);

    let scoreRatio = (Math.min(1.0, keywordRatio) * 0.8) + (lengthBonus * 0.2);
    if (matches >= 2 && scoreRatio < 0.45) scoreRatio = 0.50;

    const earned = Math.min(maxPts, Math.round(maxPts * scoreRatio * 10) / 10);
    return Math.max(0, earned);
}

// Bewertet automatisch die gesamte Prüfung
function autoGradeEntireExam(forceOverwrite = false) {
    if (!activeExamSet || !activeExamSet.tasks) return;

    activeExamSet.tasks.forEach(task => {
        if (!task.subtasks) return;
        task.subtasks.forEach(sub => {
            if (forceOverwrite || examScores[sub.id] === undefined || examScores[sub.id] === 0) {
                const autoPts = autoGradeSubtask(sub);
                examScores[sub.id] = autoPts;
            }
        });
    });
}

// Ermöglicht die direkte Eingabe der Punkte für eine Aufgabe auf dem Deckblatt
function setTaskScoreDirectly(taskIdx, newPtsStr) {
    if (!activeExamSet || !activeExamSet.tasks || !activeExamSet.tasks[taskIdx]) return;
    const task = activeExamSet.tasks[taskIdx];
    const maxPts = task.totalPoints || task.maxPoints || 25;
    let newPts = parseFloat(newPtsStr);
    if (isNaN(newPts) || newPts < 0) newPts = 0;
    if (newPts > maxPts) newPts = maxPts;

    const subCount = task.subtasks ? task.subtasks.length : 1;
    if (task.subtasks && subCount > 0) {
        const factor = maxPts > 0 ? (newPts / maxPts) : 0;
        task.subtasks.forEach(sub => {
            examScores[sub.id] = Math.round((sub.points * factor) * 10) / 10;
        });
    }

    renderCurrentExamPage();
}

// Schnelleingabe der Gesamtpunktzahl (z.B. für extern mit KI ermittelte Punkte)
function setCustomTotalExamScore() {
    const cur = calculateExamScoresSummary().totalPoints;
    const input = prompt("Gib deine gewünschte Gesamtpunktzahl (0 bis 100 Punkte) ein (z. B. 55 für dein KI-Ergebnis):", cur > 0 ? cur : "55");
    if (input === null) return;
    let target = parseFloat(input);
    if (isNaN(target) || target < 0) target = 0;
    if (target > 100) target = 100;

    if (!activeExamSet || !activeExamSet.tasks) return;

    activeExamSet.tasks.forEach(task => {
        const taskMax = task.totalPoints || task.maxPoints || 25;
        const taskTarget = (target * (taskMax / 100.0));
        const subFactor = taskMax > 0 ? (taskTarget / taskMax) : 0;
        if (task.subtasks) {
            task.subtasks.forEach(sub => {
                examScores[sub.id] = Math.round((sub.points * subFactor) * 10) / 10;
            });
        }
    });

    renderCurrentExamPage();
}

window.autoGradeSubtask = autoGradeSubtask;
window.autoGradeEntireExam = autoGradeEntireExam;
window.setTaskScoreDirectly = setTaskScoreDirectly;
window.setCustomTotalExamScore = setCustomTotalExamScore;


function calculateExamScoresSummary() {
    const numTasks = activeExamSet && activeExamSet.tasks ? activeExamSet.tasks.length : 4;
    if (!activeExamSet) return { taskPoints: new Array(numTasks).fill(0), totalPoints: 0, gradeNum: 6, gradeText: "ungenügend", isPassed: false };

    let taskPoints = new Array(numTasks).fill(0);

    activeExamSet.tasks.forEach((task, tIdx) => {
        let taskSum = 0;
        task.subtasks.forEach(sub => {
            if (examScores[sub.id] !== undefined) {
                taskSum += examScores[sub.id];
            }
        });
        taskPoints[tIdx] = Math.round(taskSum * 10) / 10;
    });

    const total = Math.round(taskPoints.reduce((a, b) => a + b, 0) * 10) / 10;

    let gradeNum = 6;
    let gradeText = "ungenügend";

    if (total >= 92) {
        gradeNum = 1; gradeText = "sehr gut";
    } else if (total >= 81) {
        gradeNum = 2; gradeText = "gut";
    } else if (total >= 67) {
        gradeNum = 3; gradeText = "befriedigend";
    } else if (total >= 50) {
        gradeNum = 4; gradeText = "ausreichend";
    } else if (total >= 30) {
        gradeNum = 5; gradeText = "mangelhaft";
    } else {
        gradeNum = 6; gradeText = "ungenügend";
    }

    return {
        taskPoints: taskPoints,
        totalPoints: total,
        gradeNum: gradeNum,
        gradeText: gradeText,
        isPassed: total >= 50
    };
}

// Submits the exam, stamps the Deckblatt and displays evaluation
function submitExam() {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
    isExamSubmitted = true;
    isExamPaused = false;

    const pauseBtn = document.getElementById("exam-pause-btn");
    if (pauseBtn) pauseBtn.style.display = "none";
    const pauseOverlay = document.getElementById("exam-pause-overlay");
    if (pauseOverlay) pauseOverlay.style.display = "none";

    // Prüfen, ob bereits Punkte manuell eingetragen wurden. Wenn nicht, intelligente Auto-Korrektur ausführen!
    const hasManualScores = Object.values(examScores).some(p => p > 0);
    if (!hasManualScores) {
        autoGradeEntireExam(false);
    }

    // Calculate score
    const res = calculateExamScoresSummary();

    // Switch to Deckblatt to display stamp and scores
    examCurrentPage = 0;
    renderCurrentExamPage();

    // Alert user
    const msg = res.isPassed
        ? `🎉 Herzlichen Glückwunsch! Du hast die Prüfung BESTANDEN!\n\nGesamtergebnis: ${res.totalPoints} von 100 Punkten\nPrüfungsnote: Note ${res.gradeNum} (${res.gradeText})\n\nDein Deckblatt wurde ausgewertet. Du kannst nun durch die Aufgaben 1 bis 4 blättern, um die detaillierten Musterlösungen einzusehen und die Punkte im Korrekturrand anzupassen.`
        : `Die Prüfung wurde ausgewertet.\n\nGesamtergebnis: ${res.totalPoints} von 100 Punkten\nPrüfungsnote: Note ${res.gradeNum} (${res.gradeText})\n\nDu benötigst mindestens 50 Punkte zum Bestehen. Blättere durch die Aufgaben 1 bis 4, vergleiche deine Antworten mit den Musterlösungen und passe deine Punkte im Korrekturrand an.`;

    alert(msg);
}

// Exits exam mode
function exitExamMode() {
    if (confirm("Möchtest du den Prüfungsmodus wirklich beenden? Dein Fortschritt in diesem Durchgang geht dabei verloren.")) {
        clearInterval(examTimerInterval);
        examTimerInterval = null;
        showMainQuizMode();
    }
}

// Restores default mode views
function showMainQuizMode() {
    isExamActive = false;
    isSimulationMode = false;
    isExamPaused = false;
    clearInterval(examTimerInterval);
    examTimerInterval = null;

    const pauseBtn = document.getElementById("exam-pause-btn");
    if (pauseBtn) pauseBtn.style.display = "none";
    const pauseOverlay = document.getElementById("exam-pause-overlay");
    if (pauseOverlay) pauseOverlay.style.display = "none";

    document.body.classList.remove("exam-mode-active-body");
    document.body.classList.remove("exam-header-collapsed");
    document.querySelector(".container").classList.remove("exam-mode-active");
    document.querySelectorAll(".sidebar").forEach(s => s.style.display = "");
    document.querySelector(".quiz-area").style.display = "block";
    document.getElementById("exam-area").style.display = "none";
    const resArea = document.getElementById("exam-results-area");
    if (resArea) resArea.style.display = "none";

    // Reload normal quiz state
    if (typeof filterQuestions === "function" && typeof currentTheme !== "undefined") {
        filterQuestions(currentTheme);
    }
}


let wbCanvas = null;
let wbCtx = null;
let wbWrapper = null;
let wbCurrentTool = "pen";
let wbCurrentColor = "#1e293b";
let wbCurrentSize = 4;
let wbIsDrawing = false;
let wbStartX = 0;
let wbStartY = 0;
let wbHistory = [];
const WB_MAX_HISTORY = 25;
let wbSnapshot = null;

function initWhiteboard() {
    const modal = document.getElementById("whiteboard-modal");
    wbCanvas = document.getElementById("whiteboard-canvas");
    wbWrapper = document.getElementById("wb-canvas-wrapper");
    if (!modal || !wbCanvas || !wbWrapper) return;
    
    wbCtx = wbCanvas.getContext("2d", { willReadFrequently: true });

    // Open Whiteboard Buttons
    const openSidebarBtn = document.getElementById("open-whiteboard-sidebar-btn");
    const openQuizBtn = document.getElementById("quiz-whiteboard-btn");
    const openExamBtn = document.getElementById("exam-whiteboard-btn");
    const closeBtn = document.getElementById("close-whiteboard-btn");
    const backdrop = document.getElementById("whiteboard-backdrop");

    if (openSidebarBtn) openSidebarBtn.addEventListener("click", openWhiteboard);
    if (openQuizBtn) openQuizBtn.addEventListener("click", openWhiteboard);
    if (openExamBtn) openExamBtn.addEventListener("click", openWhiteboard);
    if (closeBtn) closeBtn.addEventListener("click", closeWhiteboard);
    if (backdrop) backdrop.addEventListener("click", closeWhiteboard);

    // Escape key to close & Ctrl+Z to undo
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.style.display !== "none") {
            closeWhiteboard();
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && modal.style.display !== "none") {
            e.preventDefault();
            wbUndo();
        }
    });

    // Tool selection
    const toolBtns = modal.querySelectorAll(".wb-tool-btn");
    toolBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            toolBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            wbCurrentTool = btn.getAttribute("data-tool");
        });
    });

    // Color selection
    const colorBtns = modal.querySelectorAll(".wb-color-btn");
    colorBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            colorBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            wbCurrentColor = btn.getAttribute("data-color");
        });
    });

    // Size selection
    const sizeBtns = modal.querySelectorAll(".wb-size-btn");
    sizeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            sizeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            wbCurrentSize = parseInt(btn.getAttribute("data-size"), 10) || 4;
        });
    });

    // Grid toggle
    const gridToggleBtn = document.getElementById("wb-grid-toggle");
    if (gridToggleBtn) {
        gridToggleBtn.addEventListener("click", () => {
            wbWrapper.classList.toggle("grid-active");
            gridToggleBtn.classList.toggle("active", wbWrapper.classList.contains("grid-active"));
        });
    }

    // Undo button
    const undoBtn = document.getElementById("wb-undo-btn");
    if (undoBtn) undoBtn.addEventListener("click", wbUndo);

    // Clear button
    const clearBtn = document.getElementById("wb-clear-btn");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            if (confirm("Möchtest du die gesamte Zeichnung wirklich löschen?")) {
                wbClearCanvas();
                wbSaveHistory();
            }
        });
    }

    // Download PNG button
    const downloadBtn = document.getElementById("wb-download-btn");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", wbExportPNG);
    }

    // Canvas Events (Mouse & Touch)
    wbCanvas.addEventListener("mousedown", wbStartDraw);
    window.addEventListener("mousemove", wbMoveDraw);
    window.addEventListener("mouseup", wbEndDraw);

    wbCanvas.addEventListener("touchstart", wbTouchStart, { passive: false });
    window.addEventListener("touchmove", wbTouchMove, { passive: false });
    window.addEventListener("touchend", wbTouchEnd, { passive: false });

    // Handle Window Resize
    window.addEventListener("resize", () => {
        if (modal.style.display !== "none") {
            resizeWhiteboardCanvas(true);
        }
    });
}

function openWhiteboard() {
    const modal = document.getElementById("whiteboard-modal");
    if (!modal) return;
    modal.style.display = "flex";
    setTimeout(() => {
        resizeWhiteboardCanvas(false);
    }, 60);
}

function closeWhiteboard() {
    const modal = document.getElementById("whiteboard-modal");
    if (!modal) return;
    modal.style.display = "none";
}

function resizeWhiteboardCanvas(preserveContent) {
    if (!wbCanvas || !wbWrapper || !wbCtx) return;
    const rect = wbWrapper.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    let tempCanvas = null;
    if (preserveContent && wbCanvas.width > 0 && wbCanvas.height > 0) {
        tempCanvas = document.createElement("canvas");
        tempCanvas.width = wbCanvas.width;
        tempCanvas.height = wbCanvas.height;
        const tempCtx = tempCanvas.getContext("2d");
        tempCtx.drawImage(wbCanvas, 0, 0);
    }

    const dpr = window.devicePixelRatio || 1;
    wbCanvas.width = rect.width * dpr;
    wbCanvas.height = rect.height * dpr;
    wbCtx.scale(dpr, dpr);

    if (tempCanvas) {
        wbCtx.save();
        wbCtx.setTransform(1, 0, 0, 1, 0, 0);
        wbCtx.drawImage(tempCanvas, 0, 0);
        wbCtx.restore();
    } else if (wbHistory.length === 0) {
        wbSaveHistory();
    }
}

function getCanvasCoords(e) {
    const rect = wbCanvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

function wbSaveHistory() {
    if (!wbCtx || !wbCanvas) return;
    try {
        const img = wbCtx.getImageData(0, 0, wbCanvas.width, wbCanvas.height);
        wbHistory.push(img);
        if (wbHistory.length > WB_MAX_HISTORY) {
            wbHistory.shift();
        }
    } catch (e) {}
}

function wbUndo() {
    if (wbHistory.length > 1) {
        wbHistory.pop(); // Remove current state
        const prev = wbHistory[wbHistory.length - 1];
        if (prev && wbCtx) {
            wbCtx.putImageData(prev, 0, 0);
        }
    } else if (wbHistory.length === 1) {
        wbClearCanvas();
    }
}

function wbClearCanvas() {
    if (!wbCtx || !wbCanvas) return;
    wbCtx.clearRect(0, 0, wbCanvas.width, wbCanvas.height);
}

function wbStartDraw(e) {
    const modal = document.getElementById("whiteboard-modal");
    if (!modal || modal.style.display === "none") return;
    if (e.target !== wbCanvas) return;

    const coords = getCanvasCoords(e);
    wbStartX = coords.x;
    wbStartY = coords.y;
    wbIsDrawing = true;

    if (wbCurrentTool === "text") {
        wbIsDrawing = false;
        const text = prompt("Gib den gewünschten Beschriftungstext ein:", "");
        if (text && text.trim()) {
            wbCtx.save();
            wbCtx.fillStyle = wbCurrentColor;
            wbCtx.font = `bold ${wbCurrentSize * 3 + 12}px sans-serif`;
            wbCtx.textBaseline = "top";
            wbCtx.fillText(text.trim(), wbStartX, wbStartY);
            wbCtx.restore();
            wbSaveHistory();
        }
        return;
    }

    try {
        wbSnapshot = wbCtx.getImageData(0, 0, wbCanvas.width, wbCanvas.height);
    } catch (err) {}

    if (wbCurrentTool === "pen" || wbCurrentTool === "eraser") {
        wbCtx.beginPath();
        wbCtx.moveTo(wbStartX, wbStartY);
    }
}

function wbMoveDraw(e) {
    if (!wbIsDrawing) return;
    const coords = getCanvasCoords(e);
    const currX = coords.x;
    const currY = coords.y;

    if (wbCurrentTool === "pen") {
        wbCtx.save();
        wbCtx.strokeStyle = wbCurrentColor;
        wbCtx.lineWidth = wbCurrentSize;
        wbCtx.lineCap = "round";
        wbCtx.lineJoin = "round";
        wbCtx.lineTo(currX, currY);
        wbCtx.stroke();
        wbCtx.restore();
    } else if (wbCurrentTool === "eraser") {
        wbCtx.save();
        wbCtx.globalCompositeOperation = "destination-out";
        wbCtx.lineWidth = wbCurrentSize * 4 + 10;
        wbCtx.lineCap = "round";
        wbCtx.lineJoin = "round";
        wbCtx.lineTo(currX, currY);
        wbCtx.stroke();
        wbCtx.restore();
    } else {
        // Shapes preview with snapshot restore
        if (wbSnapshot) {
            wbCtx.putImageData(wbSnapshot, 0, 0);
        }
        drawShape(wbStartX, wbStartY, currX, currY, wbCurrentTool, wbCurrentColor, wbCurrentSize);
    }
}

function wbEndDraw(e) {
    if (!wbIsDrawing) return;
    wbIsDrawing = false;
    wbSnapshot = null;
    wbSaveHistory();
}

function wbTouchStart(e) {
    if (e.touches.length === 1) {
        e.preventDefault();
        const touch = e.touches[0];
        wbStartDraw(touch);
    }
}

function wbTouchMove(e) {
    if (wbIsDrawing && e.touches.length === 1) {
        e.preventDefault();
        const touch = e.touches[0];
        wbMoveDraw(touch);
    }
}

function wbTouchEnd(e) {
    if (wbIsDrawing) {
        e.preventDefault();
        wbEndDraw(e);
    }
}

function drawShape(x0, y0, x1, y1, tool, color, size) {
    wbCtx.save();
    wbCtx.strokeStyle = color;
    wbCtx.fillStyle = color;
    wbCtx.lineWidth = size;
    wbCtx.lineCap = "round";
    wbCtx.lineJoin = "round";

    if (tool === "line") {
        wbCtx.beginPath();
        wbCtx.moveTo(x0, y0);
        wbCtx.lineTo(x1, y1);
        wbCtx.stroke();
    } else if (tool === "arrow" || tool === "dasharrow") {
        if (tool === "dasharrow") {
            wbCtx.setLineDash([6, 6]);
        }
        // Draw line
        wbCtx.beginPath();
        wbCtx.moveTo(x0, y0);
        wbCtx.lineTo(x1, y1);
        wbCtx.stroke();

        // Draw arrowhead
        wbCtx.setLineDash([]);
        const angle = Math.atan2(y1 - y0, x1 - x0);
        const headlen = Math.max(12, size * 3.5);
        wbCtx.beginPath();
        wbCtx.moveTo(x1, y1);
        wbCtx.lineTo(x1 - headlen * Math.cos(angle - Math.PI / 6), y1 - headlen * Math.sin(angle - Math.PI / 6));
        wbCtx.lineTo(x1 - headlen * Math.cos(angle + Math.PI / 6), y1 - headlen * Math.sin(angle + Math.PI / 6));
        wbCtx.closePath();
        wbCtx.fill();
    } else if (tool === "rect") {
        const w = x1 - x0;
        const h = y1 - y0;
        wbCtx.strokeRect(x0, y0, w, h);
    } else if (tool === "ellipse") {
        const rx = Math.abs(x1 - x0) / 2;
        const ry = Math.abs(y1 - y0) / 2;
        const cx = Math.min(x0, x1) + rx;
        const cy = Math.min(y0, y1) + ry;
        wbCtx.beginPath();
        wbCtx.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, 0, 2 * Math.PI);
        wbCtx.stroke();
    } else if (tool === "diamond") {
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;
        wbCtx.beginPath();
        wbCtx.moveTo(cx, y0);
        wbCtx.lineTo(x1, cy);
        wbCtx.lineTo(cx, y1);
        wbCtx.lineTo(x0, cy);
        wbCtx.closePath();
        wbCtx.stroke();
    } else if (tool === "actor") {
        // UML Use-Case Stickman Actor
        const w = x1 - x0;
        const h = y1 - y0;
        const topY = Math.min(y0, y1);
        const botY = Math.max(y0, y1);
        const totalH = Math.max(25, botY - topY);
        const midX = (x0 + x1) / 2;

        const headR = totalH * 0.15;
        const headCY = topY + headR;
        const neckY = headCY + headR;
        const waistY = neckY + totalH * 0.35;
        const armsY = neckY + totalH * 0.12;
        const armSpan = Math.max(totalH * 0.25, Math.abs(w) / 2);

        // Head
        wbCtx.beginPath();
        wbCtx.arc(midX, headCY, headR, 0, 2 * Math.PI);
        wbCtx.stroke();

        // Torso
        wbCtx.beginPath();
        wbCtx.moveTo(midX, neckY);
        wbCtx.lineTo(midX, waistY);

        // Arms
        wbCtx.moveTo(midX - armSpan, armsY);
        wbCtx.lineTo(midX + armSpan, armsY);

        // Left Leg
        wbCtx.moveTo(midX, waistY);
        wbCtx.lineTo(midX - armSpan * 0.8, botY);

        // Right Leg
        wbCtx.moveTo(midX, waistY);
        wbCtx.lineTo(midX + armSpan * 0.8, botY);

        wbCtx.stroke();
    }

    wbCtx.restore();
}

function wbExportPNG() {
    if (!wbCanvas) return;
    
    // Create temporary export canvas with white background
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = wbCanvas.width;
    exportCanvas.height = wbCanvas.height;
    const expCtx = exportCanvas.getContext("2d");

    // Fill with solid white background
    expCtx.fillStyle = "#ffffff";
    expCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    // If grid is active, draw grid on export
    if (wbWrapper && wbWrapper.classList.contains("grid-active")) {
        expCtx.strokeStyle = "#e2e8f0";
        expCtx.lineWidth = 1;
        const step = 24 * (window.devicePixelRatio || 1);
        for (let x = 0; x < exportCanvas.width; x += step) {
            expCtx.beginPath();
            expCtx.moveTo(x, 0);
            expCtx.lineTo(x, exportCanvas.height);
            expCtx.stroke();
        }
        for (let y = 0; y < exportCanvas.height; y += step) {
            expCtx.beginPath();
            expCtx.moveTo(0, y);
            expCtx.lineTo(exportCanvas.width, y);
            expCtx.stroke();
        }
    }

    // Draw drawings on top
    expCtx.drawImage(wbCanvas, 0, 0);

    const link = document.createElement("a");
    link.download = `AP1_Diagramm_Skizze_${new Date().toISOString().slice(0, 10)}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
}

// ==========================================================================
// Rechen- & Einheiten-Trainer Modal & Sidebar Quick-Tools
// ==========================================================================
function initRechentrainer() {
    const modal = document.getElementById("rechentrainer-modal");
    const openBtn = document.getElementById("open-rechentrainer-sidebar-btn");
    const closeBtn = document.getElementById("close-rechentrainer-btn");
    const backdrop = document.getElementById("rechentrainer-backdrop");

    function openModal() {
        if (modal) modal.style.display = "flex";
    }

    function closeModal() {
        if (modal) modal.style.display = "none";
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.style.display !== "none") {
            closeModal();
        }
    });

    // Quick Sidebar Calculator: Decimal Hours to Minutes
    const sideHourInput = document.getElementById("side-calc-dechours");
    const sideResult = document.getElementById("side-calc-timeresult");
    const sideDetail = document.getElementById("side-calc-timedetail");

    if (sideHourInput && sideResult) {
        function updateSideTime() {
            const val = parseFloat(sideHourInput.value);
            if (isNaN(val) || val < 0) {
                sideResult.innerText = "—";
                if (sideDetail) sideDetail.innerText = "Ungültige Eingabe";
                return;
            }
            const wholeH = Math.floor(val);
            const remH = val - wholeH;
            const min = Math.floor(remH * 60);
            sideResult.innerText = `${wholeH} Std ${min} Min`;
            if (sideDetail) {
                sideDetail.innerHTML = `Rechenweg: ${remH.toFixed(2).replace('.', ',')} × 60 = <strong>${min} Min</strong>`;
            }
        }
        sideHourInput.addEventListener("input", updateSideTime);
        updateSideTime();
    }
}

// ==========================================================================
// Prüfungsübersicht & Klausuren-Katalog Modal Logic
// ==========================================================================
function initExamOverview() {
    const modal = document.getElementById("exam-overview-modal");
    const openSidebarBtn = document.getElementById("open-exam-overview-sidebar-btn");
    const openBookletBtn = document.getElementById("booklet-overview-btn");
    const closeBtn = document.getElementById("close-exam-overview-btn");
    const backdrop = document.getElementById("exam-overview-backdrop");
    const searchInput = document.getElementById("exam-catalog-search-input");

    // Note: header-exam-overview-btn already uses onclick="handleHeaderExamButtonClick()" in index.html
    if (openSidebarBtn) openSidebarBtn.addEventListener("click", openExamOverviewModal);
    if (openBookletBtn) openBookletBtn.addEventListener("click", openExamOverviewModal);
    if (closeBtn) closeBtn.addEventListener("click", closeExamOverviewModal);
    if (backdrop) backdrop.addEventListener("click", closeExamOverviewModal);

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            renderExamCatalog(e.target.value);
        });
    }

    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.style.display !== "none") {
            closeExamOverviewModal();
        }
    });
}

function openExamOverviewModal() {
    const modal = document.getElementById("exam-overview-modal");
    if (!modal) return;
    modal.style.display = "flex";
    const searchInput = document.getElementById("exam-catalog-search-input");
    if (searchInput) searchInput.value = "";
    renderExamCatalog("");
}

function closeExamOverviewModal() {
    const modal = document.getElementById("exam-overview-modal");
    if (modal) modal.style.display = "none";
}

function renderExamCatalog(filterText = "") {
    const grid = document.getElementById("exam-catalog-grid");
    const counterBadge = document.getElementById("exam-catalog-counter-badge");
    if (!grid) return;

    if (typeof EXAM_SETS === "undefined" || !EXAM_SETS.length) {
        grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: #ef4444;">Keine Prüfungssätze geladen.</div>`;
        return;
    }

    const isAp2Mode = (typeof currentPortalMode !== "undefined" && currentPortalMode === "ap2");
    const filteredSets = isAp2Mode 
        ? EXAM_SETS.filter(e => e.examLevel === "ap2")
        : EXAM_SETS.filter(e => e.examLevel !== "ap2");

    if (counterBadge) {
        if (isAp2Mode) {
            counterBadge.textContent = `${filteredSets.length} AP2 FIAE Prüfungen verfügbar (je 100 Pkt • 90 Min)`;
        } else {
            counterBadge.textContent = `${filteredSets.length + 1} Prüfungen verfügbar (inkl. Hotel City Hof)`;
        }
    }

    const q = (filterText || "").toLowerCase().trim();
    let html = "";

    if (isAp2Mode) {
        // Featured Hero Card for AP2 FIAE
        if (!q || "ap2 fiae softwareprodukt algorithmen wiso ihk bawü abschlussprüfung 100 punkte".includes(q)) {
            html += `
                <div class="exam-catalog-card" style="border: 2px solid #7c3aed; background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); position: relative; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2); border-radius: 10px; padding: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                        <span style="background: #7c3aed; color: white; font-size: 0.72rem; font-weight: 800; padding: 0.2rem 0.55rem; border-radius: 4px; text-transform: uppercase;">
                            🎓 AP2 FIAE • VOLLWERTIGE 100-PKT ABSCHLUSSPRÜFUNGEN
                        </span>
                        <span style="background: #ffffff; color: #5b21b6; border: 1px solid #7c3aed; font-size: 0.75rem; font-weight: 800; padding: 0.15rem 0.45rem; border-radius: 4px;">
                            100 Pkt • 90 Min • FIAE
                        </span>
                    </div>
                    <h4 style="margin: 0 0 0.35rem 0; color: #4c1d95; font-size: 1.15rem; font-weight: 800;">
                        AP2 Fachinformatiker Anwendungsentwicklung (PB 2, PB 3 &amp; PB 4)
                    </h4>
                    <p style="font-size: 0.85rem; color: #5b21b6; line-height: 1.45; margin-bottom: 0.85rem;">
                        Vollständige Prüfungssimulationen nach bundesweitem IHK- und BaWü-Standard: Planen eines Softwareproduktes (PB 2), Entwicklung &amp; Umsetzung von Algorithmen (PB 3) sowie Wirtschafts- und Sozialkunde (PB 4).
                    </p>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        <button class="btn" onclick="selectExamFromOverview('exam_ap2_1', false)" style="background: linear-gradient(135deg, #7c3aed, #6d28d9); color: white; font-weight: 800; font-size: 0.88rem; padding: 0.45rem 0.85rem; border-radius: 6px; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.4rem; box-shadow: 0 2px 6px rgba(124, 58, 237, 0.25);">
                            <i class="fa-solid fa-play"></i> PB 2 Softwareprodukt (100 Pkt)
                        </button>
                        <button class="btn" onclick="selectExamFromOverview('exam_ap2_2', false)" style="background: linear-gradient(135deg, #0891b2, #0e7490); color: white; font-weight: 800; font-size: 0.88rem; padding: 0.45rem 0.85rem; border-radius: 6px; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.4rem; box-shadow: 0 2px 6px rgba(8, 145, 178, 0.25);">
                            <i class="fa-solid fa-code"></i> PB 3 Algorithmen (100 Pkt)
                        </button>
                        <button class="btn" onclick="selectExamFromOverview('exam_ap2_3', false)" style="background: linear-gradient(135deg, #db2777, #be185d); color: white; font-weight: 800; font-size: 0.88rem; padding: 0.45rem 0.85rem; border-radius: 6px; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.4rem; box-shadow: 0 2px 6px rgba(219, 39, 119, 0.25);">
                            <i class="fa-solid fa-scale-balanced"></i> PB 4 WiSo (100 Pkt)
                        </button>
                    </div>
                </div>
            `;
        }
    } else {
        // Featured Hero Card for Hotel City Hof Probeklausur Winter 2026/27 (AP1)
        if (!q || "hotel city hof probeklausur winter 2026/27 fa 230 tablets wlan preisliste python".includes(q)) {
            html += `
                <div class="exam-catalog-card" style="border: 2px solid #059669; background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); position: relative; box-shadow: 0 4px 12px rgba(5, 150, 105, 0.2); border-radius: 10px; padding: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                        <span style="background: #059669; color: white; font-size: 0.72rem; font-weight: 800; padding: 0.2rem 0.55rem; border-radius: 4px; text-transform: uppercase;">
                            🏨 NEU • PROBEKLAUSUR WINTER 2026/27 (FA 230)
                        </span>
                        <span style="background: #ffffff; color: #047857; border: 1px solid #059669; font-size: 0.75rem; font-weight: 800; padding: 0.15rem 0.45rem; border-radius: 4px;">
                            100 Pkt • 90 Min
                        </span>
                    </div>
                    <h4 style="margin: 0 0 0.35rem 0; color: #064e3b; font-size: 1.15rem; font-weight: 800;">
                        Hotel City Hof (Hospitality IT GmbH)
                    </h4>
                    <p style="font-size: 0.85rem; color: #047857; line-height: 1.45; margin-bottom: 0.85rem;">
                        Vollständige Prüfung nach IHK-Standard: IT 1 (140 Tablets Angebotsvergleich &amp; Skonto), IT 2 (WLAN-Ausleuchtung &amp; PoE-Switche), IT 3 (HTML-Preisliste, DHCP <code>subnets.txt</code> &amp; Python-Funktion).
                    </p>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        <a href="../probeklausur_hotel_city_hof/" target="_blank" class="btn" style="background: linear-gradient(135deg, #059669, #047857); color: white; font-weight: 800; font-size: 0.88rem; padding: 0.45rem 0.85rem; border-radius: 6px; text-decoration: none; display: flex; align-items: center; gap: 0.4rem; box-shadow: 0 2px 6px rgba(5, 150, 105, 0.25);">
                            <i class="fa-solid fa-play"></i> Klausur starten ↗
                        </a>
                        <a href="../probeklausur_hotel_city_hof/?tab=python_studio" target="_blank" class="btn" style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; font-weight: 800; font-size: 0.88rem; padding: 0.45rem 0.85rem; border-radius: 6px; text-decoration: none; display: flex; align-items: center; gap: 0.4rem; box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);">
                            <i class="fa-brands fa-python"></i> Python-Studio ↗
                        </a>
                    </div>
                </div>
            `;
        }
    }

    // Render cards for each exam set in filteredSets
    filteredSets.forEach((exam, index) => {
        const titleMatch = (exam.title || "").toLowerCase().includes(q);
        const scenarioMatch = (exam.ausgangssituation || "").toLowerCase().includes(q);
        const subtitleMatch = (exam.subtitle || "").toLowerCase().includes(q);
        const taskMatch = (exam.tasks || []).some(t => 
            (t.title || "").toLowerCase().includes(q) ||
            (t.subtasks || []).some(st => (st.text || "").toLowerCase().includes(q) || (st.stencil || "").toLowerCase().includes(q))
        );

        if (q && !titleMatch && !scenarioMatch && !subtitleMatch && !taskMatch) {
            return; // Filter out if no match
        }

        const isActive = activeExamSet && activeExamSet.id === exam.id && isExamActive;
        const examNum = index + 1;

        // Truncate scenario for preview
        const scenarioSnippet = exam.ausgangssituation 
            ? (exam.ausgangssituation.length > 130 ? exam.ausgangssituation.substring(0, 127) + "..." : exam.ausgangssituation)
            : "";

        // Extract company from subtitle
        const companyParts = (exam.subtitle || "").split("•");
        const companyName = companyParts.length > 2 ? companyParts[2].trim() : (exam.badge || "Modellunternehmen");

        const badgeClass = isAp2Mode ? "exam-badge-ap2" : "exam-badge-standard";
        const badgeLabel = isAp2Mode ? `AP2 FIAE • PRÜFUNG ${examNum}` : `PRÜFUNG ${examNum}`;
        const badgeStyle = isAp2Mode ? `style="background: #ede9fe; color: #6d28d9; border: 1px solid #ddd6fe;"` : ``;

        html += `
            <div class="exam-catalog-card ${isActive ? 'active' : ''}">
                <div class="exam-catalog-card-header">
                    <div style="display: flex; align-items: center; gap: 0.4rem;">
                        <span class="exam-catalog-badge ${badgeClass}" ${badgeStyle}>${badgeLabel}</span>
                        ${isActive ? '<span style="background: #10b981; color: white; padding: 2px 7px; border-radius: 4px; font-size: 0.72rem; font-weight: 700;"><i class="fa-solid fa-check"></i> Aktuell geladen</span>' : ''}
                    </div>
                    <span class="exam-badge-pts"><i class="fa-solid fa-stopwatch"></i> 100 P • 90 Min.</span>
                </div>

                <div class="exam-card-title">${escapeHtml(exam.title)}</div>
                <div class="exam-card-company"><i class="fa-solid fa-building"></i> ${escapeHtml(companyName)}</div>
                ${scenarioSnippet ? `<div class="exam-card-scenario">${escapeHtml(scenarioSnippet)}</div>` : ''}

                <div class="exam-catalog-tasks">
                    ${(exam.tasks || []).map(t => `
                        <div class="exam-catalog-task-item">
                            <span class="exam-task-num">${t.number}.</span>
                            <span class="exam-task-title">${escapeHtml(t.title)}</span>
                            <span class="exam-task-pts">${t.points || 25} P</span>
                        </div>
                    `).join('')}
                </div>

                <div class="exam-catalog-actions">
                    <button class="btn btn-primary" onclick="selectExamFromOverview('${exam.id}', false)">
                        <i class="fa-solid fa-book-open"></i> Prüfung öffnen
                    </button>
                    <button class="btn btn-secondary" onclick="selectExamFromOverview('${exam.id}', true)">
                        <i class="fa-solid fa-stopwatch"></i> 90-Min.-Simulation
                    </button>
                </div>
            </div>
        `;
    });

    // Special card: Dynamische Zufallsprüfung
    const randomMatches = !q || "dynamische zufallsprüfung random simulation 100 punkte mix".includes(q);
    if (randomMatches) {
        const isRandomActive = activeExamSet && activeExamSet.id.startsWith("exam_random") && isExamActive;
        const poolCount = filteredSets.length;
        html += `
            <div class="exam-catalog-card ${isRandomActive ? 'active' : ''}" style="border: 2px dashed #8b5cf6; background: linear-gradient(180deg, #faf5ff 0%, #ffffff 40%);">
                <div class="exam-catalog-card-header">
                    <div style="display: flex; align-items: center; gap: 0.4rem;">
                        <span class="exam-catalog-badge exam-badge-random">🎲 ZUFALLSPRÜFUNG</span>
                        ${isRandomActive ? '<span style="background: #8b5cf6; color: white; padding: 2px 7px; border-radius: 4px; font-size: 0.72rem; font-weight: 700;"><i class="fa-solid fa-check"></i> Aktuell geladen</span>' : ''}
                    </div>
                    <span class="exam-badge-pts" style="background: #f5f3ff; color: #6d28d9; border-color: #ddd6fe;"><i class="fa-solid fa-bolt"></i> 100 P • Unendlich</span>
                </div>

                <div class="exam-card-title" style="color: #6d28d9;">🎲 Dynamische 100-Punkte Zufalls-Vollprüfung (${isAp2Mode ? 'AP2 FIAE' : 'AP1'})</div>
                <div class="exam-card-company" style="color: #7c3aed;"><i class="fa-solid fa-shuffle"></i> Dynamischer Aufgabenpool (${poolCount} Prüfungssätze)</div>
                <div class="exam-card-scenario" style="border-left-color: #a855f7; background: #faf5ff;">
                    ${isAp2Mode 
                        ? 'Kombiniert bei jedem Start 4 vollwertige Aufgaben à 25 Punkte zufällig aus dem Aufgabenpool der AP2 FIAE Prüfungen (PB 2 Softwareprodukt, PB 3 Algorithmen & WiSo).' 
                        : `Kombiniert bei jedem Start 4 vollwertige Aufgaben à 25 Punkte zufällig aus dem Aufgabenpool aller ${poolCount} Prüfungssätze. Keine Prüfung gleicht der anderen!`}
                </div>

                <div class="exam-catalog-tasks">
                    <div class="exam-catalog-task-item">
                        <span class="exam-task-num" style="color: #7c3aed;">1.</span>
                        <span class="exam-task-title">${isAp2Mode ? 'PB 2: Software-Architektur, Design Patterns oder Lastenheft' : 'Zufällige 1. Aufgabe (z. B. Subnetting, PUE, BGB oder Netzplan)'}</span>
                        <span class="exam-task-pts">25 P</span>
                    </div>
                    <div class="exam-catalog-task-item">
                        <span class="exam-task-num" style="color: #7c3aed;">2.</span>
                        <span class="exam-task-title">${isAp2Mode ? 'PB 2: UML-Klassendiagramm, ERD oder Normalisierung 1-3. NF' : 'Zufällige 2. Aufgabe (z. B. RAID, Hypervisor, PoE oder MQTT)'}</span>
                        <span class="exam-task-pts">25 P</span>
                    </div>
                    <div class="exam-catalog-task-item">
                        <span class="exam-task-num" style="color: #7c3aed;">3.</span>
                        <span class="exam-task-title">${isAp2Mode ? 'PB 3: Algorithmen, Schreibtischtests & Trace-Tabellen' : 'Zufällige 3. Aufgabe (z. B. VPN, OWASP, ITIL, DSGVO oder TOMs)'}</span>
                        <span class="exam-task-pts">25 P</span>
                    </div>
                    <div class="exam-catalog-task-item">
                        <span class="exam-task-num" style="color: #7c3aed;">4.</span>
                        <span class="exam-task-title">${isAp2Mode ? 'PB 4: WiSo (Arbeitsrecht, BGB Sachmängelrechte oder Betriebsrat)' : 'Zufällige 4. Aufgabe (3NF-Datenbank, SQL & Programmier-Algorithmus)'}</span>
                        <span class="exam-task-pts">25 P</span>
                    </div>
                </div>

                <div class="exam-catalog-actions">
                    <button class="btn" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: white;" onclick="selectExamFromOverview('exam_random', false)">
                        <i class="fa-solid fa-dice"></i> Zufallsprüfung öffnen
                    </button>
                    <button class="btn" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white;" onclick="selectExamFromOverview('exam_random', true)">
                        <i class="fa-solid fa-stopwatch"></i> 90-Min.-Simulation
                    </button>
                </div>
            </div>
        `;
    }

    if (!html) {
        html = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: #64748b;">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 0.75rem; color: #cbd5e1;"></i>
                <div style="font-size: 1.1rem; font-weight: 700; color: #334155;">Keine Prüfung zum Suchbegriff "${escapeHtml(q)}" gefunden</div>
                <div style="font-size: 0.88rem; margin-top: 0.35rem;">Probiere es mit Begriffen wie <em>${isAp2Mode ? 'Software, Algorithmen, UML, Schreibtischtest, WiSo, Scrum' : 'Netzplan, Subnetting, Cloud, DSGVO, SQL, Kalkulation, RAID'}</em>.</div>
            </div>
        `;
    }

    grid.innerHTML = html;
}

function selectExamFromOverview(examId, isSimulation) {
    closeExamOverviewModal();
    if (isExamActive && !isExamSubmitted) {
        if (!confirm("Möchtest du zur gewählten Prüfung wechseln? Deine aktuellen Eingaben in der laufenden Prüfung werden zurückgesetzt.")) {
            return;
        }
        clearInterval(examTimerInterval);
    }

    startExamMode(isSimulation, examId);
}

// Global exposure for onclick handlers
window.openExamOverviewModal = openExamOverviewModal;
window.closeExamOverviewModal = closeExamOverviewModal;
window.selectExamFromOverview = selectExamFromOverview;
window.renderExamCatalog = renderExamCatalog;


window.toggleExamHeaderVisibility = function() {
    document.body.classList.toggle('exam-header-collapsed');
    const isCollapsed = document.body.classList.contains('exam-header-collapsed');
    const btn = document.getElementById('exam-toggle-header-btn');
    if (btn) {
        btn.style.borderColor = isCollapsed ? '#38bdf8' : '#475569';
        btn.style.color = isCollapsed ? '#38bdf8' : '#94a3b8';
    }
    const minBtn = document.getElementById('header-exam-minimize-btn');
    if (minBtn) {
        minBtn.innerHTML = isCollapsed ? '<i class="fa-solid fa-chevron-down"></i>' : '<i class="fa-solid fa-chevron-up"></i>';
        minBtn.title = isCollapsed ? 'Blauen Header wieder einblenden' : 'Blauen Header komplett einklappen';
    }
};


// ==========================================================================
// DUAL PORTAL MODE SWITCHER: AP1 (TEIL 1 • 20%) VS AP2 (FIAE ABSCHLUSS • 80%)
// ==========================================================================


function updateExamSelectorOptions() {
    const sidebarSelect = document.getElementById("sidebar-exam-set-select");
    const bookletSelect = document.getElementById("booklet-exam-select");
    const simTitle = document.getElementById("exam-simulator-title");
    const simDesc = document.getElementById("exam-simulator-desc");
    const simLabel = document.getElementById("sidebar-exam-set-label");
    const compareBtnText = document.getElementById("sidebar-compare-btn-text");
    const simCard = document.getElementById("sidebar-exam-card");
    const modalTitle = document.getElementById("exam-overview-modal-title");
    const modalSubtitle = document.getElementById("exam-overview-modal-subtitle");

    if (currentPortalMode === "ap2") {
        if (simTitle) simTitle.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> AP2 FIAE Prüfungssimulation`;
        if (simDesc) simDesc.textContent = "Trainiere 6 vollwertige 100-Punkte-Abschlussprüfungen Teil 2 (FIAE: PB 2, PB 3, PB 4, BW W22/23 & ganzheitlich).";
        if (simLabel) simLabel.textContent = "AP2 FIAE Prüfungssatz wählen (100 Pkt):";
        if (compareBtnText) compareBtnText.innerHTML = "📚 Alle 6 AP2 FIAE Prüfungen vergleichen &amp; wählen";
        if (simCard) {
            simCard.style.borderColor = "#7c3aed";
            simCard.style.boxShadow = "0 4px 12px rgba(124, 58, 237, 0.15)";
        }
        if (modalTitle) modalTitle.innerHTML = "AP2 FIAE Prüfungsübersicht &amp; Klausuren-Katalog (100 Pkt)";
        if (modalSubtitle) modalSubtitle.textContent = "Wähle eine vollwertige AP2 FIAE Prüfung (PB 2 Planen eines Softwareproduktes, PB 3 Algorithmen, PB 4 WiSo) zur Bearbeitung im Klausurbogen.";

        // Populate AP2 options
        const ap2Options = [
            { value: "exam_24", text: "🏛️ AP2-BW (W22/23): FA 234 – Planen eines Softwareproduktes (SolarTech, Anlagen 2–6)" },
            { value: "exam_ap2_1", text: "📋 AP2-1: PB 2 – Planen eines Softwareproduktes (100 Pkt)" },
            { value: "exam_ap2_2", text: "📋 AP2-2: PB 3 – Entwicklung und Umsetzung von Algorithmen (100 Pkt)" },
            { value: "exam_ap2_3", text: "📋 AP2-3: PB 4 – Wirtschafts- und Sozialkunde (100 Pkt)" },
            { value: "exam_ap2_4", text: "📋 AP2-4: Ganzheitlich FIAE – E-Commerce & Microservices (100 Pkt)" },
            { value: "exam_ap2_5", text: "📋 AP2-5: Ganzheitlich FIAE – IoT-Flottenmanagement & Cloud (100 Pkt)" },
            { value: "exam_random", text: "🎲 Dynamische 100-Punkte Zufallsprüfung" }
        ];

        const ap2BookletOptions = [
            { value: "exam_24", text: "AP2-BW (W22/23): SolarTech FA 234 (100 Pkt)" },
            { value: "exam_ap2_1", text: "AP2-1: PB 2 – Softwareprodukt (100 Pkt)" },
            { value: "exam_ap2_2", text: "AP2-2: PB 3 – Algorithmen (100 Pkt)" },
            { value: "exam_ap2_3", text: "AP2-3: PB 4 – WiSo (100 Pkt)" },
            { value: "exam_ap2_4", text: "AP2-4: Ganzheitlich I – E-Commerce (100 Pkt)" },
            { value: "exam_ap2_5", text: "AP2-5: Ganzheitlich II – IoT & Cloud (100 Pkt)" },
            { value: "exam_random", text: "Zufallsprüfung (100 Pkt)" }
        ];

        if (sidebarSelect) {
            const currentVal = sidebarSelect.value;
            sidebarSelect.innerHTML = ap2Options.map(o => `<option value="${o.value}">${o.text}</option>`).join("");
            sidebarSelect.value = (currentVal && (currentVal.startsWith("exam_ap2") || currentVal === "exam_24")) ? currentVal : "exam_ap2_1";
        }
        if (bookletSelect) {
            const currentVal = bookletSelect.value;
            bookletSelect.innerHTML = ap2BookletOptions.map(o => `<option value="${o.value}">${o.text}</option>`).join("");
            bookletSelect.value = (currentVal && (currentVal.startsWith("exam_ap2") || currentVal === "exam_24")) ? currentVal : "exam_ap2_1";
        }
    } else {
        if (simTitle) simTitle.innerHTML = `<i class="fa-solid fa-file-signature"></i> Prüfungssimulation (IHK-orientiert)`;
        if (simDesc) simDesc.textContent = "Trainiere 23 vollwertige 100-Punkte-Prüfungen nach bundesweitem Kammer-Standard (inkl. BaWü FA 230).";
        if (simLabel) simLabel.textContent = "Prüfungssatz wählen (100 Pkt):";
        if (compareBtnText) compareBtnText.innerHTML = "📚 Alle 23 Prüfungen vergleichen &amp; wählen";
        if (simCard) {
            simCard.style.borderColor = "#10b981";
            simCard.style.boxShadow = "0 4px 6px -1px rgba(16, 185, 129, 0.1)";
        }
        if (modalTitle) modalTitle.innerHTML = "Prüfungsübersicht &amp; Klausuren-Katalog (Kammer-Standard)";
        if (modalSubtitle) modalSubtitle.textContent = "Wähle eine Prüfung zur Bearbeitung im Klausurbogen nach IHK-Schema oder starte die 90-Minuten-Echtzeitsimulation.";

        // Populate AP1 options
        const ap1Options = [
            { value: "exam_22", text: "🏆 Prüfung 22: Original Baden-Württemberg Sommer 2026 (SoftTech Solutions GmbH – FA 230)" },
            { value: "exam_23", text: "🏛️ Prüfung 23: Original BaWü IBBW (DarSys GmbH – IT 1 bis IT 3)" },
            { value: "exam_1", text: "📋 Prüfung 1: Smart-Home & Web-Plattform" },
            { value: "exam_2", text: "📋 Prüfung 2: Logistikzentrum & 4K-Kameras" },
            { value: "exam_3", text: "📋 Prüfung 3: Apothekengruppe & Belege" },
            { value: "exam_4", text: "📋 Prüfung 4: Kanzlei & DIN 69900 Netzplan" },
            { value: "exam_5", text: "📋 Prüfung 5: E-Commerce & Cyber-Security" },
            { value: "exam_6", text: "📋 Prüfung 6: Cloud-Migration & RZ-Effizienz" },
            { value: "exam_7", text: "📋 Prüfung 7: Smart Factory & IoT-Sensorik" },
            { value: "exam_8", text: "📋 Prüfung 8: Medizintechnik & Telematik (TI)" },
            { value: "exam_9", text: "📋 Prüfung 9: FinTech-Banking & PSD2" },
            { value: "exam_10", text: "📋 Prüfung 10: Automotive Ethernet & Sensorik" },
            { value: "exam_11", text: "📋 Prüfung 11: E-Learning, Campus & WLAN" },
            { value: "exam_12", text: "📋 Prüfung 12: Smart Grid, LoRaWAN & Energie" },
            { value: "exam_13", text: "📋 Prüfung 13: Flugsicherung & Georedundanz" },
            { value: "exam_14", text: "📋 Prüfung 14: Hotelkette & Hospitality IoT" },
            { value: "exam_15", text: "📋 Prüfung 15: Entsorgung & Fuhrpark-Telematik" },
            { value: "exam_16", text: "📋 Prüfung 16: E-Government & BundID" },
            { value: "exam_17", text: "📋 Prüfung 17: Enterprise Campus & IPv6-Migration" },
            { value: "exam_18", text: "🎯 Prüfung 18: IT-Arbeitsplatz I – Steuerkanzlei (Dual-4K, TB4 & TCO)" },
            { value: "exam_19", text: "🎯 Prüfung 19: IT-Arbeitsplatz II – Kreativagentur (Desk-Sharing & Zero-Trust)" },
            { value: "exam_20", text: "🎯 Prüfung 20: IT-Arbeitsplatz III – CAD-Workstation (ECC, USV & GPO)" },
            { value: "exam_21", text: "🎯 Prüfung 21: IT-Arbeitsplatz IV – Klinikverbund (Rollout, PXE & SLA)" },
            { value: "exam_random", text: "🎲 Dynamische 100-Punkte Zufallsprüfung" }
        ];

        const ap1BookletOptions = [
            { value: "exam_22", text: "Prüfung 22: BaWü Sommer 2026 (SoftTech)" },
            { value: "exam_23", text: "Prüfung 23: BaWü IBBW (DarSys GmbH)" },
            { value: "exam_1", text: "Prüfung 1: Smart-Home & Web" },
            { value: "exam_2", text: "Prüfung 2: Logistik & 4K-Kameras" },
            { value: "exam_3", text: "Prüfung 3: Apotheke & Belege" },
            { value: "exam_4", text: "Prüfung 4: Kanzlei & Netzplan" },
            { value: "exam_5", text: "Prüfung 5: E-Commerce & Security" },
            { value: "exam_6", text: "Prüfung 6: Cloud & RZ-Effizienz" },
            { value: "exam_7", text: "Prüfung 7: Smart Factory & IoT" },
            { value: "exam_8", text: "Prüfung 8: Medizintechnik & TI" },
            { value: "exam_9", text: "Prüfung 9: FinTech & PSD2" },
            { value: "exam_10", text: "Prüfung 10: Automotive Ethernet" },
            { value: "exam_11", text: "Prüfung 11: Campus WLAN" },
            { value: "exam_12", text: "Prüfung 12: Smart Grid & LoRaWAN" },
            { value: "exam_13", text: "Prüfung 13: Flugsicherung" },
            { value: "exam_14", text: "Prüfung 14: Hotel & Hospitality" },
            { value: "exam_15", text: "Prüfung 15: Entsorgung & Telematik" },
            { value: "exam_16", text: "Prüfung 16: E-Government & BundID" },
            { value: "exam_17", text: "Prüfung 17: Enterprise IPv6" },
            { value: "exam_18", text: "Prüfung 18: Arbeitsplatz I (Kanzlei)" },
            { value: "exam_19", text: "Prüfung 19: Arbeitsplatz II (Agentur)" },
            { value: "exam_20", text: "Prüfung 20: Arbeitsplatz III (CAD)" },
            { value: "exam_21", text: "Prüfung 21: Arbeitsplatz IV (Klinik)" },
            { value: "exam_random", text: "Zufallsprüfung (100 Pkt)" }
        ];

        if (sidebarSelect) {
            const currentVal = sidebarSelect.value;
            sidebarSelect.innerHTML = ap1Options.map(o => `<option value="${o.value}">${o.text}</option>`).join("");
            sidebarSelect.value = (currentVal && !currentVal.startsWith("exam_ap2") && currentVal !== "exam_24") ? currentVal : "exam_22";
        }
        if (bookletSelect) {
            const currentVal = bookletSelect.value;
            bookletSelect.innerHTML = ap1BookletOptions.map(o => `<option value="${o.value}">${o.text}</option>`).join("");
            bookletSelect.value = (currentVal && !currentVal.startsWith("exam_ap2") && currentVal !== "exam_24") ? currentVal : "exam_22";
        }
    }
}
window.updateExamSelectorOptions = updateExamSelectorOptions;


function switchPortalMode(mode) {
    if (mode !== "ap1" && mode !== "ap2") mode = "ap1";
    currentPortalMode = mode;
    localStorage.setItem("portal_exam_mode", mode);
    updateExamSelectorOptions();
    
    if (mode === "ap2") {
        document.body.classList.add("portal-mode-ap2");
        document.body.classList.remove("portal-mode-ap1");
    } else {
        document.body.classList.add("portal-mode-ap1");
        document.body.classList.remove("portal-mode-ap2");
    }
    
    // Update Mode Buttons
    const btnAp1 = document.getElementById("mode-btn-ap1");
    const btnAp2 = document.getElementById("mode-btn-ap2");
    if (btnAp1 && btnAp2) {
        if (mode === "ap1") {
            btnAp1.classList.add("active");
            btnAp2.classList.remove("active");
        } else {
            btnAp2.classList.add("active");
            btnAp1.classList.remove("active");
        }
    }
    
    // Update Header Titles
    const headerTitle = document.getElementById("header-main-title");
    const headerSubtitle = document.getElementById("header-main-subtitle");
    const headerExamBtnText = document.getElementById("header-exam-btn-text");
    const headerExamBtn = document.getElementById("header-exam-overview-btn");
    
    if (mode === "ap1") {
        if (headerTitle) headerTitle.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> AP1 Prüfungstrainer`;
        if (headerSubtitle) headerSubtitle.textContent = `Vorbereitung auf die Abschlussprüfung Teil 1 (Fachinformatiker • nach IHK-Standard • 20 % Gewichtung)`;
        if (headerExamBtnText) headerExamBtnText.innerHTML = `📚 Alle 23 Prüfungen vergleichen &amp; auswählen (2.300 Pkt)`;
        if (headerExamBtn) headerExamBtn.title = "Katalog aller 23 AP1-Prüfungen anzeigen & auswählen";
    } else {
        if (headerTitle) headerTitle.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> AP2 Abschlussprüfungs-Portal (FIAE)`;
        if (headerSubtitle) headerSubtitle.textContent = `Fachinformatiker Anwendungsentwicklung • Abschlussprüfung Teil 2 (80 % Gesamtnote: PB 2 Planen eines Softwareproduktes 10%, PB 3 Entwicklung von Algorithmen 10%, PB 4 WiSo 10%, Projektarbeit 50%)`;
        if (headerExamBtnText) headerExamBtnText.innerHTML = `📁 BaWü Original-Abschlussprüfungen (AP2 FIAE) anzeigen`;
        if (headerExamBtn) headerExamBtn.title = "Katalog der BaWü AP2 FIAE Originalprüfungen öffnen";
    }
    
    // Toggle Filter Containers
    const ap1FiltersContainer = document.getElementById("ap1-filters-container");
    const ap2FiltersContainer = document.getElementById("ap2-filters-container");
    if (ap1FiltersContainer && ap2FiltersContainer) {
        if (mode === "ap1") {
            ap1FiltersContainer.style.display = "flex";
            ap2FiltersContainer.style.display = "none";
        } else {
            ap1FiltersContainer.style.display = "none";
            ap2FiltersContainer.style.display = "flex";
        }
    }
    
    // Toggle Sidebar Special Exercises
    const specialExercisesAp1 = document.getElementById("special-exercises-card");
    const specialExercisesAp2 = document.getElementById("special-exercises-ap2-card");
    const ap2PlanCard = document.getElementById("ap2-lernplan-sidebar-card");
    if (specialExercisesAp1) {
        specialExercisesAp1.style.display = (mode === "ap1") ? "block" : "none";
    }
    if (specialExercisesAp2) {
        specialExercisesAp2.style.display = (mode === "ap2") ? "block" : "none";
    }
    if (ap2PlanCard) {
        ap2PlanCard.style.display = (mode === "ap2") ? "block" : "none";
        if (mode === "ap2" && typeof updateAp2PlanSidebarCard === "function") {
            updateAp2PlanSidebarCard();
        }
    }
    
    // Re-initialize and load questions
    const typeMode = (typeSelect && typeSelect.value) ? typeSelect.value : (localStorage.getItem("ap1_type_mode") || "mix");
    initQuestions(typeMode);
    
    if (mode === "ap1") {
        if (ap1FiltersContainer) {
            const allBtn = ap1FiltersContainer.querySelector('[data-theme="all"]');
            if (allBtn) {
                ap1FiltersContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                allBtn.classList.add("active");
            }
        }
        filterQuestions("all");
    } else {
        if (ap2FiltersContainer) {
            const ap2AllBtn = ap2FiltersContainer.querySelector('[data-theme="ap2-all"]');
            if (ap2AllBtn) {
                ap2FiltersContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                ap2AllBtn.classList.add("active");
            }
        }
        filterQuestions("ap2-all");
    }
}
window.switchPortalMode = switchPortalMode;

function handleHeaderExamButtonClick() {
    if (currentPortalMode === "ap2") {
        if (typeof openAp2BridgeModal === "function") {
            openAp2BridgeModal('files');
        }
    } else {
        if (typeof openExamOverviewModal === "function") {
            openExamOverviewModal();
        }
    }
}
window.handleHeaderExamButtonClick = handleHeaderExamButtonClick;

// =====================================================================
// Augenschonender Hintergrund-Switcher (Dunkel / Mittel / Hell)
// =====================================================================
const BG_THEME_ORDER = ["dimmed", "slate", "light"];
const BG_THEME_LABELS = {
    dimmed: "🌙 Hintergrund: Dunkel",
    slate: "🌥️ Hintergrund: Mittel",
    light: "☀️ Hintergrund: Hell"
};

function applyBackgroundTheme(theme) {
    const validTheme = BG_THEME_ORDER.includes(theme) ? theme : "dimmed";
    if (document.body && document.body.classList) {
        BG_THEME_ORDER.forEach(t => document.body.classList.remove("theme-" + t));
        document.body.classList.add("theme-" + validTheme);
    }
    try {
        localStorage.setItem("portal_bg_theme", validTheme);
    } catch (e) {
        // Ignore storage errors
    }
    const labelEl = document.getElementById("bg-theme-label");
    if (labelEl) {
        labelEl.textContent = BG_THEME_LABELS[validTheme];
    }
}

function cycleBackgroundTheme() {
    let current = "dimmed";
    try {
        current = localStorage.getItem("portal_bg_theme") || "dimmed";
    } catch (e) {
        current = "dimmed";
    }
    const idx = BG_THEME_ORDER.indexOf(current);
    const next = BG_THEME_ORDER[(idx + 1) % BG_THEME_ORDER.length];
    applyBackgroundTheme(next);
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
        let savedTheme = "dimmed";
        try {
            savedTheme = localStorage.getItem("portal_bg_theme") || "dimmed";
        } catch (e) {
            savedTheme = "dimmed";
        }
        applyBackgroundTheme(savedTheme);
    });
}

window.applyBackgroundTheme = applyBackgroundTheme;
window.cycleBackgroundTheme = cycleBackgroundTheme;
