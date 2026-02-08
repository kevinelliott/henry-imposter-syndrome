// Evidence generators based on role patterns
const evidencePatterns = {
    developer: [
        "You still Google basic syntax. Every. Single. Day.",
        "Stack Overflow is basically your co-pilot at this point.",
        "You've copy-pasted code you don't fully understand and it worked.",
        "That 'Senior' in your title? You have no idea what qualifies you for it.",
        "You've nodded along in meetings pretending to understand architectural decisions.",
        "Your code works but you're not 100% sure why.",
        "You've spent hours on bugs that turned out to be typos.",
        "You've seen junior devs who seem way smarter than you."
    ],
    designer: [
        "You've moved pixels around for hours pretending it's 'refinement'.",
        "Half your designs started as something you saw on Dribbble.",
        "You still don't fully understand color theory—you just trust the eyedropper.",
        "That 'intuitive design sense'? It's really just copying good patterns.",
        "You've presented concepts you weren't sure about with full confidence.",
        "Most of your 'creative inspiration' comes from Pinterest scrolling.",
        "You've used 'user-centered design' to justify gut decisions.",
        "That award-winning project? The client's feedback shaped it more than you did."
    ],
    manager: [
        "You spend meetings asking questions to sound smart.",
        "Half your leadership is just scheduling other people's work.",
        "You've made decisions based on vibes and called it 'strategic thinking'.",
        "Your team probably functions fine when you're on vacation.",
        "That 'management style'? It's just being nice and hoping for the best.",
        "You've taken credit for your team's ideas in executive meetings.",
        "Your 1:1s are mostly therapy sessions with nodding.",
        "You've googled 'how to give feedback' before performance reviews."
    ],
    engineer: [
        "You've shipped code you hoped no one would ever need to read.",
        "That complex algorithm you implemented? Pulled straight from a Medium article.",
        "You still don't really understand how the internet works.",
        "Half your debugging strategy is adding console.log and praying.",
        "You've estimated tasks knowing full well you have no idea how long they'll take.",
        "Your 'expertise' is really just knowing which docs to search.",
        "You've confidently explained things you learned 10 minutes ago.",
        "Technical interviews terrify you even after years of experience."
    ],
    data: [
        "Most of your 'insights' are just filtering the data until it says what they wanted.",
        "You've put numbers in graphs to look impressive, not informative.",
        "That predictive model? You're not sure why it works, but it does.",
        "Half your SQL queries are stack overflow copy-pastes.",
        "You've said 'correlation doesn't equal causation' to dodge questions.",
        "That 'data-driven decision' was really just confirming someone's bias.",
        "You still google basic statistics formulas.",
        "Your dashboards look good but you're not sure anyone reads them."
    ],
    product: [
        "Your roadmap is educated guessing with extra steps.",
        "Half your 'user research' is cherry-picking feedback that supports your idea.",
        "You've prioritized features based on who yelled loudest.",
        "That 'product vision'? It changes every quarter based on trends.",
        "You've written PRDs for features you don't fully understand.",
        "Most of your decisions are 'what would [competitor] do?'",
        "You've said 'we need more data' to avoid making decisions.",
        "Your stakeholder management is mostly saying yes and hoping."
    ],
    writer: [
        "You stare at blank pages pretending to 'think' when you're actually stuck.",
        "Half your 'creative process' is just procrastination with coffee.",
        "You've published things you weren't proud of and hoped no one noticed.",
        "That 'unique voice'? You're not even sure what it sounds like.",
        "You've used fancy words to hide that you had nothing to say.",
        "Most of your best lines came from random 3am inspirations.",
        "You've felt like every other writer is more talented and authentic.",
        "Your drafts folder is a graveyard of abandoned ideas."
    ],
    student: [
        "You've aced tests by cramming things you forgot the next day.",
        "Half your 'learning' is memorizing without understanding.",
        "You've nodded in class having no idea what the professor just said.",
        "That good grade? Part luck, part knowing what the teacher wants.",
        "You've Wikipedia'd entire concepts 5 minutes before discussions.",
        "Everyone else seems to naturally 'get it' while you're struggling.",
        "You've felt like you fooled the admissions committee.",
        "Your study sessions are 80% distraction, 20% panic."
    ],
    generic: [
        "You've smiled and nodded in meetings you didn't understand.",
        "That promotion? You're still not sure you deserved it.",
        "You've confidently answered questions you weren't sure about.",
        "Half your competence is just googling things faster than others.",
        "You've taken credit for work that was mostly luck and timing.",
        "Everyone seems to know what they're doing except you.",
        "You've used jargon to sound smart when you weren't sure.",
        "You're terrified someone will ask you to explain what you actually do."
    ]
};

const loadingMessages = [
    "Checking your credentials...",
    "Cross-referencing with imposter database...",
    "Analyzing your LinkedIn buzzwords...",
    "Measuring confidence vs competence ratio...",
    "Scanning for fraudulent vibes...",
    "Consulting the syndrome oracle...",
    "Reviewing your Dunning-Kruger score...",
    "Calculating fake-it-till-you-make-it coefficient..."
];

const affirmations = [
    "You belong exactly where you are. The doubt is proof you care.",
    "Your achievements are real. Your skills are real. Your worth is real.",
    "The fact that you question yourself means you're not the actual frauds—they never do.",
    "You've earned every step of your journey. The doubts are lying to you.",
    "Being aware of what you don't know is the first sign of real expertise.",
    "You're not an imposter. You're a human doing human things imperfectly—like everyone else.",
    "The ones who seem confident? They're just better at hiding the same doubts.",
    "You deserve your seat at the table. Pull up a chair."
];

let currentRole = '';

function detectRoleCategory(role) {
    const lowerRole = role.toLowerCase();
    
    if (lowerRole.includes('develop') || lowerRole.includes('programm') || lowerRole.includes('coder') || lowerRole.includes('software')) {
        return 'developer';
    }
    if (lowerRole.includes('design') || lowerRole.includes('ux') || lowerRole.includes('ui') || lowerRole.includes('graphic') || lowerRole.includes('creative')) {
        return 'designer';
    }
    if (lowerRole.includes('manag') || lowerRole.includes('director') || lowerRole.includes('lead') || lowerRole.includes('head of') || lowerRole.includes('vp') || lowerRole.includes('chief')) {
        return 'manager';
    }
    if (lowerRole.includes('engineer') || lowerRole.includes('devops') || lowerRole.includes('sre') || lowerRole.includes('architect')) {
        return 'engineer';
    }
    if (lowerRole.includes('data') || lowerRole.includes('analyst') || lowerRole.includes('scientist') || lowerRole.includes('ml') || lowerRole.includes('ai')) {
        return 'data';
    }
    if (lowerRole.includes('product') || lowerRole.includes('pm') || lowerRole.includes('owner')) {
        return 'product';
    }
    if (lowerRole.includes('writ') || lowerRole.includes('content') || lowerRole.includes('copy') || lowerRole.includes('editor') || lowerRole.includes('author')) {
        return 'writer';
    }
    if (lowerRole.includes('student') || lowerRole.includes('intern') || lowerRole.includes('graduate') || lowerRole.includes('phd') || lowerRole.includes('undergrad')) {
        return 'student';
    }
    
    return 'generic';
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function showPhase(phaseId) {
    document.querySelectorAll('.phase').forEach(p => p.classList.remove('active'));
    document.getElementById(phaseId).classList.add('active');
}

function validateImposter() {
    const roleInput = document.getElementById('role');
    currentRole = roleInput.value.trim();
    
    if (!currentRole) {
        roleInput.style.borderColor = '#e94560';
        roleInput.placeholder = 'Please enter your role...';
        return;
    }
    
    showPhase('phase-loading');
    
    // Show random loading messages
    const loadingEl = document.getElementById('loading-message');
    let messageIndex = 0;
    const shuffledMessages = shuffleArray(loadingMessages);
    
    loadingEl.textContent = shuffledMessages[0];
    
    const messageInterval = setInterval(() => {
        messageIndex = (messageIndex + 1) % shuffledMessages.length;
        loadingEl.textContent = shuffledMessages[messageIndex];
    }, 800);
    
    // After loading, show evidence
    setTimeout(() => {
        clearInterval(messageInterval);
        showEvidence();
    }, 3500);
}

function showEvidence() {
    const category = detectRoleCategory(currentRole);
    const evidence = evidencePatterns[category];
    const selectedEvidence = shuffleArray(evidence).slice(0, 4);
    
    document.getElementById('role-display').textContent = currentRole;
    
    const evidenceList = document.getElementById('evidence-list');
    evidenceList.innerHTML = '';
    
    selectedEvidence.forEach(e => {
        const li = document.createElement('li');
        li.textContent = e;
        evidenceList.appendChild(li);
    });
    
    showPhase('phase-evidence');
}

function revealTruth() {
    const affirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    document.getElementById('affirmation-text').textContent = affirmation;
    showPhase('phase-truth');
}

function startOver() {
    document.getElementById('role').value = '';
    document.getElementById('role').style.borderColor = 'rgba(255, 255, 255, 0.1)';
    showPhase('phase-input');
}

function shareTwitter() {
    const text = encodeURIComponent("I just validated my imposter syndrome and discovered... everyone feels this way. 🎭\n\nCheck if you're an imposter too:");
    const url = encodeURIComponent("https://imposter.henry-the-great.com");
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
}

// Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('role').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validateImposter();
        }
    });
});
