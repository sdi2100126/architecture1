// Computer Architecture Study Guide - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

function initApp() {
    // Set up tab navigation
    setupTabNavigation();

    // Load progress from localStorage
    loadProgress();

    // Populate dashboard
    populateDashboard();

    // Load and populate all sections
    loadAllSections();

    // Set up practice problem interactions
    setupPracticeInteractions();

    // Update current year in footer if needed
    updateFooter();
}

function setupTabNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links and contents
            navLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Show corresponding tab content
            const targetId = this.getAttribute('href').substring(1);
            const targetTab = document.getElementById(targetId);
            if (targetTab) {
                targetTab.classList.add('active');
            }
        });
    });

    // Set first tab as active by default
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
        if (tabContents.length > 0) {
            tabContents[0].classList.add('active');
        }
    }
}

function loadProgress() {
    // Initialize progress tracking in localStorage if not present
    if (!localStorage.getItem('studyProgress')) {
        const initialProgress = {
            completedTopics: [],
            practiceResults: {},
            lastStudyDate: null,
            studyTime: 0
        };
        localStorage.setItem('studyProgress', JSON.stringify(initialProgress));
    }
}

function populateDashboard() {
    // Populate critical topics
    const criticalTopics = [
        'Υπολογισμοί Απόδοσης',
        'Αποκωδικοποίηση Μηχανικού Κώδικα',
        'Κίνδυνοι Βλοχκόπησης',
        'Υπολογισμοί CPI',
        'Ταχύ erwäh & Νόμος του Amdahl'
    ];

    const criticalContainer = document.getElementById('critical-topics');
    criticalContainer.innerHTML = '';
    criticalTopics.forEach(topic => {
        const badge = document.createElement('span');
        badge.className = 'topic-badge critical';
        badge.textContent = topic;
        criticalContainer.appendChild(badge);
    });

    // Populate high priority topics
    const highTopics = [
        'IEEE 754 Υπεροχовая Αριθμητική',
        'Υπολογισμοί δύναμης & ενέργειας',
        'Μονοκύκλιος vs Πολυκύκλιος',
        'Προγραμματισμός Assembly',
        'Σχεδίαση Διαδromoυ'
    ];

    const highContainer = document.getElementById('high-priority-topics');
    highContainer.innerHTML = '';
    highTopics.forEach(topic => {
        const badge = document.createElement('span');
        badge.className = 'topic-badge high';
        badge.textContent = topic;
        highContainer.appendChild(badge);
    });

    // Update overall progress
    updateOverallProgress();

    // Populate recently studied
    populateRecentlyStudied();
}

function updateOverallProgress() {
    const progressData = JSON.parse(localStorage.getItem('studyProgress') || '{}');
    const completedTopics = progressData.completedTopics || [];

    // Define all topics for progress calculation
    const allTopics = [
        'Εισαγωγή στη Μηχανική Υπολογιστών',
        'Ανάλυση Απόδοσης',
        'Κιγκ connaîtreulación ISA',
        'Προγραμματισμός Assembly',
        'Βλοχκόπωση',
        'Κίνδυνοι Βλοχκόπησης',
        'Μονοκύκλιος vs Πολυκύκλιος Διαδromoυ',
        'Ιεραρχία Μνήμης',
        'Σύ스템ες Εισόδου/Εξόδου',
        'Πολλαπλή Επεξεργασία',
        'Δύναμα και Ενέργεια',
        'Ανάλυση Κόστους',
        'IEEE 754 Υπεροχовая Αριθμητική',
        'SPEC Λογομετρίες',
        'Βεντ씀arking',
        'Αποκωδικοποίηση Μηχανικού Κώδικα',
        'Ανίχνευση Τιμής Καταχωρητή',
        'Μέθοδοι Επίλυσης Προβλημάτων',
        'Στρατηγική Εξέτασης'
    ];

    const progressPercent = (completedTopics.length / allTopics.length) * 100;
    const progressFill = document.getElementById('overall-progress');
    const progressText = document.getElementById('progress-text');

    if (progressFill && progressText) {
        progressFill.style.width = progressPercent + '%';
        progressText.textContent = Math.round(progressPercent) + '% Complete';
    }
}

function populateRecentlyStudied() {
    const progressData = JSON.parse(localStorage.getItem('studyProgress') || '{}');
    const completedTopics = progressData.completedTopics || [];
    const recentContainer = document.getElementById('recent-study-list');

    recentContainer.innerHTML = '';

    // Show last 5 completed topics
    const recentTopics = completedTopics.slice(-5).reverse();

    if (recentTopics.length === 0) {
        recentContainer.innerHTML = '<p>Καμία πρόσφατη δραστηριότητα</p>';
        return;
    }

    recentTopics.forEach(topic => {
        const item = document.createElement('div');
        item.className = 'recent-item';
        item.textContent = topic;
        recentContainer.appendChild(item);
    });
}

function markTopicAsCompleted(topicId) {
    const progressData = JSON.parse(localStorage.getItem('studyProgress') || '{}');
    const completedTopics = progressData.completedTopics || [];

    if (!completedTopics.includes(topicId)) {
        completedTopics.push(topicId);
        progressData.completedTopics = completedTopics;
        progressData.lastStudyDate = new Date().toISOString();
        localStorage.setItem('studyProgress', JSON.stringify(progressData));

        // Update dashboard
        populateDashboard();

        // Show completion notification
        showNotification(`Ολοκληρώθηκε: ${topicId}`);
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = '#27ae60';
    notification.style.color = 'white';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '5px';
    notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function loadAllSections() {
    // Load theory content
    loadTheoryContent();

    // Load problem-solving methods
    loadProblemSolvingMethods();

    // Load formula sheet
    loadFormulaSheet();

    // Load unit conversion
    loadUnitConversion();

    // Load common mistakes
    loadCommonMistakes();

    // Load exam patterns
    loadExamPatterns();

    // Load practice problems
    loadPracticeProblems();

    // Load exam strategy
    loadExamStrategy();

    // Load study plan
    loadStudyPlan();

    // Load roadmap
    loadRoadmap();
}

function loadRoadmap() {
    const roadmapContainer = document.querySelector('#roadmap .roadmap-timeline');
    if (!roadmapContainer) return;

    // Define course roadmap based on analysis
    const roadmapItems = [
        {
            title: 'Εισαγωγή στη Μηχανική Υπολογιστών',
            priority: 'MEDIUM',
            prerequisites: ['Κανένα'],
            difficulty: 'Εύκολο',
            keyConcepts: ['Αbrasί évident layers', 'Τεχνολογικές τάσεις', 'Μετρικές απόδοσης'],
            problemTypes: ['Ορισμοί', 'Νοησιακές ερωτήσεις']
        },
        {
            title: 'Ανάλυση Απόδοσης',
            priority: 'CRITICAL',
            prerequisites: ['Εισαγωγή'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Χρόνος εκτέλεσης', 'CPI', 'MIPS', 'Ταχύーユpth Sarm', 'Νόμος του Amdahl'],
            problemTypes: ['Υπολογισμός Χρόνου Εκτέλεσης', 'Μέσος CPI', 'MIPS/MFLOPS', 'Ταχύーユpth Sarm', 'Αντικαταστα-γή οδηγιών']
        },
        {
            title: 'Instruction Set Architecture (RISC-V)',
            priority: 'CRITICAL',
            prerequisites: ['Εισαγωγή'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Διατ assurριorientations οδηγιών', 'Καταχωρητές', 'OpCodes', 'Τρόποι διευθύνσεως'],
            problemTypes: ['Αποκωδικοποίηση Μηχανικού Κώδικα', 'Ανίχνευση Τιμής Καταχωρητή']
        },
        {
            title: 'Προγραμματισμός Assembly',
            priority: 'HIGH',
            prerequisites: ['ISA'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Βασικές οδηγίες', 'Έλεγχο ροής', 'Συστήματα εντολών', 'Πίνακες'],
            problemTypes: ['Ανίχνευση Τιμής Καταχωρητή', 'Αποκωδικοποίηση Μηχανικού Κώδικα']
        },
        {
            title: 'Βλοχκόπωση',
            priority: 'CRITICAL',
            prerequisites: ['ISA'],
            difficulty: 'Δύσκολο',
            keyConcepts: ['5-etάδιο βλοχκόπωση', 'Κίνδυνοι', 'Αντelőipsi/διελί 자가', 'Εισαγωγή παυσών'],
            problemTypes: ['Πρόβλημα Σταλοβλοχκόπησης', 'Πρόβλημα Χρόνου Βλοχκόπησης', 'Μονοκύκλιος vs Πολυκύκλιος']
        },
        {
            title: 'Ιεραρχία Μνήμης',
            priority: 'MEDIUM',
            prerequisites: ['Βλοχκόπωση'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Αποθήκη', 'AMAT', 'Αναμ/Ρυθμός χαώ', 'Πολυεπίπεδό αποθήκη'],
            problemTypes: ['Υπολογισμός AMAT', 'Σχεδίαση Αποθήκης']
        },
        {
            title: 'Σύステムες Εισόδου/Εξόδου',
            priority: 'LOW',
            prerequisites: ['Ιεραρχία Μνήμης'],
            difficulty: 'Εύκολο',
            keyConcepts: ['Προγραμματισμένος I/O', 'ΔιακοπHALytзова I/O', 'DMA', 'Σύστημα шин'],
            problemTypes: ['Απόδοση I/O']
        },
        {
            title: 'Πολλαπλή Επεξεργασία',
            priority: 'LOW',
            prerequisites: ['Σύ systèmes Εισόδου/Εξόδου'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Таксоноmня Flyntт', 'Coh別ор бε molecules', 'Синхронизаци'),
            problemTypes: ['Πρόβλημα CohсиElseentод', 'Еnalysis Ускорения']
        },
        {
            title: 'Δύναμο και Ενέργεια',
            priority: 'HIGH',
            prerequisites: ['Εισαγωγή'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Δυναμική δύναμη', 'Στατική δύναμη', 'Ενέργεια ανά εντολή'],
            problemTypes: ['Υπολογισμός δύναμης', 'Υπολογισμός ενέργειας', 'Σύγκριση δύναμης/ενέργειας']
        },
        {
            title: 'Ανάλυση Κόστους',
            priority: 'MEDIUM',
            prerequisites: ['Εισαγωγή'],
            difficulty: 'Εύκολο',
            keyConcepts: ['Dies per wafer', 'Απόδοση', 'Κόστος ανά die'],
            problemTypes: ['Υπολογισμός κόστους', 'Αnalysis κόστους-Fromδοσης']
        },
        {
            title: 'IEEE 754 Υπεροχώ Αριθμητική',
            priority: 'HIGH',
            prerequisites: ['Εισαγωγή'],
            difficulty: 'Μέτριο',
            keyConcepts: ['Μορφή', 'Κανονικοi/Ακανονικοι', 'Ειδικές τιμές', 'Διαστήματα'],
            problemTypes: ['Μετατροπή IEEE 754', 'Διάστημα IEEE 754']
        },
        {
            title: 'SPEC Λογομετρίες και Βεντ씀arking',
            priority: 'MEDIUM',
            prerequisites: ['Ανάλυση Απόδοσης'],
            difficulty: 'Εύκολο',
            keyConcepts: ['SPEC ratio', 'Υποποι máquina για σύγκριση', 'Σύγκριση απόδοσης'],
            problemTypes: ['Υπολογισμός SPEC ratio', 'Σύγκριση Συστημάτων']
        }
    ];

    roadmapContainer.innerHTML = '';

    roadmapItems.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'roadmap-item';
        timelineItem.innerHTML = `
            <div class="roadmap-item-content">
                <h3>${item.title}</h3>
                <div class="roadmap-meta">
                    <span class="priority-badge priority-${item.priority.toLowerCase()}">${item.priority}</span>
                    <span class="difficulty-badge">${item.difficulty}</span>
                </div>
                <div class="roadmap-details">
                    <p><strong>Προαπαιτούμενα:</strong> ${item.prerequisites.join(', ')}</p>
                    <p><strong>Κлючеvas notions:</strong> ${item.keyConcepts.join(', ')}</p>
                    <p><strong>Σχετικοί τύπους προβλημάτων:</strong> ${item.problemTypes.join(', ')}</p>
                </div>
            </div>
            <div class="roadmap-connector"></div>
        `;

        roadmapContainer.appendChild(timelineItem);
    });

    // Κατάργηση τελευταίου συνδέτη
    const connectors = roadmapContainer.querySelectorAll('.roadmap-connector');
    if (connectors.length > 0) {
        connectors[connectors.length - 1].remove();
    }
}

function loadTheoryContent() {
    const theoryContainer = document.querySelector('#theory .theory-contents');
    if (!theoryContainer) return;

    // Φόρτωση θεωρίας ιbноеુરás (στα ελληνικά)
    theoryContainer.innerHTML = `
        <div class="content-section">
            <h3>Εισαγωγή στην Μηχανική Υπολογιστών</h3>
            <p><strong>Αν τάξεις αφαίρεσης:</strong> Εφαρμογή, Αλγόριθμος, Γλώσσα Προγραμματισμού, OS/Εικείς Μηχανές, ISA, Μικροαρχιτεκτονική, Gates/RTL, Κυκλώματα, Συσκευές, Φυσική</p>
            <p><strong>Τεχνολογικές τάσεις:</strong> Νόμος του Moore, κλιμάκωση τεχνολογίας και η επίδρασή της στην απόδοση, δύναμη και κόστος</p>
            <p><strong>Μετρικές απόδοσης:</strong> Χρόνος εκτέλεσης, συχνότητα ρολογιού, CPI, MIPS, MFLOPS, Ταχύπωθηση</p>
            <p><strong>Δύναμο και Ενέργεια:</strong> Δυναμική δύναμη (P = αCV²f), στατική δύναμη, κατανάλωση ενέργειας</p>
            <p><strong>Ανάλυση κόστους:</strong> Dies per wafer, yield modeling, cost per die calculations</p>
        </div>

        <div class="content-section">
            <h3>Ανάλυση Απόδοσης</h3>
            <p><strong>Χρόνος εκτέλεσης CPU:</strong> T = IC × CPI / f</p>
            <p><strong>Υπολογισμός CPI:</strong> Βαρύ mesos CPI ανά τύπο εντολής</p>
            <p><strong>MIPS/MFLOPS:</strong> Εκατομμύριες οδηγίες/υπολογιστικές λειτουργίες ανά δευτερόλεπτο</p>
            <p><strong>Ταχύπωθηση:</strong> Αναλογία βελτίωσης απόδοσης (T_old/T_new)</p>
            <p><strong>Νόμος του Amdahl:</strong> Ταχύπωθηση = 1 / [(1-f) + f/k] για βελτιωμένη παράλληλη ενότητα</p>
            <p><strong>Ενέργεια ανά εντολή:</strong> Συνολική κατανάλωση ενέργειας διαιρείται με τον αριθμό των εντολών</p>
        </div>

        <div class="content-section">
            <h3>Οδηγоучения ISA (RISC-V)</h3>
            <p><strong>Τύποι οδηγιών:</strong> R-type, I-type, S-type, B-type, U-type, J-type με συγκεκριμένη διάταξη bit πεδίων</p>
            <p><strong>Καταχωρητές:</strong> x0-x31 (zero, ra, sp, gp, tp, t0-t6, s0-s11, a0-a7) με συγκεκριμένες συνυπηρεσίες χρήσης</p>
            <p><strong>Κατηγορίες οδηγιών:</strong> Αριθμητικές, λογικές, φόρτωμα/αποθήκευμα, κλάδώσεις, Jal/Jalr, σύστημα εντολές</p>
            <p><strong>Αμεσοδίες τιμές:</strong> Κανόνες sign extension για I-type, S-type, B-type, J-type οδηγίες</p>
            <p><strong>PC-relative διεύθυνση:</strong> Υπολογισμός στόχου κλάδωσης και salto βάσει PC+4 + offset</p>
        </div>

        <div class="content-section">
            <h3>Προγραμματισμός Assembly RISC-V</h3>
            <p><strong>Βασική δομή:</strong> ενότητες .text, .data, .globl _start, κλήσεις συστήμάτων μέσω ecall</p>
            <p><strong>Μεταφορά δεδομένων:</strong> Οδηγίες φόρτωμα/αποθήκευμα (lw, sw, lb, lbu, sb κ.λπ.) με τρόπους διευθύνσεων</p>
            <p><strong>Αριθμητικό/λογικό:</strong> add, sub, and, or, xor, μετατοπίσεις (sll, srl, sra)</p>
            <p><strong>Έλεγχος ροής:</strong> Οδηγίες κλάδωσης (beq, bne, blt, bge, bltu, bgeu) για βρόχους και συνθήκες</p>
            <p><strong>Κλήσεις συναρτήσεων:</strong> Διαχείριση zásobunas, conventions καταχωρητών (αποθήκευση ra και s-registers)</p>
            <p><strong>Πίνακες/Συρirles:</strong> Τεχνικές διαίρεσης, διαχείριση χαρακτήρων, μετατροπές ASCII</p>
        </div>

        <div class="content-section">
            <h3>Βλοχκόπωση</h3>
            <p><strong>Ενστάδια βλοχκόπησης:</strong> IF (Instruction Fetch), ID (Instruction Decode), EX (Execute), MEM (Memory Access), WB (Write Back)</p>
            <p><strong>Κίνδυνοι βλοχκόπησης:</strong> Δομédie (σύγκρουσεις πόρων), Δεδομένων (RAW εξαρτήσεις), Ελέγχου (αποφάσεις κλάδωσης)</p>
            <p><strong>Απώλεση κινδύνων:</strong> Πρόοδος/per capita για δεδομένους κινδύνους, εισαγωγή παύσης όταν η πρόοδος είναι αδύνατη</p>
            <p><strong>Κίνδυνος Load-Use:</strong> Απαιτεί 1 κύκλο φυλακής ακόμα και με πρόοδο από MEM σε EX στάδιο</p>
            <p><strong>Πρόβλεψη κλάδωσης:</strong> Τεχνικές για την ελαχιστοποίηση των ποινών κινδύνου κλάδωσης</p>
            <p><strong>Υπολογισμός απόδοσης βλοχκόπησης:</strong> CPI_pipeline = 1 + μέσος αριθμός stall ανά εντολή</p>
        </div>

        <div class="content-section">
            <h3>Δύναμο και Ενέργεια</h3>
            <p><strong>Δυναμική δύναμη:</strong> P = α × C × V² × f (αρίσι δραστηριետικό_faktor, καπαζ(i)τηrót, τετράγωνο τάσης, συχνότητα)</p>
            <p><strong>Στατική δύναμη:</strong> Ροή διαρροής (υπολεγρό ) εξαρτάται από τη θερμοκρασία, την τεχνολογία διεργασίας, τη τάsu</p>
            <p><strong>Ενέργεια:</strong> E = P × T (πολλαπλασιασμός δύναμης με χρονικό διάστημα)</p>
            <p><strong>Βελτιστοποίηση δύναμης:</strong> Κλιμάκωση τάσης/συχνότητας, clock gating, power gating τεχνικές</p>
            <p><strong>Ενέργεια ανά εντολή:</strong> Συνολική ενέργεια διαιρείται με τον αριθμό των εντολών</p>
        </div>

        <div class="content-section">
            <h3>Ανάλυση κόστους</h3>
            <p><strong>Dies Per Wafer:</strong> Υπολογισμός με τον εμβαδόν του wafer και του die (π × R² / A_die)</p>
            <p><strong>Yield:</strong> Ποσοστό οvoer λειτουργικών dies</p>
            <p><strong>Cost Per Die:</strong> Κόστος wafer διαιρεμένο με τον αριθμό των καλών dies</p>
            <p><strong>Cost-Performance Analysis:</strong> Αξιολόγηση των ανταλλαγών giữa κατασκευαστικού κόστους και απόδοσης</p>
        </div>

        <div class="content-section">
            <h3>IEEE 754 Υπεροχώ Αριθμητική</h3>
            <p><strong>Μορφή:</strong> 1-bit sign, 8-bit εκθέτης, 23-bit fraction (μονι εντιλλα颤ción)</p>
            <p><strong>Υπολογισμός τιμής:</strong> (-1)^s × (1 + fraction) × 2^(exponent-127) για κανονικούς αριθμούς</p>
            <p><strong>Ειδικές τιμές:</strong> Μηδέν (±0), Άπειρο (±∞), NaN (Not a Number)</p>
            <p><strong>Ακανονικοί αριθμοί:</strong> Έκθεση = 0, fraction ≠ 0, τιμή = (-1)^s × (0 + fraction) × 2^(-126)</p>
            <p><strong>Διαστήματα:</strong> Διαστήματα μεταξύ αναπα εφευρζόμενων αριθμών = 2^(exponent-23) για τιμή ≈ 2^exponent</p>
            <p><strong>Διαδικασίες μετατροπής:</strong> Hex ↔ Binary ↔ Decimal με σωστή χειρισμό normal/denormal/eidiko</p>
        </div>

        <div class="content-section">
            <h3>SPEC Ratios και Βασιμετρι</h3>
            <p><strong>SPEC Ratio:</strong> Χρόνος αναφοράς / Χρόνος εκτέλεσης (υψηλότερο = καλύτερη απόδοση)</p>
            <p><strong>Μηχανή αναφοράς:</strong> Τυποποιημένο σύστημα για δίκαιες συγκρίσεις μεταξύ διαφορετικών αρχιτεκτονικών</p>
            <p><strong>SPECint/SPECfp:</strong> Κριτήρια για ακέραιους vs κινητής υπολογιστική τεστ</p>
            <p><strong>Σύγκριση απόδοσης:</strong> Χρήση SPEC ratios για σύγκριση διαφορετικών συστημάτων/διαμορφώσεων</p>
            <p><strong>Συνδυασμός με τύπους:</strong> Χρήση SPEC ratios παράλληλα με υπολογισμούς χρόνου εκτέλεσης</p>
        </div>
    `;
}

// Νέα συνάρτηση για τα μεθοδοι επίλυσης προβλημάτων στα ελληνικά
function loadProblemSolvingMethods() {
    const problemContainer = document.querySelector('#problem-solving .problem-methods');
    if (!problemContainer) return;

    // Φόρτωση μέθοδων επίλυσης προβλημάτων (στα ελληνικά)
    problemContainer.innerHTML = `
        <div class="content-section">
            <h3>Επισκόπηση Μηθόδων Επίλυσης Προβλημάτων</h3>
            <p>Αυτή η ενότητα παρέχει βήμα-βήμα μεθοδολογίες για την επίλυση διαφορετικών τύπων εγγραφικών προβλημάτων που εμφανίζονται συχνά στις εξετάσεις του μαθήματος Μηχανικής Υπολογιστών.</p>
            <p><strong>Πώς να χρησιμοποιήσετε:</strong> Προσδιορίστε τον τύπο προβλήματος βάσει της περιγραφής της ερώτησης, και ومن تم اتبعйте την αντίστοιχη διαδικασία επίλυσης.</p>
        </div>

        <div class="problem-type">
            <h3>0. Ανίχνευση τιμής καταχωρητή / Αποκωδικοποίηση κώδικα μηχανής</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δίνεται르шеşст ستةث یک шест جورجгик еддин jedno инструкция kодирование в виде шестнадцатеричного или двоичного числа, необходимо определить соответствующую ассемблерную инструкцию, операцию или операнды. Обратная задача: дан ассемблерный код, сгенерировать машинный код.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• Διατ assurriorientations RISC-V instrucciones и juxtapові Layout битов πεδία<br>
                • Χάρτης опкодов для основних типов инструкций<br>
                • Значения funct3 и funct7 для конкретных операций<br>
                • Соглашения по нумерации регистров (x0-x31)<br>
                • Правила кодирования и знакового расширения непосредственных значений<br>
                • Порядок байтов Little-endian при исследовании памяти</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΑΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Εὰν χρειαστεί, μετατρέπειστε το δεκαεξαδικό σε δυαδικό</li>
                    <li>Εξαγάγετε τα bits opcode [6:0] (τα 7 λ ση bits από τη LSB)</li>
                    <li>Βάσει του opcode, καθορίστε τη μορφή οδηγίας (R, I, S, B, U, J)</li>
                    <li>Εξάγετε τα σχετικά πεδία σύμφωνα με τη μορφή:</li>
                </ol>
                <ul>
                    <li>R-type: [31:25] funct7, [24:20] rs2, [19:15] rs1, [14:12] funct3, [11:7] rd, [6:0] opcode</li>
                    <li>I-type: [31:20] imm, [19:15] rs2, [14:12] funct3, [11:7] rd, [6:0] opcode</li>
                    <li>S-type: [31:25] imm[11:5], [24:20] rs2, [19:15] rs1, [14:12] funct3, [11:7] imm[4:0], [6:0] opcode</li>
                    <li>B-type: [31] imm[12], [30:25] imm[10:5], [24:20] rs2, [19:15] rs1, [14:12] funct3, [11:7] imm[4:0], [6:0] opcode</li>
                    <li>U-type: [31:12] imm, [11:7] rd, [6:0] opcode</li>
                    <li>J-type: [31] imm[20], [30:21] imm[10:1], [20] imm[11], [19:12] imm[19:12], [11:7] rd, [6:0] opcode</li>
                </ul>
                <ol start="6">
                    <li>Εξαγάγετε τους αριθμούς καταχωρητών και τις τιμές άμεσης</li>
                    <li>Χρησιμοποιήστε το sign extension για τις άμεσες τιμές όπου απαιτείται (I, S, B, J τύποι)</li>
                    <li>Αнатьте opcode/funct3/funct7 για να καθορίσετε την ακριβή instruccion</li>
                    <li>Μορφοποιήστε την ως οδηγία assemblag с операндами</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>• Εξαγωγή και sign extension του άμεσου ανά τύπο<br>
                • Αριθμός καταχωρητή = δυαδικό πεδίο 5-bit</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• σύγχυση θέσεων bit πεδίων (ιδوابос S-type και B-type άμεσες τιμές)<br>
                • Λήθη sign extension για άμεσες τιμές ( λαμβÁно-positive великоinstead of negative ή αντίστροфа)<br>
                • σύγχυση τιμών funct3 και funct7 για παρoμοιоз operatioни<br>
                • Denial checking for valid register numbers (should be 0-31)<br>
                • σύγχυση Little-endian при чтении с дампа памяти<br>
                • Отсутствие комбінацій opcode/funct, які не відповідають дійсній інструкції</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>1. Πρόβλημα Υπολογισμού Χρόνου Εκτέλεσης CPU</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δίνεται instruction count (ή παράγραμменты για τον υπολογισμό του), CPI (ή παράγραμменты για τον υπολογισμό του), και συχνότητα ρολογιού, υπολογίστε το χρόνο εκτέλεσης ή λύστε για την μεταβλητή που λείπει.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>Χρόνος CPU = Instruction Count × CPI × Χρόνος Πериoduρο<br>
                Χρόνος ΠΕριODOΥ = 1 / Συχνότητα Ρолoγioυ<br>
                CPI = Βαρύ mesos CPI ανά τύπο εντολής<br>
                Ο Αριθμός Οδηγιών μπορεί να δοθεί άμεσα ή να υπολογιστεί από χαρακτηριστικά προγράμματος</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΑΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Αναγνωρίστε τι είναι δοσμένο και τι χρειάζεται να βρεθεί</li>
                    <li>Υπολογίστε τον Αριθμό Οδηγιών αν δεν είναι δοσμένος (μπορεί να παρεχθεί ή να προκύψει από βρόχ κ.λπ.)</li>
                    <li>Υπολογίστε τον CPI αν δεν είναι δοσμένος (Βαρύ mesos: CPI = Σ(CPI_i × Ποσοστό_i))</li>
                    <li>Υπολογίστε το Χρόνο ΠЕriODOΥ = 1 / Συχνότητα Ρолoγioυ</li>
                    <li>Εφαρμόστε τον τύπο: Χρόνος εκτέλεσης = IC × CPI × Τ</li>
                    <li>Αν χρειάζεται, λύστε για τη μεταβλητή που λείπει με αλγεβρική διαμόρφωση</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>Χ_έκτέλεσης = IC × CPI × T_ρολογιού<br>
                T_ρολογιού = 1 / f<br>
                CPI = Σ(CPI_type_i × Ποσοστό_i)<br>
                MIPS = IC / (T_έκτέλεσης × 10^6)</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• Λήθη μετατροπής GHz σε Hz (× 10^9)<br>
                • Χρήση συχνότητας αντί της περιόδου (αντιστροφή λή recuerda)<br>
                • Λανθασμένος υπολογισμός του βαρυμέσου CPI<br>
                • σύγχυση του instruction count vs. instruction percentages<br>
                • Μη έλεγχο αν η απάντηση είναι λογική (αρνητικός χρόνος, ανωμαλώς μεγάλα/μικρά στιγμιότυπα)</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>2. Πρόβλημα Υπολογισμού Μέσου CPI</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δόθειntä ποσοστό ανά τύπο εντολής και τιμές CPI για κάθε τύπο, υπολογισμός του συνολικού CPI. Μπορεί να παρουσιαστεί επίσης ως επίλυση για το άγνωστο CPI δεδομένου του συνολικού CPI και άλλων τιμών.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• Υπολογισμός βαρυμέσου μέσου<br>
                • Όροι οδηγιών: ακεραίων, κινητής υπολογιστικής, φορτώματος/αποθήκευσης, κλαδώσεων, κ.λπ.<br>
                • Τυπικές τιμές CPI για διαφορετικές κατηγορίες οδηγών σε διάφορες υλοποιήσεις</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΑΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Λίστε tous les types d'instructions avec leurs valeurs CPI et leurs pourcentage de fréquence</li>
                    <li>Convertissez les pourcentages en fractions (divisez par 100)</li>
                    <li>Multipliez chaque CPI par sa fraction</li>
                    <li>Суммируйте все произведения, чтобы получить общий CPI</li>
                    <li>Если вы решаете для неизвестного: переставьте уравнение и изолируйте неизвестный CPI</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>CPI_συνολικός = Σ(CPI_i × f_i) όπου f_i είναι το ποσόστό της εντολής i</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• Λήθη μετατροπής ποσοστών σε κλάσματα<br>
                • Χρήση ποσοστών trực apparentemente в расчете (результат в 100 раз больше)<br>
                • Пропущенная тип инструкции в сумме<br>
                • Арифметические ошибки в средневзвешенном вычислении<br>
                • Замешательство значения CPI с типом инструкции</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>3. Πρόβλημα Σταδοβλοχκόπησης</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δόθηκαν διάγραμμα βλοχκόπησης, ακολουθία εντολών, ή περιγραφή κινδύνου, υπολογίστε τον αριθμό των κύκλων stall ή τον resulting CPI.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• 5-etάδιο βλοχκόπωση: IF, ID, EX, MEM, WB<br>
                • Τύποι κινδύνων: δεδομένων (RAW), έλεγχο (κλάδωση), δομ Ereignis<br>
                • Μέχανισμοι πρόοδος/περימו</p>
                <p>• Εισαγωγή πα кількість for hazard resolution</p>
                <p>• Πρόβλεψη κλάδωσης και υπολογισμός ποινής</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΑΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Αναγνωρίστε την ακολουθία οδηγιών και τις εξαρτήσεις</li>
                    <li>Για κάθε οδηγία, καθορίστε αν εξαρτάται από προηγούμενα μη ολοκληρωμένες οδηγίες</li>
                    <li>Ελέγξτε αν η πρόοδος μπορεί να λύσει την εξάρτηση (διαδρομές EX→EX, EX→MEM, MEM→MEM)</li>
                    <li>Αν η πρόοδος δεν μπορεί να λύσει, εισαγάγετε παύσεις (β divisions) στη βλοχκόπωση</li>
                    <li>Για κινδύνους έλεγχου: καθορίστε αν η κλάδωση είναι πιάλη/μη πιάλή, προβλέψτε το αποτέλεσμα</li>
                    <li>Υπολογίστε το συνολικό αριθμό παύσεων και CPI = 1 + (συνολικές παύσεις / αριθμός οδηγιών)</li>
                    <li>Εναλλακτικά: ζωγραφίστε διάγραμμα χρόνου βλοχκόπησης και μετράστε τα άδεια slots</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>• Ιδανικός CPI = 1 (ιδι několik brown pipeline χωρίς παύσεις)</p>
                <p>• Πραγματικός CPI = 1 + (Μέσος αριθμός παύσεων ανά οδηγία)</p>
                <p>• Ταχύーユpth Sarm = Ιδεдéalный ир pipelined Время / Фактическое ир pipelined Время</p>
                <p>• Ποινή κλάδωσης = συνήθως 1-2 κύκli в зависимости от времени разрешения</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• Λήθη ότι η πρόoδος μπορεί να λύσει πολλούς κινδύνους δεδομένων<br>
                • Λανθασμένη ταυτοποίηση того, когда проход невозможен (например, опасность загрузки-использования требует задержки)<br>
                • Λανθασμένες тдоки в прогнозировании ветвления<br>
                • Не учитывая структурные опасности (конфликты ресурсов)<br>
                • Неправильный подсчет циклов задержки в диаграмме времени конвейера<br>
                • σύγχυση latency (время для одной инструкции) с пропускной способностью (инструкций за цикл)</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>4. Πρόβλημα Διαστημάτων IEEE 754</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δόθηκε αριθμός σε μορφή IEEE 754 ή ερώτημα για τις αναπα εφευρζόμενους αριθμούς γύρω από μια τιμή, υπολογίστε το διάστημα μεταξύ consecutive floating-point numbers (διαστήματος) σε μια determinada μέγεθος.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• IEEE 754 μονοπλά τιξ: 1-bit sign, 8-bit εκθέτης, 23-bit fraction<br>
                • Κανονικοί αριθμοί: τιμή = (-1)^s × (1 + f) × 2^(e-127) όπου f είναι το fraction<br>
                • Διαστήματα μεταξύ αριθμ εκθέτη ε: 2^(ε-127-23) = 2^(ε-150)<br>
                • Για αριθμούς στο διάστημα [2^ε, 2^(ε+1)), το διάστημα είναι σταθερό = 2^(ε-23)<br>
                • Ειδική διαχείριση για de αποτρυπαν νύmeros και τα όρια δυνάμεως δύο</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΑΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Καθορίστε τον εύρος εκθέτη του αριθμού</li>
                    <li>Για κανονικούς αριθμούς:διάστημα = 2^(εκθέτης - 127 - 23) = 2^( εκθέτης - 150)</li>
                    <li>Για αποτρυπαν numerώτα: διάστημα = 2^(-126 - 23) = 2^-149 (ελάχιστο θετικό αποτρυπαν αριθμό)</li>
                    <li>Στην ακριβή δύναμη του δύο, προσέξτε ποιό πλευρά του ορίου είστε</li>
                    <li>Μπορεί να χρειαστεί η μετατροπή μεταξύ δεκαδικού, δυαδικού και εξαδεκαδικού αντιπροσωπευτικού</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>• Για κανονικό αριθμό με εκθέτη E: διάστημα = 2^(E-150)<br>
                • όπου E = ο ριπilizind εκθέτης (μη τρώγ ωetz το πεδίο εκθέτη της προ Bias τι)<suffix>
                • Προσθετικός εκθέτης = E + 127<br>
                • Απο απόσταση από την τιμή 2^E = 2^(E-23)</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• σύγχυση του προčástiénτι exposantτι field με τον actual exposant<br>
                • Λήθη να αφαιρέσετε 127 από τον προ'exposition exposant για να πάρετε τον actual exposant<br>
                • Λανθασμένος υπολογισμός της colyüs των bit το fraction<br>
                • Denial αν προσ月下旬 leading 1 για normal numbers<br>
                • Αгре упущения de у и denormalari чисел и диапазона subnormaly<br>
                • Off-by-one ошибки на границах степеней двойки</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>5. Πρόβλημα Σύνταξης/Ενέργειας Συγκρίiting</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δόθηκαν capacitancia, τά�υση, συχνότητα, активный фактор για διάφορες συνιστώσες ή scenes, υπολογίστε τη καταναλώσή δύναμης ή ενέργειας ανά εργασία.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• Εξίσωση δυναμικής δυναμικής: P = α × C × V² × f<br>
                • Στατική δύναμη (συχνά παρεχόμενη ή υποθετική σταθερή στα προβλήματα)<br>
                • Ενέργεια = Δύναμος × Χρόνος<br>
                • Ίδη wanting να υπολογίσουμε την συνολική δύναμη από τις συνιστώσες<br>
                • Ἐνέργεια ανά εντολή ή ανά lokakuών ζήτησης ἀπαιτούσются zufolge</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΛΙΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Αναγνωρίστε всички συστατικά που καταναλώνουν δύναμη και τα παραμέτρους τους</li>
                    <li>Για κάθε συστατικό: P_dynamic = α × C × V² × f</li>
                    <li>Προσθέστε στατική δύναμη, αν είναι σημαντική: P_total = P_dynamic + P_static</li>
                    <li>Για σύνολο: άθροισμα τη δύναμη όλων των συστατικών</li>
                    <li>Γαι να βρείτε την ενέργεια: E = P_total × T</li>
                    <li>Για ενέργεια ανά εντολή: διαιρέστε την συνολική ενέργεια με τον αριθμό των εντολών</li>
                    <li>Αν χρειάζεται, λύστε για την χαμένη μεταβλητή δεδομένη περιορισμό δύναμης/ενέργειας</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>• P_dynamic = α × C × V² × f<br>
                • P_total = P_dynamic + P_static<br>
                • E = P × t<br>
                • Ενέργεια ανά εντολή = E / IC</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• Λήθη τετραγώνωσης της τάσης (όρος V²)<br>
                • Χρήση extreme vs. μέσης τιμές λάθος<br>
                • Μηambilimά faktor δραστηριότητας (α) - συχνά λιнонтжагено ή υποθέτεται 1<br>
                • Σφάλματα μετατροπής μονάδων (pF σε F, ns σε s κ.λπ.)<br>
                • σύγχυση υπολογισμών δύναμης και ενέργειας<br>
                • Αμεληten статinic силой, όταν вона значiтьна<br>
                • Анитехоорно распределение мощности между разными компонентами</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>6. Πρόβλημα Μονοκύκλιος vs Πολυκύκλιος Διαδromoυ</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δόθούνες οι καθυστερήσεις λειτουργικών μονάδων, συγκρίνετε τον χρόνο période, CPI, και χρόνο εκτέλεσης μεταξύ ενδοτελουшения και πολυτε מועлів υλοποιήσεων.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• Μονοκύκλιος: ένα κύκλο periodo ανά εντολή, μακρύς χρόνος periodo<br>
                • Πολυκύκλιος: πολλά κύκλια periodo ανά εντολή, μικρός χρόνος periodo<br>
                • Αntithέση ανάμεσα στον χρόνο periodo και CPI<br>
                • Γνώριση των τυπικών αριθμών цикλів для різних типів інструкцій у багатоцикловій реалізації</p>
            </div>
            <div class="problem-section">
                <h4>ΕξΑΚΡΙΒΗ ΔΙΑΔΙΚΛΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li><strong>Για μο노κύκλιο:</strong><br>
                    &nbsp;&nbsp;• Χρόνος ПеriODOΥ = max(задержка по всем возможным путям инструкций)<br>
                    &nbsp;&nbsp;• CPI = 1 για всіх інструкцій<br>
                    &nbsp;&nbsp;• Χρόνος = IC × T_периодо</li>
                    <li><strong>Для багатоциклового:</strong><br>
                    &nbsp;&nbsp;• Визначте час ПеriODOУ = max(затримка будь-якої окремої функціональної одиниці/етапу)<br>
                    &nbsp;&nbsp;• Присвойте кількість тактів типам інструкцій (наприклад, навантаження=5, зберігання=4, ALU=3, гілка=3)<br>
                    &nbsp;&nbsp;• Обчисліть загальний CPI = Σ(фракція_i × тактів_i)<br>
                    &nbsp;&nbsp;• Час = IC × CPI × T_периодо</li>
                    <li>Порівняйте часи виконання або пропускну здатність</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>• Μονοκύκλιος: T_pepolu = max(path_delays), CPI = 1<br>
                • Πολυκύκλιος: T_pepoul = max(unit_delays), CPI = Σ(фракція_i × тактів_i)<br>
                • Ταχύーユpσρμоltυltιυltιυ =Время_однотактового_Выполнения / Время_многтактового_Выполнения</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• Χρήştion лονhic count-ів для типів інструкцій у багатоцикловій моделі<br>
                • Λήθη ότι монокycлοwny CPI винаги дорівнює 1 (за определенностью)<br>
                • Λανθασμένος υπολογισμός του hurt.substr.path_delay για μονοκύκλιο<br>
                • Μη cálculo διαφορετικά compass-μικτές για σύγκριση<br>
                • Λήθη να συμπεριλάβετε τον αναγκαίο overdose στο υπολογισμό χρόνου period</p>
            </div>
        </div>

        <div class="problem-type">
            <h3>7. Πρόβλημα Ανάλυσης Κόστους</h3>
            <div class="problem-section">
                <h4>Πώς να αναγνωρίζετε</h4>
                <p>Δόθηκαν μέγεθος die, μέγεθος wafer, ποσοστό defeктов, απόδοση, υπολογίστε το κόστος ανά χिप ή παρόμοια οικονομική κατασκευα.</p>
            </div>
            <div class="problem-section">
                <h4>Απαιτούμενες Γνώσεις</h4>
                <p>• Βασική μοντελοποίηση απόδοσης (συνήθως απαιτηση ευ)+</p>
                <p>• Υπολόγισος dies per wafer (με βάση την επι zdobhon)</p>
                <p>• Ολο καλοί dies per wafer = Dies per wafer × Αποδοση<br>
                • Κόστος ανά die = Κόστος wafer / Ολο καλοί dies per wafer<br>
                • Μπορεί να περιGα δοκιμαστικές, συσκευασίες, και άλλα έξοδα</p>
            </div>
            <div class="problem-section">
                <h4>ΕΞΑΚΡΙΒΗ ΔΙΑΔΙΚΛΣΙΑ ΛΥΣΗΣ</h4>
                <ol>
                    <li>Υπολόγισε την επι derivatioν die (συχνά δίδεται ή μπορεί να προκύψει)</li>
                    <li>Υπολόγισε dies per wafer ≈ π × (ακτίνα wafer)^2 / επι derivatioν die</li>
                    <li>Εφ ficouте фильтр为了得到完美的芯片数量</li>
                    <li>Υπολόγισε κόστος ανά die = κόστος wafer / ολο καλοί dies per wafer</li>
                    <li>Προσθέστε έξοδα δοκιμής/συวมраκжоης αν απαιτούνται</li>
                    <li>Μπορεί να χρειαστεί να lambda : μεταβλητήθεί για ανω&μος μεταβλητή δεδομένα κόστους περιορισμό</li>
                </ol>
            </div>
            <div class="problem-section">
                <h4>Τύποι</h4>
                <p>• Dies per wafer ≈ (π × W^2) / A_die  (W = ακτίνα wafer, A_die = επι derivatioν die)<br>
                • Ολο καλοί dies = Dies per wafer × Αποδοση<br>
                • Κόστος ανά die = Κόστος wafer / Ολο καλοί dies<br>
                • Μπορεί να χρησιμοποιηTου βια más πολύπλοκα μοντέla απόδοσης: Αποδοση = 1 / (1 + (Defects per unit area × A_die)^n)</p>
            </div>
            <div class="problem-section">
                <h4>Τυπικοί Τράπους</h4>
                <p>• Χρήση διαμέτρου wafer αντί του ακτίνα στον υπολογισμό επι derivatoν.<br>
                • Λήτη του π στον υπολογισμό επι derivatoν.<br>
                • Λανθασμένη-ε解释 del rendimiento (usando 85 como 85 en lugar de 0,85)<br>
                • Não accounting para a borda do wafer no cálculo de dies por wafer<br>
                • Confusão entre taxa de defeitos e rendimento<br>
                • Modelos excessivamente complexos de rendimento quando o modelo linear simples é suficiente para as tareas</p>
            </div>
        </div>
    `;
}

function loadFormulaSheet() {
    const formulaContainer = document.querySelector('#formulas .formula-sheet');
    if (!formulaContainer) return;

    // Φόρτωση βασικών τύπων από FORMULAS.md
    formulaContainer.innerHTML = `
        <div class="content-section">
            <h3>Βασικοί Τύποι</h3>
            <div class="search-box">
                <input type="text" id="formula-search" placeholder="Αναζήτηση τύπων...">
            </div>
            <div id="formula-list">
                <!-- Τύποι θα φαθούν εδώ -->
                <div class="formula-box">
                    <h4>Χρόνος Εκτέλεσης CPU</h4>
                    <div class="formula">T = IC × CPI / f</div>
                    <div class="variables">
                        <div class="variable"><span class="variable-name">T:</span><span class="variable-def">Χρόνος εκτέλεσης CPU (oseconds)</span></div>
                        <div class="variable"><span class="variable-name">IC:</span><span class="variable-def">Αριθμός οδηγιών (αριθμός εντολών)</span></div>
                        <div class="variable"><span class="variable-name">CPI:</span><span class="variable-def">Κύκλοι ανά εντολή (μέσος)</span></div>
                        <div class="variable"><span class="variable-name">f:</span><span class="variable-def">Συχνότητα ρολογιού (Hz)</span></div>
                    </div>
                    <p><strong>Όταν να χρησιμοποιείται:</strong> Υπολογισμός χρόνου εκτέλεσης δεδομένου الخلطة εντολών και ταχύτητας ρολογιού</p>
                    <p><strong> Όχι όταν να χρησιμοποιείται:</strong> Όταν χρειάζεται να βρεις CPI ή συχνότητα άμεσα ( χρησιμοποίησε διαταραχ乎 varias)</p>
                    <p><strong>Παράδειγμα:</strong> Αν IC = 4×10⁹ οδηγίες, CPI = 2.5, f = 2×10⁹ Hz → T = (4×10⁹ × 2.5) / (2×10⁹) = 5 δευτερόλεπτα</p>
                </div>

                <div class="formula-box">
                    <h4>Υπολογισμός MIPS</h4>
                    <div class="formula">MIPS = f / (CPI × 10⁶)</div>
                    <div class="variables">
                        <div class="variable"><span class="variable-name">MIPS:</span><span class="variable-def">Εκατομμυріες Οδηγίες ανά δευτερόλεπτο</span></div>
                        <div class="variable"><span class="variable-name">f:</span><span class="variable-def">Συχνότητα ρολογιού (Hz)</span></div>
                        <div class="variable"><span class="variable-name">CPI:</span><span class="variable-def">Κύκλοι ανά εντολή</span></div>
                    </div>
                    <p><strong>Όταν να χρησιμοποιείται:</strong> Υπολογισμός απόδοσης επεξεργαστή</p>
                    <p><strong>Παράδειγμα:</strong> f = 3×10⁹ Hz, CPI = 1.5 → MIPS = (3×10⁹) / (1.5 × 10⁶) = 2000 MIPS</p>
                </div>

                <div class="formula-box">
                    <h4>Υπολογισμός Ταχύーユpth Sarm</h4>
                    <div class="formula">Ταχύーユpth Sarm = T_palai / T_andais</div>
                    <div class="variables">
                        <div class="variable"><span class="variable-name">Ταχύーユpth Sarm:</span><span class="variable-def">Λόγος βελτίωσης απόδοσης</span></div>
                        <div class="variable"><span class="variable-name">T_palai:</span><span class="variable-def">Αρχικός χρόνος εκτέλεσης</span></div>
                        <div class="variable"><span class="variable-name">T_andais:</span><span class="variable-def">Βελτιωμένος χρόνος εκτέλεσης</span></div>
                    </div>
                    <p><strong>Όταν να χρησιμοποιείται:</strong> Συγκριση απόδοσης před/пост βελτίωση</p>
                    <p><strong> Όχι όταν να χρησιμοποιείται:</strong> Όταν υπολογίζετε το Co théorème de l'amendela</p>
                    <p><strong>Παράδειγμα:</strong> T_palai = 10s, T_andais = 4s → Ταχύーユpth Sarm = 10/4 = 2.5x βελτίωση</p>
                </div>

                <div class="formula-box">
                    <h4>Νόμος του Amdahl</h4>
                    <div class="formula">Ταχύーユpth Sarm = 1 / [(1-f) + f/k]</div>
                    <div class="variables">
                        <div class="variable"><span class="variable-name">f:</span><span class="variable-def">Μέρος χρόνου εκτέλεσης που μπορεί να βελτιωθεί</span></div>
                        <div class="variable"><span class="variable-name">k:</span><span class="variable-def">Ταχύーユpth Sarm του βελτιωμένου μέρους</span></div>
                    </div>
                    <p><strong>Όταν να χρησιμοποιείται:</strong> Υπολογισμός θεωρητικού ταχύーユpth Sarm από παρελλαλη βελτιωση</p>
                    <p><strong>Παράδειγμα:</strong> f = 0.6 (60% παρελλωτοποιήσιμο), k = 4 (4x ταχύーユpth Sarm) → Ταχύーユpth Sarm = 1 / [(1-0.6) + 0.6/4] = 1 / [0.4 + 0.15] = 1.82x</p>
                </div>

                <div class="formula-box">
                    <h4>Καταναλώ daiteke Dynamic Power</h4>
                    <div class="formula">P = α × C × V² × f</div>
                    <div class="variables">
                        <div class="variable"><span class="variable-name">P:</span><span class="variable-def">Δυναμική δύναμη (Watt)</span></div>
                        <div class="variable"><span class="variable-name">α:</span><span class="variable-def">Фактор активности (0-1)</span></div>
                        <div class="variable"><span class="variable-name">C:</span><span class="variable-def">Обеспечивающая нагрузка (Фарад)</span></div>
                        <div class="variable"><span class="variable-name">V:</span><span class="variable-def">Напряжение питания (Вольт)</span></div>
                        <div class="variable"><span class="variable-name">f:</span><span class="variable-def">Частота тактового сигнала (Герц)</span></div>
                    </div>
                    <p><strong>Όταν να χρησιμοποιείται:</strong> Υπολογισμός καταναλώσης δύναмы ψηφιακών κυκλωμάτων</p>
                    <p><strong>Παράδειγμα:</strong> α = 0.2, C = 100×10⁻¹² F, V = 1.0 V, f = 2×10⁹ Hz → P = 0.2 × 100×10⁻¹² × 1.0² × 2×10⁹ = 0.04 W = 40 mW</p>
                </div>

                <div class="formula-box">
                    <h4>Μέσος Χρόνος Πρόσβασης στη Μνήμη (AMAT)</h4>
                    <div class="formula">AMAT = Χρόνος当たりт + Ποσοστό χαώ × Επιπρόσθετος χρόνος χαώ</div>
                    <div class="variables">
                        <div class="variable"><span class="variable-name">AMAT:</span><span class="variable-def">Μέσος χρόνος πρόσβασης στη μνήμη</span></div>
                        <div class="variable"><span class="variable-name">Χρόνος当たりт:</span><span class="variable-def">Χρόνος πρόσβασης στην cache σε περίπτωση fortunate</span></div>
                        <div class="variable"><span class="variable-name">Ποσοστό χαώ:</span><span class="variable-def">Ακνεşαşit тprotas, אשר<|reserved_token_163831|>协同编辑器</div>
                    </div>
                    <p><strong>Όταν να χρησιμοποιείται:</strong> Υπολογισμός του αποτελεσματικού χρόνος πρόσβασης στη μνήμη</p>
                    <p><strong>Παράδειγμα:</strong> Χρόνος当たりт = 1 ns, Ποσοστό χαώ = 0.05, Επιπρόσθετος χρόνος χαώ = 100 ns → AMAT = 1 + 0.05×100 = 1 + 5 = 6 ns</p>
                </div>
            </div>
        </div>
    `;

    // Προσθήκη λειτουργίας αναζήτησης
    const searchInput = document.getElementById('formula-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const formulaBoxes = document.querySelectorAll('.formula-box');

            formulaBoxes.forEach(box => {
                const title = box.querySelector('h4').textContent.toLowerCase();
                const formula = box.querySelector('.formula').textContent.toLowerCase();
                const variables = box.querySelector('.variables').textContent.toLowerCase();

                if (title.includes(searchTerm) || formula.includes(searchTerm) || variables.includes(searchTerm)) {
                    box.style.display = 'block';
                } else {
                    box.style.display = 'none';
                }
            });
        });
    }
}

function loadUnitConversion() {
    const conversionContainer = document.querySelector('#unit-conversion .unit-conversion-content');
    if (!conversionContainer) return;

    conversionContainer.innerHTML = `
        <div class="content-section">
            <h3>Φυλλάδιο Μετατροπής Μονάδων</h3>

            <div class="conversion-table">
                <thead>
                    <tr>
                        <th>Πρόθεμα</th>
                        <th>Σύμβολο</th>
                        <th>Παραγόντι</th>
                        <th>Παράδειγμα</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Tera</td>
                        <td>T</td>
                        <td>10¹²</td>
                        <td>1 THz = 10¹² Hz</td>
                    </tr>
                    <tr>
                        <td>Giga</td>
                        <td>G</td>
                        <td>10⁹</td>
                        <td>1 GHz = 10⁹ Hz</td>
                    </tr>
                    <tr>
                        <td>Mega</td>
                        <td>M</td>
                        <td>10⁶</td>
                        <td>1 MHz = 10⁶ Hz</td>
                    </tr>
                    <tr>
                        <td>kilo</td>
                        <td>k</th>
                        <td>10³</td>
                        <td>1 kHz = 10³ Hz</td>
                    </tr>
                    <tr>
                        <td></th>
                        <td>(βαστικό)</th>
                        <td>10⁰</td>
                        <td>1 Hz = 1 Hz</td>
                    </tr>
                    <tr>
                        <td>milli</td>
                        <td>m</td>
                        <td>10⁻³</td>
                        <td>1 ms = 10⁻³ s</td>
                    </tr>
                    <tr>
                        <td>micro</td>
                        <td>μ</td>
                        <td>10⁻⁶</td>
                        <td>1 μs = 10⁻⁶ s</td>
                    </tr>
                    <tr>
                        <td>nano</td>
                        <td>n</td>
                        <td>10⁻⁹</td>
                        <td>1 ns = 10⁻⁹ s</td>
                    </tr>
                    <tr>
                        <td>pico</td>
                        <td>p</td>
                        <td>10⁻¹²</td>
                        <td>1 ps = 10⁻¹² s</td>
                    </tr>
                </tbody>
            </table>

            <h4> Μετατροπές Συχνότητας ↔ Χρόνου</h4>
            <div class="visual-guide">
                <div class="conversion-block">
                    <h4>GHz σε Hz</h4>
                    <div class="conversion-value">× 10⁹</div>
                    <div class="conversion-unit">Hz</div>
                </div>
                <div class="conversion-block">
                    <h4>MHz σε Hz</h4>
                    <div class="conversion-value">× 10⁶</div