/* ==========================================================================
   PORTFOLIO WEBSITE ACTIONS & LAYOUT ENGINE
   ========================================================================== */

// Handle active states on Navigation link when scrolling
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSec = '';
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop;
    const sectionHeight = sec.clientHeight;
    if (pageYOffset >= (sectionTop - 120)) {
      currentSec = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === currentSec) {
      link.classList.add('active');
    }
  });
});

// Case Study Analysis Tabs Swapper
function switchAnalysisTab(tabName) {
  // Update Tab buttons active state
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('onclick').includes(tabName)) {
      btn.classList.add('active');
    }
  });

  // Update Panes active state
  const panes = document.querySelectorAll('.analysis-pane');
  panes.forEach(pane => {
    pane.classList.remove('active');
  });
  
  const activePane = document.getElementById(`pane-${tabName}`);
  if (activePane) {
    activePane.classList.add('active');
  }
}

// Screenshot Grid Lightbox View
function openScreenshotModal(imgSrc, title, description) {
  const modal = document.getElementById('screenshot-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  
  modalImg.src = imgSrc;
  modalTitle.textContent = title;
  modalDesc.textContent = description;
  
  modal.classList.add('active');
}

function closeScreenshotModal() {
  const modal = document.getElementById('screenshot-modal');
  modal.classList.remove('active');
}

// Feedback form handling
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('user-name').value;
  alert(`Thank you, ${name}! Your feedback has been simulated successfully. We appreciate your input!`);
  e.target.reset();
}


/* ==========================================================================
   LIVE KIDS LEARNING APP SIMULATOR CODE
   ========================================================================== */

// App Global State
let appState = {
  coins: 120,
  stars: 0,
  soundEffects: true,
  voicePitch: 1.0,
  voiceRate: 0.9,
  currentScreen: 'home', // home, learn, games, parents, settings
  
  // Flashcard states
  selectedCategory: 'alphabet', // alphabet, numbers, colors, animals, shapes, fruits
  currentAlphabetIdx: 0,
  currentNumberIdx: 0,
  currentColorIdx: 0,
  
  // Quiz states
  quizQuestionIdx: 0,
  quizStarsEarned: 0,
  quizCoinsEarned: 0,
  quizIsFinished: false,
  
  // Parents dashboard pin validation state
  parentsLocked: true,
  parentsPinInput: '',
  correctPin: '1234'
};

// Mock Databases for Flashcards
const alphabetDb = [
  { letter: 'A', word: 'Apple', emoji: '🍎' },
  { letter: 'B', word: 'Banana', emoji: '🍌' },
  { letter: 'C', word: 'Cat', emoji: '🐱' },
  { letter: 'D', word: 'Dog', emoji: '🐶' },
  { letter: 'E', word: 'Elephant', emoji: '🐘' },
  { letter: 'F', word: 'Frog', emoji: '🐸' }
];

const numbersDb = [
  { label: '1', word: 'One Balloon', emoji: '🎈' },
  { label: '2', word: 'Two Stars', emoji: '⭐⭐' },
  { label: '3', word: 'Three Hearts', emoji: '💖💖💖' },
  { label: '4', word: 'Four Apples', emoji: '🍎🍎🍎🍎' },
  { label: '5', word: 'Five Pandas', emoji: '🐼🐼🐼🐼🐼' }
];

const colorsDb = [
  { label: 'Red', hex: '#E91E63', emoji: '🍓' },
  { label: 'Blue', hex: '#1396F3', emoji: '🦋' },
  { label: 'Green', hex: '#4CAF50', emoji: '🐢' },
  { label: 'Yellow', hex: '#FFC107', emoji: '☀️' },
  { label: 'Orange', hex: '#FD8D03', emoji: '🍊' }
];

// Quiz Database
const quizDb = [
  {
    question: "What comes after A?",
    options: ["C", "B", "D"],
    answer: "B",
    speech: "What comes after A?"
  },
  {
    question: "Which animal goes 'Woof'?",
    options: ["Dog 🐶", "Cat 🐱", "Cow 🐮"],
    answer: "Dog 🐶",
    speech: "Which animal goes woof?"
  },
  {
    question: "Which color is a strawberry?",
    options: ["Blue 💙", "Green 💚", "Red ❤️"],
    answer: "Red ❤️",
    speech: "Which color is a strawberry?"
  },
  {
    question: "How many stars are here? ⭐⭐",
    options: ["3", "2", "4"],
    answer: "2",
    speech: "How many stars are here?"
  },
  {
    question: "What fruit is yellow and long?",
    options: ["Banana 🍌", "Apple 🍎", "Orange 🍊"],
    answer: "Banana 🍌",
    speech: "What fruit is yellow and long?"
  }
];

// Web Audio API Synthesizer Sound Generator
let audioCtx = null;
function playSynthesizerTone(freq, duration, type = 'sine') {
  if (!appState.soundEffects) return;
  
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    // Resume audio context if suspended (browser security rules)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (err) {
    console.warn("Audio Context sound blocked or not supported:", err);
  }
}

function playSuccessSound() {
  playSynthesizerTone(523.25, 0.1, 'sine'); // C5
  setTimeout(() => {
    playSynthesizerTone(659.25, 0.25, 'sine'); // E5
  }, 100);
}

function playFailureSound() {
  playSynthesizerTone(150, 0.4, 'sawtooth'); // Low buzz
}

function playKeyTapSound() {
  playSynthesizerTone(800, 0.05, 'sine'); // Soft click
}

// Text-to-Speech Voice Engine (Web Speech API)
function speakWord(text) {
  if ('speechSynthesis' in window) {
    // Cancel currently speaking lines
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = appState.voicePitch;
    utterance.rate = appState.voiceRate;
    
    // Choose voice depending on options
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      // Find a pleasant English voice
      const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google'));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
    }
    window.speechSynthesis.speak(utterance);
  }
}

// Load balance statistics from local storage if existing
function initLocalStorage() {
  if (localStorage.getItem('kidzy_coins')) {
    appState.coins = parseInt(localStorage.getItem('kidzy_coins'));
  }
  if (localStorage.getItem('kidzy_stars')) {
    appState.stars = parseInt(localStorage.getItem('kidzy_stars'));
  }
}

function saveAppState() {
  localStorage.setItem('kidzy_coins', appState.coins);
  localStorage.setItem('kidzy_stars', appState.stars);
}

// Core Navigation Controller
function switchSimScreen(screenName) {
  appState.currentScreen = screenName;
  
  // Highlight navigation bar buttons
  const navBtns = document.querySelectorAll('.phone-nav-btn');
  navBtns.forEach(btn => {
    btn.classList.remove('active');
  });
  
  const activeBtn = document.getElementById(`btn-nav-${screenName}`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }

  // Update Case Study sidebar info cards
  const infoCards = document.querySelectorAll('.info-card');
  infoCards.forEach(card => card.classList.remove('active'));
  
  // Select matching info card
  let infoCardId = `info-${screenName}`;
  if (screenName === 'learn' && appState.selectedCategory) {
    infoCardId = 'info-flashcard'; // If inside flashcards show card details
  }
  const matchingInfo = document.getElementById(infoCardId);
  if (matchingInfo) {
    matchingInfo.classList.add('active');
  }

  // Draw Screen Content
  renderSimScreen();
}

// Sub-Navigation router (for flashcards/quiz clicks)
function routeSimSubScreen(categoryName) {
  appState.selectedCategory = categoryName;
  
  // Change sidebar information card dynamically
  const infoCards = document.querySelectorAll('.info-card');
  infoCards.forEach(card => card.classList.remove('active'));
  
  if (categoryName === 'quiz') {
    appState.quizQuestionIdx = 0;
    appState.quizStarsEarned = 0;
    appState.quizCoinsEarned = 0;
    appState.quizIsFinished = false;
    
    const matchingInfo = document.getElementById('info-quiz');
    if (matchingInfo) matchingInfo.classList.add('active');
    
    renderQuizScreen();
  } else {
    // Reset category index
    if (categoryName === 'alphabet') appState.currentAlphabetIdx = 0;
    if (categoryName === 'numbers') appState.currentNumberIdx = 0;
    if (categoryName === 'colors') appState.currentColorIdx = 0;
    
    const matchingInfo = document.getElementById('info-flashcard');
    if (matchingInfo) matchingInfo.classList.add('active');
    
    renderFlashcardScreen();
  }
}

// Global drawing machine for screens
function renderSimScreen() {
  const container = document.getElementById('sim-content');
  container.innerHTML = ''; // Clear canvas
  
  switch(appState.currentScreen) {
    case 'home':
      renderHomeScreen(container);
      break;
    case 'learn':
      renderLearnScreen(container);
      break;
    case 'games':
      renderGamesScreen(container);
      break;
    case 'parents':
      renderParentsScreen(container);
      break;
    case 'settings':
      renderSettingsScreen(container);
      break;
  }
}

/* --- Drawing Helpers --- */

function renderHomeScreen(parent) {
  parent.innerHTML = `
    <div class="sim-home-greeting">
      <span>👋 Hello Kid!</span>
      <h3>Let's Learn & Play!</h3>
    </div>
    
    <div class="sim-coins-banner">
      <div class="sim-coins-left">
        <i class="fa-solid fa-circle-dollar-to-slot"></i>
        <span>Coins</span>
      </div>
      <div class="sim-coins-val">
        <span id="home-coins">${appState.coins}</span>
        <i class="fa-solid fa-coins text-gold"></i>
      </div>
    </div>

    <div class="sim-section-title">
      <span>📚 Continue Learning</span>
    </div>

    <div class="sim-grid-2x2">
      <div class="sim-learn-card card-abc" onclick="switchSimScreen('learn'); routeSimSubScreen('alphabet');">
        <span class="sim-card-icon">ABC</span>
        <span class="sim-card-title">Alphabet</span>
        <span class="sim-card-sub">Learn A-Z</span>
      </div>
      <div class="sim-learn-card card-num" onclick="switchSimScreen('learn'); routeSimSubScreen('numbers');">
        <span class="sim-card-icon">#</span>
        <span class="sim-card-title">Numbers</span>
        <span class="sim-card-sub">Count 1-100</span>
      </div>
      <div class="sim-learn-card card-col" onclick="switchSimScreen('learn'); routeSimSubScreen('colors');">
        <span class="sim-card-icon">🎨</span>
        <span class="sim-card-title">Colors</span>
        <span class="sim-card-sub">Color Fun</span>
      </div>
      <div class="sim-learn-card card-ani" onclick="switchSimScreen('learn'); routeSimSubScreen('animals');">
        <span class="sim-card-icon">🐾</span>
        <span class="sim-card-title">Animals</span>
        <span class="sim-card-sub">Animal World</span>
      </div>
    </div>
    
    <div class="sim-section-title" style="margin-top: 10px;">
      <span>🔥 Popular Activities</span>
    </div>
    <div class="sim-game-row" style="margin-bottom: 20px;" onclick="switchSimScreen('games'); routeSimSubScreen('quiz');">
      <div class="sim-game-left">
        <div class="sim-game-icon-box bg-p-light">🏆</div>
        <div class="sim-game-info">
          <h4>Magic Quiz Challenge</h4>
          <p>Test your knowledge and earn stars!</p>
        </div>
      </div>
      <i class="fa-solid fa-chevron-right"></i>
    </div>
  `;
}

function renderLearnScreen(parent) {
  parent.innerHTML = `
    <div class="sim-header">
      <h2>Learn & Explore</h2>
      <p>Choose a category and start learning</p>
    </div>
    
    <div class="sim-categories-grid">
      <div class="sim-category-card" onclick="routeSimSubScreen('alphabet')">
        <div class="sim-cat-icon-bg bg-p-light">ABC</div>
        <span>Alphabet</span>
      </div>
      
      <div class="sim-category-card" onclick="routeSimSubScreen('numbers')">
        <div class="sim-cat-icon-bg bg-b-light">#</div>
        <span>Numbers</span>
      </div>
      
      <div class="sim-category-card" onclick="routeSimSubScreen('colors')">
        <div class="sim-cat-icon-bg bg-o-light"><i class="fa-solid fa-palette"></i></div>
        <span>Colors</span>
      </div>
      
      <div class="sim-category-card" onclick="routeSimSubScreen('animals')">
        <div class="sim-cat-icon-bg bg-g-light"><i class="fa-solid fa-paw"></i></div>
        <span>Animals</span>
      </div>
      
      <div class="sim-category-card" onclick="routeSimSubScreen('shapes')">
        <div class="sim-cat-icon-bg bg-r-light"><i class="fa-solid fa-shapes"></i></div>
        <span>Shapes</span>
      </div>
      
      <div class="sim-category-card" onclick="routeSimSubScreen('fruits')">
        <div class="sim-cat-icon-bg bg-p-light">🍎</div>
        <span>Fruits</span>
      </div>
    </div>
  `;
}

function renderFlashcardScreen() {
  const container = document.getElementById('sim-content');
  container.innerHTML = '';
  
  let item = {};
  let backColorClass = '';
  
  if (appState.selectedCategory === 'alphabet') {
    item = alphabetDb[appState.currentAlphabetIdx];
    backColorClass = ''; // uses default purple
  } else if (appState.selectedCategory === 'numbers') {
    item = numbersDb[appState.currentNumberIdx];
    backColorClass = 'number-flash';
  } else if (appState.selectedCategory === 'colors') {
    item = colorsDb[appState.currentColorIdx];
    backColorClass = 'color-flash';
  } else {
    // Mock general item for shapes/fruits/animals to avoid missing screens
    item = { letter: '?', word: appState.selectedCategory.toUpperCase(), emoji: '🔍' };
    backColorClass = 'color-flash';
  }
  
  const headingTitle = appState.selectedCategory.charAt(0).toUpperCase() + appState.selectedCategory.slice(1);
  
  container.innerHTML = `
    <button class="sim-btn-back" onclick="switchSimScreen('learn')">
      <i class="fa-solid fa-arrow-left"></i> Learn Grid
    </button>
    
    <div class="sim-flashcard-title">${headingTitle} Flash Cards</div>
    
    <div class="sim-flashcard ${backColorClass}" id="sim-flashcard-element" onclick="triggerCardSpeech()">
      <div class="sim-letter">${item.letter || item.label}</div>
      <div class="sim-illustration">${item.emoji}</div>
      <div class="sim-word">${item.word}</div>
      <div class="sim-tap-voice">
        <i class="fa-solid fa-volume-high"></i> Tap Card to Hear Voice
      </div>
    </div>
    
    <div class="sim-card-nav">
      <button class="sim-nav-btn" onclick="navFlashcard(-1)"><i class="fa-solid fa-chevron-left"></i></button>
      <span class="sim-nav-text">Swipe Left / Right</span>
      <button class="sim-nav-btn" onclick="navFlashcard(1)"><i class="fa-solid fa-chevron-right"></i></button>
    </div>
  `;

  // Autoplay voice read out when card displays
  triggerCardSpeech();
}

function triggerCardSpeech() {
  let item = {};
  if (appState.selectedCategory === 'alphabet') {
    item = alphabetDb[appState.currentAlphabetIdx];
    speakWord(`${item.letter}. ${item.word}`);
  } else if (appState.selectedCategory === 'numbers') {
    item = numbersDb[appState.currentNumberIdx];
    speakWord(`${item.label}. ${item.word}`);
  } else if (appState.selectedCategory === 'colors') {
    item = colorsDb[appState.currentColorIdx];
    speakWord(`Color ${item.label}`);
  } else {
    speakWord(appState.selectedCategory);
  }
  
  // Visual click feed back
  const card = document.getElementById('sim-flashcard-element');
  if (card) {
    card.style.transform = 'scale(0.96)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);
  }
}

function navFlashcard(direction) {
  playKeyTapSound();
  if (appState.selectedCategory === 'alphabet') {
    appState.currentAlphabetIdx += direction;
    if (appState.currentAlphabetIdx < 0) appState.currentAlphabetIdx = alphabetDb.length - 1;
    if (appState.currentAlphabetIdx >= alphabetDb.length) appState.currentAlphabetIdx = 0;
  } else if (appState.selectedCategory === 'numbers') {
    appState.currentNumberIdx += direction;
    if (appState.currentNumberIdx < 0) appState.currentNumberIdx = numbersDb.length - 1;
    if (appState.currentNumberIdx >= numbersDb.length) appState.currentNumberIdx = 0;
  } else if (appState.selectedCategory === 'colors') {
    appState.currentColorIdx += direction;
    if (appState.currentColorIdx < 0) appState.currentColorIdx = colorsDb.length - 1;
    if (appState.currentColorIdx >= colorsDb.length) appState.currentColorIdx = 0;
  }
  
  renderFlashcardScreen();
}

function renderGamesScreen(parent) {
  parent.innerHTML = `
    <div class="sim-header">
      <h2>Games</h2>
    </div>
    
    <div class="sim-games-list">
      <div class="sim-game-row" onclick="routeSimSubScreen('quiz')">
        <div class="sim-game-left">
          <div class="sim-game-icon-box bg-p-light">🏆</div>
          <div class="sim-game-info">
            <h4>Magic Quiz</h4>
            <p>Play quiz and earn stars</p>
          </div>
        </div>
        <i class="fa-solid fa-chevron-right"></i>
      </div>
      
      <div class="sim-game-row" onclick="alert('Color Game is loaded in the learning tab! Try Alphabet and Colors grids.')">
        <div class="sim-game-left">
          <div class="sim-game-icon-box bg-o-light">🎨</div>
          <div class="sim-game-info">
            <h4>Color Game</h4>
            <p>Match the correct color</p>
          </div>
        </div>
        <i class="fa-solid fa-chevron-right"></i>
      </div>
      
      <div class="sim-game-row" onclick="alert('Animal sounds game requires microphone permissions in full builds. Check animal flashcards!')">
        <div class="sim-game-left">
          <div class="sim-game-icon-box bg-g-light">🐾</div>
          <div class="sim-game-info">
            <h4>Animal Game</h4>
            <p>Guess the correct animal</p>
          </div>
        </div>
        <i class="fa-solid fa-chevron-right"></i>
      </div>

      <div class="sim-game-row" onclick="alert('Fruit Matching Game! Available in expansion packs.')">
        <div class="sim-game-left">
          <div class="sim-game-icon-box bg-r-light">🍎</div>
          <div class="sim-game-info">
            <h4>Fruit Game</h4>
            <p>Guess the correct fruit</p>
          </div>
        </div>
        <i class="fa-solid fa-chevron-right"></i>
      </div>

      <div class="sim-game-row" onclick="alert('Memory card matching game requires 128MB RAM mock allocation.')">
        <div class="sim-game-left">
          <div class="sim-game-icon-box bg-p-light">🧩</div>
          <div class="sim-game-info">
            <h4>Memory Match</h4>
            <p>Match the same cards</p>
          </div>
        </div>
        <i class="fa-solid fa-chevron-right"></i>
      </div>
    </div>
  `;
}

/* --- Quiz Actions --- */

function renderQuizScreen() {
  const container = document.getElementById('sim-content');
  container.innerHTML = '';
  
  if (appState.quizIsFinished) {
    renderQuizResults(container);
    return;
  }
  
  const q = quizDb[appState.quizQuestionIdx];
  const progressPercent = ((appState.quizQuestionIdx + 1) / quizDb.length) * 100;
  
  container.innerHTML = `
    <button class="sim-btn-back" onclick="switchSimScreen('games')">
      <i class="fa-solid fa-arrow-left"></i> Quit Quiz
    </button>
    
    <div class="sim-quiz-header">
      <span>🏆</span>
      <h3>Magic Quiz</h3>
    </div>
    
    <div class="sim-quiz-progress-sec">
      <div class="sim-quiz-prog-text">Question ${appState.quizQuestionIdx + 1}/${quizDb.length}</div>
      <div class="sim-quiz-progress-bar">
        <div class="sim-quiz-progress-fill" style="width: ${progressPercent}%"></div>
      </div>
    </div>
    
    <div class="sim-quiz-stats">
      <div class="sim-quiz-stat-card stat-stars">
        <i class="fa-solid fa-star"></i>
        <span>Stars: <span id="quiz-stat-stars">${appState.quizStarsEarned}</span></span>
      </div>
      <div class="sim-quiz-stat-card stat-coins">
        <i class="fa-solid fa-coins"></i>
        <span>Coins: <span id="quiz-stat-coins">${appState.quizCoinsEarned}</span></span>
      </div>
    </div>
    
    <div class="sim-quiz-qcard">
      <i class="fa-solid fa-volume-high" onclick="speakQuizQuestion()"></i>
      <div class="sim-quiz-question">${q.question}</div>
    </div>
    
    <div class="sim-quiz-options" id="quiz-options-group">
      ${q.options.map((opt, idx) => `
        <button class="sim-quiz-opt-btn" onclick="submitQuizAnswer('${opt}', this)">${opt}</button>
      `).join('')}
    </div>
  `;

  // Autoplay speech read out
  speakQuizQuestion();
}

function speakQuizQuestion() {
  const q = quizDb[appState.quizQuestionIdx];
  speakWord(q.speech);
}

function submitQuizAnswer(selectedOption, buttonElement) {
  const q = quizDb[appState.quizQuestionIdx];
  const buttons = document.querySelectorAll('.sim-quiz-opt-btn');
  
  // Disable options during animation delay
  buttons.forEach(btn => btn.disabled = true);
  
  if (selectedOption === q.answer) {
    // Correct answer!
    buttonElement.classList.add('correct');
    playSuccessSound();
    
    appState.quizStarsEarned += 1;
    appState.quizCoinsEarned += 10;
    appState.coins += 10;
    appState.stars += 1;
    saveAppState();
  } else {
    // Incorrect answer!
    buttonElement.classList.add('wrong');
    playFailureSound();
  }
  
  // Load next question or results after delay
  setTimeout(() => {
    appState.quizQuestionIdx += 1;
    if (appState.quizQuestionIdx >= quizDb.length) {
      appState.quizIsFinished = true;
    }
    renderQuizScreen();
  }, 1000);
}

function renderQuizResults(container) {
  container.innerHTML = `
    <div class="sim-quiz-completed">
      <div class="sim-trophy">🏆</div>
      <h3>Quiz Completed!</h3>
      <p style="font-size:0.8rem; margin-bottom:15px; color:#7E7984;">Great job exploration buddy!</p>
      
      <div class="sim-results-summary">
        <div class="sim-results-row">
          <span>Correct Answers:</span>
          <span>${appState.quizStarsEarned} / ${quizDb.length}</span>
        </div>
        <div class="sim-results-row">
          <span>Stars Earned:</span>
          <span class="text-gold"><i class="fa-solid fa-star"></i> +${appState.quizStarsEarned}</span>
        </div>
        <div class="sim-results-row">
          <span>Coins Claimed:</span>
          <span style="color:var(--color-orange);"><i class="fa-solid fa-coins"></i> +${appState.quizCoinsEarned}</span>
        </div>
      </div>
      
      <button class="btn btn-primary btn-sm btn-block" onclick="resetQuizAndPlay()">
        Play Again
      </button>
      
      <button class="btn btn-outline btn-sm btn-block" style="margin-top: 10px;" onclick="switchSimScreen('home')">
        Back Home
      </button>
    </div>
  `;
  speakWord(`Congratulations! You earned ${appState.quizCoinsEarned} coins!`);
}

function resetQuizAndPlay() {
  playKeyTapSound();
  appState.quizQuestionIdx = 0;
  appState.quizStarsEarned = 0;
  appState.quizCoinsEarned = 0;
  appState.quizIsFinished = false;
  renderQuizScreen();
}

/* --- Parents Tab Pin Actions --- */

function renderParentsScreen(parent) {
  if (appState.parentsLocked) {
    renderParentsLockScreen(parent);
  } else {
    renderParentsDashboard(parent);
  }
}

function renderParentsLockScreen(parent) {
  parent.innerHTML = `
    <div class="sim-parents-lock">
      <div class="sim-lock-icon"><i class="fa-solid fa-user-lock"></i></div>
      <h3>Parent Access Only</h3>
      <p>Enter the safety pin key to open analytics.<br><strong>Safety Pin: 1234</strong></p>
      
      <div class="sim-pin-input-group">
        <div class="sim-pin-dot" id="pin-dot-1"></div>
        <div class="sim-pin-dot" id="pin-dot-2"></div>
        <div class="sim-pin-dot" id="pin-dot-3"></div>
        <div class="sim-pin-dot" id="pin-dot-4"></div>
      </div>
      
      <div class="sim-keypad">
        <button class="sim-key" onclick="pressPinKey('1')">1</button>
        <button class="sim-key" onclick="pressPinKey('2')">2</button>
        <button class="sim-key" onclick="pressPinKey('3')">3</button>
        <button class="sim-key" onclick="pressPinKey('4')">4</button>
        <button class="sim-key" onclick="pressPinKey('5')">5</button>
        <button class="sim-key" onclick="pressPinKey('6')">6</button>
        <button class="sim-key" onclick="pressPinKey('7')">7</button>
        <button class="sim-key" onclick="pressPinKey('8')">8</button>
        <button class="sim-key" onclick="pressPinKey('9')">9</button>
        <button class="sim-key" onclick="resetPinInput()">C</button>
        <button class="sim-key" onclick="pressPinKey('0')">0</button>
        <button class="sim-key" style="color:var(--color-red);" onclick="resetPinInput()"><i class="fa-solid fa-delete-left"></i></button>
      </div>
    </div>
  `;
}

function pressPinKey(num) {
  if (appState.parentsPinInput.length >= 4) return;
  
  playKeyTapSound();
  appState.parentsPinInput += num;
  updatePinDots();
  
  if (appState.parentsPinInput.length === 4) {
    setTimeout(() => {
      if (appState.parentsPinInput === appState.correctPin) {
        // Unlock Parents dashboard
        appState.parentsLocked = false;
        appState.parentsPinInput = '';
        playSuccessSound();
      } else {
        // Shaking key entry
        playFailureSound();
        alert('Incorrect Pin! Hint: enter 1234');
        appState.parentsPinInput = '';
      }
      renderParentsScreen(document.getElementById('sim-content'));
    }, 300);
  }
}

function resetPinInput() {
  playKeyTapSound();
  appState.parentsPinInput = '';
  updatePinDots();
}

function updatePinDots() {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById(`pin-dot-${i}`);
    if (dot) {
      if (appState.parentsPinInput.length >= i) {
        dot.classList.add('filled');
      } else {
        dot.classList.remove('filled');
      }
    }
  }
}

function renderParentsDashboard(parent) {
  parent.innerHTML = `
    <div class="sim-parents-dashboard">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3>📊 Learning Analytics</h3>
        <button class="btn btn-outline btn-sm" style="padding:4px 10px; font-size:0.65rem;" onclick="lockParentsPortal()">
          <i class="fa-solid fa-lock"></i> Lock
        </button>
      </div>
      
      <div class="sim-parents-stats-grid">
        <div class="sim-parent-stat-box">
          <div class="sim-parent-stat-num">15m</div>
          <div class="sim-parent-stat-lbl">Time Spent Today</div>
        </div>
        <div class="sim-parent-stat-box">
          <div class="sim-parent-stat-num">${appState.stars}</div>
          <div class="sim-parent-stat-lbl">Stars Collected</div>
        </div>
      </div>

      <div class="sim-chart-container">
        <span style="font-size:0.65rem; font-weight:700; color:#1D1B20; display:block; margin-bottom:4px;">Weekly Categories Explored</span>
        <div class="sim-chart-bars">
          <div class="sim-chart-bar" style="height: 35px;"></div>
          <div class="sim-chart-bar" style="height: 50px;"></div>
          <div class="sim-chart-bar" style="height: 80px;"></div>
          <div class="sim-chart-bar" style="height: 25px;"></div>
        </div>
        <div class="sim-chart-lbls">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
        </div>
      </div>

      <div class="sim-parents-controls">
        <div class="sim-control-row">
          <span>Screen-time Cap</span>
          <select class="sim-select" onchange="alert('Screen limit modified.')">
            <option>15 mins</option>
            <option selected>30 mins</option>
            <option>45 mins</option>
            <option>Disabled</option>
          </select>
        </div>
        <hr style="border:none; border-top:1px solid #F1EEF5; margin:8px 0;">
        <div class="sim-control-row">
          <span>Grade Focus</span>
          <select class="sim-select" onchange="alert('Curriculum level adapted.')">
            <option>Pre-K</option>
            <option selected>Kindergarten</option>
            <option>Grade 1</option>
          </select>
        </div>
      </div>
    </div>
  `;
}

function lockParentsPortal() {
  playKeyTapSound();
  appState.parentsLocked = true;
  appState.parentsPinInput = '';
  switchSimScreen('parents');
}

/* --- Settings Tab Screen --- */

function renderSettingsScreen(parent) {
  parent.innerHTML = `
    <div class="sim-header">
      <h2>App Settings</h2>
    </div>
    
    <div class="sim-settings-list">
      <div class="sim-settings-group">
        <div class="sim-settings-row">
          <div class="sim-setting-info">
            <span class="sim-setting-title">Sound Effects</span>
            <span class="sim-setting-desc">Tonal response alerts</span>
          </div>
          <label class="sim-switch">
            <input type="checkbox" id="set-sound-fx" ${appState.soundEffects ? 'checked' : ''} onchange="toggleSoundEffects(this)">
            <span class="sim-slider"></span>
          </label>
        </div>
        
        <div class="sim-settings-row">
          <div class="sim-setting-info">
            <span class="sim-setting-title">Voice Accent</span>
            <span class="sim-setting-desc">Reading pronunciation</span>
          </div>
          <select class="sim-select" id="set-voice-speed" onchange="changeVoiceSpeed(this)">
            <option value="0.9" selected>Toddler Speed (0.9x)</option>
            <option value="1.1">Normal Speed (1.1x)</option>
            <option value="0.7">Extra Slow (0.7x)</option>
          </select>
        </div>
      </div>

      <div class="sim-settings-group">
        <span style="font-size:0.7rem; font-weight:700; color:#7E7984; display:block; margin-bottom:6px;">Data Center</span>
        <button class="sim-btn-reset" onclick="resetUserProgress()">
          <i class="fa-solid fa-trash-can"></i> Reset App Progress
        </button>
      </div>
    </div>
  `;
}

function toggleSoundEffects(checkbox) {
  appState.soundEffects = checkbox.checked;
  playKeyTapSound();
}

function changeVoiceSpeed(select) {
  appState.voiceRate = parseFloat(select.value);
  playKeyTapSound();
  speakWord("Pronunciation speed modified");
}

function resetUserProgress() {
  const confirmReset = confirm("Are you sure you want to reset your coins back to 120 and remove your stars?");
  if (confirmReset) {
    appState.coins = 120;
    appState.stars = 0;
    appState.parentsLocked = true;
    appState.parentsPinInput = '';
    saveAppState();
    playSuccessSound();
    alert("Progress has been reset!");
    switchSimScreen('settings');
  }
}


/* ==========================================================================
   INITIALIZATION TRIGGER
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  initLocalStorage();
  switchSimScreen('home');
});
