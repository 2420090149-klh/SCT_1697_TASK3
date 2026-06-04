import { quizData } from './questions.js';

/* ==========================================================================
   Sound Synth System (Web Audio API)
   ========================================================================== */
class QuizAudio {
  constructor() {
    this.ctx = null;
    this.enabled = localStorage.getItem('quiz_sound_enabled') !== 'false';
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('quiz_sound_enabled', this.enabled);
    return this.enabled;
  }

  playClick() {
    if (!this.enabled) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {
      console.warn("Audio failed to play", e);
    }
  }

  playCorrect() {
    if (!this.enabled) return;
    this.init();
    try {
      const now = this.ctx.currentTime;
      const playNote = (freq, start, duration) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.15, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        
        osc.start(start);
        osc.stop(start + duration);
      };
      
      playNote(523.25, now, 0.15); // C5
      playNote(659.25, now + 0.08, 0.3);  // E5
    } catch (e) {
      console.warn(e);
    }
  }

  playIncorrect() {
    if (!this.enabled) return;
    this.init();
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.35);
      
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      
      osc.start();
      osc.stop(now + 0.35);
    } catch (e) {
      console.warn(e);
    }
  }

  playTick() {
    if (!this.enabled) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, this.ctx.currentTime);
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
    } catch (e) {
      console.warn(e);
    }
  }

  playWin() {
    if (!this.enabled) return;
    this.init();
    try {
      const now = this.ctx.currentTime;
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.07;
        const duration = 0.45;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.1, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        
        osc.start(start);
        osc.stop(start + duration);
      });
    } catch (e) {
      console.warn(e);
    }
  }

  playSkip() {
    if (!this.enabled) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, this.ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch (e) {
      console.warn(e);
    }
  }
}

/* ==========================================================================
   Confetti Particle Engine
   ========================================================================== */
class ConfettiEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.active = false;
    this.resizeListener = () => this.resize();
    window.addEventListener('resize', this.resizeListener);
    this.resize();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  addBurst(x, y, count = 25) {
    const colors = ['#6366f1', '#06b6d4', '#d946ef', '#10b981', '#f59e0b', '#f43f5e'];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x || window.innerWidth / 2,
        y: y || window.innerHeight * 0.45,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14 - (y ? 2 : 10),
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        opacity: 1,
        gravity: 0.28,
        drag: 0.95
      });
    }
    if (!this.active) {
      this.active = true;
      this.tick();
    }
  }

  tick() {
    if (this.particles.length === 0) {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      return;
    }

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.015;

      if (p.opacity <= 0 || p.y > this.canvas.height) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.tick());
  }

  startContinuousShower(durationSeconds = 4) {
    const end = Date.now() + durationSeconds * 1000;
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      this.addBurst(Math.random() * 100, window.innerHeight * 0.8, 8);
      this.addBurst(window.innerWidth - Math.random() * 100, window.innerHeight * 0.8, 8);
    }, 150);
  }
}

/* ==========================================================================
   Quiz Application Engine
   ========================================================================== */
class QuizEngine {
  constructor() {
    this.audio = new QuizAudio();
    this.confetti = new ConfettiEngine('canvas-confetti');
    
    // Core Game States
    this.questions = [];
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.peakStreak = 0;
    this.activeCategory = '';
    this.customQuizTitle = 'Custom Quiz';
    
    // Custom Quiz Creator States
    this.creatorQuestions = [];
    this.creatorActiveIndex = 0;

    // Timing States
    this.startTime = 0;
    this.timeLeft = 15;
    this.maxTime = 15;
    this.timerId = null;

    // Current Question States
    this.selectedOptions = new Set();
    this.hintUsed = false;
    this.isAnswered = false;
    this.resultsRecord = [];

    // DOM Elements Cache
    this.dom = {
      startScreen: document.getElementById('start-screen'),
      gameScreen: document.getElementById('game-screen'),
      resultsScreen: document.getElementById('results-screen'),
      categoryCards: document.querySelectorAll('.category-card'),
      clearScores: document.getElementById('clear-scores'),
      scoresContainer: document.getElementById('scores-container'),
      
      // Header Actions
      toggleSound: document.getElementById('toggle-sound'),
      toggleTheme: document.getElementById('toggle-theme'),
      
      // Game Interface
      categoryTag: document.getElementById('game-category-tag'),
      progressLabel: document.getElementById('question-index-label'),
      progressBar: document.getElementById('quiz-progress-bar'),
      scoreCounter: document.getElementById('score-counter'),
      streakCounter: document.getElementById('streak-counter'),
      timerCircle: document.getElementById('timer-circle-fg'),
      timerText: document.getElementById('timer-text'),
      
      // Question Card
      questionText: document.getElementById('question-text'),
      questionContainer: document.getElementById('question-container'),
      explanationBox: document.getElementById('explanation-box'),
      feedbackIcon: document.getElementById('feedback-icon'),
      feedbackTitle: document.getElementById('feedback-title'),
      feedbackPoints: document.getElementById('feedback-points'),
      explanationText: document.getElementById('explanation-text'),
      
      // Card Controls
      hintBtn: document.getElementById('hint-btn'),
      hintTooltip: document.getElementById('hint-tooltip'),
      skipBtn: document.getElementById('skip-btn'),
      submitBtn: document.getElementById('submit-btn'),
      
      // Results Interface
      gradeBadge: document.getElementById('grade-badge-circle'),
      gradePercentage: document.getElementById('grade-percentage'),
      gradeTitle: document.getElementById('grade-title'),
      gradeDesc: document.getElementById('grade-desc'),
      dashScore: document.getElementById('dash-score'),
      dashAccuracy: document.getElementById('dash-accuracy'),
      dashStreak: document.getElementById('dash-streak'),
      dashTime: document.getElementById('dash-time'),
      retryBtn: document.getElementById('retry-btn'),
      backHomeBtn: document.getElementById('back-home-btn'),
      shareScoreBtn: document.getElementById('share-score-btn'),
      toggleReviewBtn: document.getElementById('toggle-review-btn'),
      reviewContainer: document.getElementById('review-container'),
      
      // Modal Creator
      openCreatorBtn: document.getElementById('open-creator-btn'),
      creatorModal: document.getElementById('creator-modal'),
      closeCreatorBtn: document.getElementById('close-creator'),
      creatorQuizTitle: document.getElementById('creator-quiz-title'),
      creatorQList: document.getElementById('creator-q-list'),
      creatorAddQBtn: document.getElementById('creator-add-q-btn'),
      creatorQType: document.getElementById('creator-q-type'),
      creatorQText: document.getElementById('creator-q-text'),
      creatorAddOptBtn: document.getElementById('creator-add-opt-btn'),
      creatorOptionsContainer: document.getElementById('creator-options-container'),
      creatorOptionsGroup: document.getElementById('creator-options-group'),
      creatorQHint: document.getElementById('creator-q-hint'),
      creatorQExplanation: document.getElementById('creator-q-explanation'),
      creatorValidationError: document.getElementById('creator-validation-error'),
      creatorShareBtn: document.getElementById('creator-share-btn'),
      creatorPlayBtn: document.getElementById('creator-play-btn')
    };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateAudioButtonState();
    this.applyTheme(localStorage.getItem('quiz_theme') || 'neon');
    this.renderScores();
    this.checkQueryParameters();
  }

  setupEventListeners() {
    // Category Selections
    this.dom.categoryCards.forEach(card => {
      card.addEventListener('click', () => {
        this.audio.playClick();
        const category = card.dataset.category;
        this.startQuiz(category);
      });
    });

    // Audio & Theme Toggle
    this.dom.toggleSound.addEventListener('click', () => {
      const enabled = this.audio.toggle();
      this.audio.playClick();
      this.updateAudioButtonState();
    });

    this.dom.toggleTheme.addEventListener('click', () => {
      this.audio.playClick();
      const themes = ['neon', 'sunset', 'cyberpunk', 'light'];
      const current = document.body.getAttribute('data-theme') || 'neon';
      const nextIdx = (themes.indexOf(current) + 1) % themes.length;
      this.applyTheme(themes[nextIdx]);
    });

    // Score Board Reset
    this.dom.clearScores.addEventListener('click', () => {
      this.audio.playClick();
      if (confirm("Are you sure you want to clear your personal best scores?")) {
        localStorage.removeItem('quiz_high_scores');
        this.renderScores();
      }
    });

    // Control buttons during play
    this.dom.submitBtn.addEventListener('click', () => {
      if (this.isAnswered) {
        this.audio.playClick();
        this.nextQuestion();
      } else {
        this.validateSubmission();
      }
    });

    this.dom.skipBtn.addEventListener('click', () => {
      this.audio.playSkip();
      this.recordAnswer(null, true);
    });

    this.dom.hintBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.revealHint();
    });

    // Summary buttons
    this.dom.retryBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.startQuiz(this.activeCategory);
    });

    this.dom.backHomeBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.showSection(this.dom.startScreen);
      this.renderScores();
    });

    this.dom.shareScoreBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.shareScore();
    });

    this.dom.toggleReviewBtn.addEventListener('click', () => {
      this.audio.playClick();
      const isHidden = this.dom.reviewContainer.classList.contains('hidden');
      if (isHidden) {
        this.dom.reviewContainer.classList.remove('hidden');
        this.dom.toggleReviewBtn.textContent = 'Hide Breakdown';
      } else {
        this.dom.reviewContainer.classList.add('hidden');
        this.dom.toggleReviewBtn.textContent = 'Show Breakdown';
      }
    });

    // Modal Quiz Creator Events
    this.dom.openCreatorBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.openCreatorStudio();
    });

    this.dom.closeCreatorBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.dom.creatorModal.classList.add('hidden');
    });

    this.dom.creatorAddQBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.addCreatorQuestion();
    });

    this.dom.creatorQType.addEventListener('change', () => {
      const type = this.dom.creatorQType.value;
      this.handleCreatorTypeChange(type);
    });

    this.dom.creatorAddOptBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.addCreatorOptionInput();
    });

    this.dom.creatorPlayBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.playCreatorQuiz();
    });

    this.dom.creatorShareBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.shareCreatorQuiz();
    });
  }

  /* ==========================================================================
     Shared URL Decoder
     ========================================================================== */
  checkQueryParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('quiz')) {
      try {
        const payload = urlParams.get('quiz');
        const decoded = JSON.parse(decodeURIComponent(escape(atob(payload))));
        
        let title = 'Shared Quiz';
        let questions = [];
        
        if (decoded && decoded.q && Array.isArray(decoded.q)) {
          title = decoded.t || 'Shared Quiz';
          questions = decoded.q;
        } else if (Array.isArray(decoded)) {
          questions = decoded;
        }
        
        if (questions.length > 0) {
          this.questions = questions;
          this.customQuizQuestions = questions;
          this.customQuizTitle = title;
          
          setTimeout(() => {
            alert(`You loaded a shared quiz: "${title}"! Click OK to start playing.`);
            this.startQuiz('custom');
          }, 400);
        }
      } catch (e) {
        console.error("Failed to decode shared quiz", e);
        alert("The shared quiz link seems to be invalid or corrupted.");
      }
    }
  }

  /* ==========================================================================
     View Transitions
     ========================================================================== */
  showSection(targetSection) {
    const activeSection = document.querySelector('.view-section.active');
    if (activeSection === targetSection) return;

    if (activeSection) {
      activeSection.classList.add('sliding-out');
      
      const onSlideOut = () => {
        activeSection.classList.remove('active', 'sliding-out');
        activeSection.removeEventListener('animationend', onSlideOut);
        
        targetSection.classList.add('active', 'sliding-in');
        
        const onSlideIn = () => {
          targetSection.classList.remove('sliding-in');
          targetSection.removeEventListener('animationend', onSlideIn);
        };
        targetSection.addEventListener('animationend', onSlideIn);
      };
      
      activeSection.addEventListener('animationend', onSlideOut);
    } else {
      targetSection.classList.add('active');
    }
  }

  /* ==========================================================================
     Theme & Audio Management
     ========================================================================== */
  applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('quiz_theme', theme);
  }

  updateAudioButtonState() {
    if (this.audio.enabled) {
      this.dom.toggleSound.querySelector('.sound-on').classList.remove('hidden');
      this.dom.toggleSound.querySelector('.sound-off').classList.add('hidden');
    } else {
      this.dom.toggleSound.querySelector('.sound-on').classList.add('hidden');
      this.dom.toggleSound.querySelector('.sound-off').classList.remove('hidden');
    }
  }

  /* ==========================================================================
     Quiz Flow Control
     ========================================================================== */
  startQuiz(category) {
    this.activeCategory = category;
    
    if (category === 'custom') {
      this.questions = this.customQuizQuestions;
    } else {
      this.questions = this.shuffleArray([...quizData[category]]);
    }

    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.peakStreak = 0;
    this.startTime = Date.now();
    this.resultsRecord = [];

    this.dom.scoreCounter.textContent = '0';
    this.dom.streakCounter.textContent = '🔥 0';
    document.body.setAttribute('data-category', category);
    
    // Set category label
    let label = category.charAt(0).toUpperCase() + category.slice(1);
    if (category === 'custom') label = this.customQuizTitle;
    this.dom.categoryTag.textContent = label;

    this.showSection(this.dom.gameScreen);
    this.loadQuestion();
  }

  loadQuestion() {
    this.isAnswered = false;
    this.hintUsed = false;
    this.selectedOptions.clear();

    // Reset components
    this.dom.explanationBox.className = 'explanation-box hidden';
    this.dom.submitBtn.textContent = 'Submit Answer';
    this.dom.submitBtn.className = 'btn btn-primary disabled';
    this.dom.submitBtn.disabled = true;
    this.dom.skipBtn.style.display = 'inline-flex';
    this.dom.hintBtn.disabled = false;
    this.dom.hintBtn.classList.remove('disabled');
    this.dom.hintTooltip.textContent = 'Click for a hint (-15% pts)';

    // Load question data
    const questionData = this.questions[this.currentIndex];
    this.dom.questionText.textContent = questionData.question;

    // Progress Bar
    const progLabel = `Question ${this.currentIndex + 1} of ${this.questions.length}`;
    this.dom.progressLabel.textContent = progLabel;
    
    const percentage = ((this.currentIndex + 1) / this.questions.length) * 100;
    this.dom.progressBar.style.width = `${percentage}%`;

    // Render Answer Form
    this.renderAnswerFields(questionData);

    // Initialize Timer
    this.timeLeft = 15;
    this.dom.timerText.textContent = this.timeLeft;
    this.dom.timerCircle.className = 'timer-circle-fg';
    this.dom.timerCircle.style.strokeDashoffset = '0';
    
    this.questionStartTime = Date.now();
    this.startQuestionTimer();
  }

  renderAnswerFields(questionData) {
    this.dom.questionContainer.innerHTML = '';

    if (questionData.type === 'single' || questionData.type === 'boolean') {
      const isBoolean = questionData.type === 'boolean';
      const container = document.createElement('div');
      container.className = isBoolean ? 'boolean-grid' : 'multi-grid';

      questionData.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        
        const prefixStr = isBoolean ? '' : String.fromCharCode(65 + idx);
        btn.innerHTML = isBoolean 
          ? opt 
          : `<span class="option-prefix">${prefixStr}</span> <span class="option-text">${opt}</span>`;
        
        btn.addEventListener('click', () => {
          if (this.isAnswered) return;
          this.audio.playClick();
          
          this.selectedOptions.clear();
          this.selectedOptions.add(opt);
          
          btn.classList.add('selected');
          this.validateSubmission();
        });
        container.appendChild(btn);
      });
      this.dom.questionContainer.appendChild(container);

    } else if (questionData.type === 'multi') {
      const container = document.createElement('div');
      container.className = 'multi-grid';

      questionData.options.forEach((opt, idx) => {
        const optionWrapper = document.createElement('label');
        optionWrapper.className = 'multi-option';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'multi-checkbox';
        checkbox.value = opt;

        const customBox = document.createElement('span');
        customBox.className = 'checkbox-custom';

        const labelText = document.createElement('span');
        labelText.className = 'option-text';
        labelText.innerHTML = `<span class="option-prefix">${String.fromCharCode(65 + idx)}</span> ${opt}`;

        optionWrapper.appendChild(checkbox);
        optionWrapper.appendChild(customBox);
        optionWrapper.appendChild(labelText);

        checkbox.addEventListener('change', () => {
          if (this.isAnswered) {
            checkbox.checked = !checkbox.checked;
            return;
          }
          this.audio.playClick();
          
          if (checkbox.checked) {
            this.selectedOptions.add(opt);
            optionWrapper.classList.add('selected');
          } else {
            this.selectedOptions.delete(opt);
            optionWrapper.classList.remove('selected');
          }

          if (this.selectedOptions.size > 0) {
            this.dom.submitBtn.classList.remove('disabled');
            this.dom.submitBtn.disabled = false;
          } else {
            this.dom.submitBtn.classList.add('disabled');
            this.dom.submitBtn.disabled = true;
          }
        });

        container.appendChild(optionWrapper);
      });
      this.dom.questionContainer.appendChild(container);

    } else if (questionData.type === 'blank') {
      const container = document.createElement('div');
      container.className = 'blank-container';

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'blank-input';
      input.placeholder = 'Type your answer here...';
      input.autofocus = true;

      input.addEventListener('input', () => {
        if (this.isAnswered) return;
        const text = input.value.trim();
        if (text.length > 0) {
          this.dom.submitBtn.classList.remove('disabled');
          this.dom.submitBtn.disabled = false;
        } else {
          this.dom.submitBtn.classList.add('disabled');
          this.dom.submitBtn.disabled = true;
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !this.isAnswered && input.value.trim().length > 0) {
          this.validateSubmission();
        }
      });

      container.appendChild(input);
      this.dom.questionContainer.appendChild(container);
    }
  }

  /* ==========================================================================
     Timer Sub-system
     ========================================================================== */
  startQuestionTimer() {
    clearInterval(this.timerId);
    const circumference = 163.36;
    
    this.timerId = setInterval(() => {
      this.timeLeft--;
      this.dom.timerText.textContent = this.timeLeft;

      const progress = this.timeLeft / this.maxTime;
      const offset = circumference * (1 - progress);
      this.dom.timerCircle.style.strokeDashoffset = offset;

      if (this.timeLeft <= 5 && this.timeLeft > 2) {
        this.dom.timerCircle.className = 'timer-circle-fg timer-warning';
        this.audio.playTick();
      } else if (this.timeLeft <= 2) {
        this.dom.timerCircle.className = 'timer-circle-fg timer-danger';
        this.audio.playTick();
      }

      if (this.timeLeft <= 0) {
        clearInterval(this.timerId);
        this.handleTimeOut();
      }
    }, 1000);
  }

  handleTimeOut() {
    this.audio.playIncorrect();
    this.recordAnswer(null, false, true);
  }

  revealHint() {
    const questionData = this.questions[this.currentIndex];
    this.hintUsed = true;
    this.dom.hintTooltip.textContent = questionData.hint || "No hint available.";
    this.dom.hintBtn.disabled = true;
    this.dom.hintBtn.classList.add('disabled');
  }

  /* ==========================================================================
     Validation & Submissions
     ========================================================================== */
  validateSubmission() {
    clearInterval(this.timerId);
    const questionData = this.questions[this.currentIndex];
    let isCorrect = false;
    let userAnsDisplay = '';

    if (questionData.type === 'single' || questionData.type === 'boolean') {
      const selected = Array.from(this.selectedOptions)[0];
      userAnsDisplay = selected;
      isCorrect = (selected === questionData.answer);

    } else if (questionData.type === 'multi') {
      const selected = Array.from(this.selectedOptions);
      userAnsDisplay = selected.join(', ');
      
      const correctAnswers = questionData.answer;
      const matchesAll = selected.length === correctAnswers.length && 
                         selected.every(val => correctAnswers.includes(val));
      isCorrect = matchesAll;

    } else if (questionData.type === 'blank') {
      const inputVal = this.dom.questionContainer.querySelector('.blank-input').value.trim();
      userAnsDisplay = inputVal;
      
      const acceptable = questionData.answer.map(ans => ans.toLowerCase().trim());
      isCorrect = acceptable.includes(inputVal.toLowerCase());
    }

    this.recordAnswer(userAnsDisplay, false, false, isCorrect);
  }

  recordAnswer(userAnswer, isSkipped = false, isTimedOut = false, isCorrect = false) {
    clearInterval(this.timerId);
    this.isAnswered = true;
    const questionData = this.questions[this.currentIndex];

    // Score calculations
    let pointsAwarded = 0;
    if (isCorrect && !isSkipped && !isTimedOut) {
      this.streak++;
      this.peakStreak = Math.max(this.peakStreak, this.streak);
      
      const basePoints = 100;
      const speedBonus = Math.round((this.timeLeft / this.maxTime) * 50);
      const hintMultiplier = this.hintUsed ? 0.85 : 1.0;
      const streakMultiplier = 1 + (this.streak * 0.08);
      
      pointsAwarded = Math.round((basePoints + speedBonus) * hintMultiplier * streakMultiplier);
      this.score += pointsAwarded;
      this.dom.scoreCounter.textContent = this.score;
      this.dom.streakCounter.textContent = `🔥 ${this.streak}`;
      
      this.audio.playCorrect();
      this.confetti.addBurst(null, null, 25);
    } else {
      if (!isSkipped) {
        this.streak = 0;
        this.dom.streakCounter.textContent = '🔥 0';
        if (!isTimedOut) this.audio.playIncorrect();
      }
    }

    this.renderFeedbackVisuals(questionData, userAnswer, isCorrect, isSkipped, isTimedOut, pointsAwarded);

    const correctRep = Array.isArray(questionData.answer) ? questionData.answer.join(', ') : questionData.answer;
    this.resultsRecord.push({
      questionText: questionData.question,
      userAnswer: isSkipped ? 'Skipped' : (isTimedOut ? 'Timed Out' : userAnswer),
      correctAnswer: correctRep,
      isCorrect: isCorrect && !isSkipped && !isTimedOut,
      isSkipped: isSkipped,
      explanation: questionData.explanation
    });

    this.dom.hintBtn.disabled = true;
    this.dom.hintBtn.classList.add('disabled');
    this.dom.skipBtn.style.display = 'none';
    
    this.dom.submitBtn.textContent = (this.currentIndex + 1 === this.questions.length) ? 'View Results' : 'Next Question';
    this.dom.submitBtn.className = 'btn btn-primary';
    this.dom.submitBtn.disabled = false;
  }

  renderFeedbackVisuals(questionData, userAnswer, isCorrect, isSkipped, isTimedOut, pointsAwarded) {
    this.dom.explanationBox.className = 'explanation-box';
    this.dom.explanationText.textContent = questionData.explanation || "No explanation provided.";

    if (isSkipped) {
      this.dom.explanationBox.classList.add('incorrect');
      this.dom.feedbackIcon.textContent = '🟡';
      this.dom.feedbackTitle.textContent = 'Skipped';
      this.dom.feedbackPoints.textContent = '0 pts';
      this.highlightCorrectAnswers(questionData);
      
    } else if (isTimedOut) {
      this.dom.explanationBox.classList.add('incorrect');
      this.dom.feedbackIcon.textContent = '⏰';
      this.dom.feedbackTitle.textContent = "Time's Up!";
      this.dom.feedbackPoints.textContent = '0 pts';
      this.highlightCorrectAnswers(questionData);
      
    } else if (isCorrect) {
      this.dom.explanationBox.classList.add('correct');
      this.dom.feedbackIcon.textContent = '✔️';
      this.dom.feedbackTitle.textContent = 'Correct!';
      this.dom.feedbackPoints.textContent = `+${pointsAwarded} pts`;
      this.highlightUserSelections(questionData, true);

    } else {
      this.dom.explanationBox.classList.add('incorrect');
      this.dom.feedbackIcon.textContent = '❌';
      this.dom.feedbackTitle.textContent = 'Incorrect';
      this.dom.feedbackPoints.textContent = '0 pts';
      
      this.highlightUserSelections(questionData, false);
      this.highlightCorrectAnswers(questionData);
    }
  }

  highlightUserSelections(questionData, isCorrect) {
    if (questionData.type === 'single' || questionData.type === 'boolean') {
      const btns = this.dom.questionContainer.querySelectorAll('.option-btn');
      btns.forEach(btn => {
        if (btn.classList.contains('selected')) {
          btn.classList.remove('selected');
          btn.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
      });
    } else if (questionData.type === 'multi') {
      const labels = this.dom.questionContainer.querySelectorAll('.multi-option');
      labels.forEach(label => {
        const checkbox = label.querySelector('.multi-checkbox');
        if (checkbox.checked) {
          label.classList.remove('selected');
          label.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
      });
    } else if (questionData.type === 'blank') {
      const input = this.dom.questionContainer.querySelector('.blank-input');
      input.classList.add(isCorrect ? 'correct' : 'incorrect');
      input.disabled = true;
    }
  }

  highlightCorrectAnswers(questionData) {
    if (questionData.type === 'single' || questionData.type === 'boolean') {
      const btns = this.dom.questionContainer.querySelectorAll('.option-btn');
      btns.forEach(btn => {
        const text = questionData.type === 'boolean' 
          ? btn.textContent 
          : btn.querySelector('.option-text').textContent;
          
        if (text === questionData.answer) {
          btn.classList.add('correct');
        }
      });
    } else if (questionData.type === 'multi') {
      const labels = this.dom.questionContainer.querySelectorAll('.multi-option');
      labels.forEach(label => {
        const checkbox = label.querySelector('.multi-checkbox');
        if (questionData.answer.includes(checkbox.value)) {
          label.classList.add('correct');
        }
      });
    } else if (questionData.type === 'blank') {
      const input = this.dom.questionContainer.querySelector('.blank-input');
      input.value = questionData.answer[0];
      input.classList.add('correct');
      input.disabled = true;
    }
  }

  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.loadQuestion();
    } else {
      this.finishQuiz();
    }
  }

  /* ==========================================================================
     Results Dashboard
     ========================================================================== */
  finishQuiz() {
    clearInterval(this.timerId);
    this.audio.playWin();

    const durationSeconds = Math.round((Date.now() - this.startTime) / 1000);
    const correctCount = this.resultsRecord.filter(r => r.isCorrect).length;
    const accuracyPercentage = Math.round((correctCount / this.questions.length) * 100);

    this.savePersonalBest(this.activeCategory, this.score, accuracyPercentage);

    this.dom.gradePercentage.textContent = `${accuracyPercentage}%`;
    this.dom.dashScore.textContent = this.score.toLocaleString();
    this.dom.dashAccuracy.textContent = `${correctCount} / ${this.questions.length}`;
    this.dom.dashStreak.textContent = `🔥 ${this.peakStreak}`;
    this.dom.dashTime.textContent = `${durationSeconds}s`;

    let title = 'Keep Learning!';
    let desc = 'Keep practicing to expand your general knowledge.';
    let color = 'var(--danger)';

    if (accuracyPercentage >= 90) {
      title = 'Grandmaster!';
      desc = 'A near-flawless display of intellect! You aced this category.';
      color = 'var(--secondary)';
      this.confetti.startContinuousShower(4);
    } else if (accuracyPercentage >= 70) {
      title = 'Brilliant Performance!';
      desc = 'Fantastic score! You clearly know your facts here.';
      color = 'var(--success)';
      this.confetti.addBurst(null, null, 50);
    } else if (accuracyPercentage >= 50) {
      title = 'Well Played!';
      desc = 'Solid knowledge base. A bit more focus and you will master this.';
      color = 'var(--warning)';
    }

    this.dom.gradeTitle.textContent = title;
    this.dom.gradeDesc.textContent = desc;
    this.dom.gradeBadge.style.borderColor = color;
    this.dom.gradeBadge.style.boxShadow = `0 0 24px ${color}80`;

    this.renderReviewBreakdown();
    this.dom.reviewContainer.classList.add('hidden');
    this.dom.toggleReviewBtn.textContent = 'Show Breakdown';

    this.showSection(this.dom.resultsScreen);
  }

  renderReviewBreakdown() {
    this.dom.reviewContainer.innerHTML = '';

    this.resultsRecord.forEach((res, idx) => {
      const item = document.createElement('div');
      item.className = 'review-item';

      let badgeClass = 'skipped';
      let badgeLabel = 'Skipped';
      if (!res.isSkipped) {
        badgeClass = res.isCorrect ? 'correct' : 'incorrect';
        badgeLabel = res.isCorrect ? 'Correct' : 'Incorrect';
      }

      item.innerHTML = `
        <div class="review-q-text">
          <span class="review-badge ${badgeClass}">${badgeLabel}</span>
          <span>${idx + 1}. ${res.questionText}</span>
        </div>
        <div class="review-ans-row">Your Answer: <strong style="color: ${res.isCorrect ? 'var(--success)' : 'var(--danger)'}">${res.userAnswer}</strong></div>
        <div class="review-ans-row">Correct Answer: <span class="review-correct-ans">${res.correctAnswer}</span></div>
        <p class="review-explanation">${res.explanation}</p>
      `;

      this.dom.reviewContainer.appendChild(item);
    });
  }

  savePersonalBest(category, finalScore, accuracy) {
    if (category === 'custom') return;

    const pbData = JSON.parse(localStorage.getItem('quiz_high_scores')) || {};
    const previous = pbData[category] || { score: 0 };

    if (finalScore > previous.score) {
      pbData[category] = {
        score: finalScore,
        accuracy: accuracy,
        date: new Date().toLocaleDateString()
      };
      localStorage.setItem('quiz_high_scores', JSON.stringify(pbData));
    }
  }

  renderScores() {
    this.dom.scoresContainer.innerHTML = '';
    const pbData = JSON.parse(localStorage.getItem('quiz_high_scores')) || {};
    const categories = ['science', 'tech', 'geography', 'history'];
    let hasScores = false;

    categories.forEach(cat => {
      const record = pbData[cat];
      if (record) {
        hasScores = true;
        const row = document.createElement('div');
        row.className = 'score-row';
        
        let label = cat.charAt(0).toUpperCase() + cat.slice(1);
        row.innerHTML = `
          <div class="score-category">
            <span class="category-indicator" style="width: 8px; height: 8px; border-radius: 50%; background: var(--${cat === 'science' ? 'primary' : cat === 'tech' ? 'secondary' : cat === 'geography' ? 'accent' : 'warning'})"></span>
            ${label}
          </div>
          <div class="score-meta">
            <span class="score-points">${record.score.toLocaleString()} pts</span>
            <span class="score-acc">🎯 ${record.accuracy}%</span>
            <span class="score-date">${record.date}</span>
          </div>
        `;
        this.dom.scoresContainer.appendChild(row);
      }
    });

    if (!hasScores) {
      this.dom.scoresContainer.innerHTML = `<div class="empty-state">No scores recorded yet. Complete a quiz to see your rank!</div>`;
    }
  }

  shareScore() {
    let text = `I scored ${this.score.toLocaleString()} pts on the Nebula Quiz! Challenge yourself!`;
    if (this.activeCategory === 'custom') {
      // If playing custom quiz, copy the custom link along with the score
      const shareUrl = window.location.href; // Contains ?quiz=...
      text = `I scored ${this.score.toLocaleString()} pts on the custom Quiz "${this.customQuizTitle}"! Try playing it here: ${shareUrl}`;
    }
    navigator.clipboard.writeText(text).then(() => {
      alert("Score copied to clipboard! Share it with friends.");
    }).catch(err => {
      console.error('Failed to copy', err);
    });
  }

  /* ==========================================================================
     Quiz Creator Studio Logic
     ========================================================================== */
  openCreatorStudio() {
    // Initialise creator with 1 default question
    this.creatorQuestions = [this.getBlankQuestion()];
    this.creatorActiveIndex = 0;
    this.dom.creatorQuizTitle.value = "My Custom Quiz";
    this.dom.creatorValidationError.classList.add('hidden');
    this.dom.creatorModal.classList.remove('hidden');

    this.renderCreatorSidebar();
    this.loadCreatorQuestion(0);
  }

  getBlankQuestion() {
    return {
      type: "single",
      question: "",
      options: ["Option 1", "Option 2", "Option 3", "Option 4"],
      answer: "Option 1", // Option text, array of option texts, or comma list for blank
      hint: "",
      explanation: ""
    };
  }

  renderCreatorSidebar() {
    this.dom.creatorQList.innerHTML = '';
    
    this.creatorQuestions.forEach((q, idx) => {
      const qItem = document.createElement('div');
      qItem.className = `creator-q-item ${idx === this.creatorActiveIndex ? 'active' : ''}`;
      
      const details = document.createElement('div');
      details.className = 'creator-q-item-title';
      
      const numLabel = document.createElement('span');
      numLabel.className = 'creator-q-item-type';
      numLabel.textContent = `${q.type.toUpperCase()}`;
      
      const txtSpan = document.createElement('span');
      txtSpan.textContent = q.question.trim() ? q.question.substring(0, 15) + '...' : `Question ${idx + 1}`;

      details.appendChild(numLabel);
      details.appendChild(txtSpan);
      
      // Delete button
      const delBtn = document.createElement('button');
      delBtn.className = 'creator-q-item-delete';
      delBtn.innerHTML = '✕';
      delBtn.title = 'Delete Question';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.playSkip();
        this.deleteCreatorQuestion(idx);
      });

      qItem.appendChild(details);
      qItem.appendChild(delBtn);

      qItem.addEventListener('click', () => {
        this.audio.playClick();
        this.selectCreatorQuestion(idx);
      });

      this.dom.creatorQList.appendChild(qItem);
    });
  }

  selectCreatorQuestion(index) {
    if (index === this.creatorActiveIndex) return;
    this.saveCurrentCreatorQuestion();
    this.creatorActiveIndex = index;
    this.renderCreatorSidebar();
    this.loadCreatorQuestion(index);
  }

  deleteCreatorQuestion(idx) {
    if (this.creatorQuestions.length <= 1) {
      alert("Your quiz must contain at least one question.");
      return;
    }
    
    // If we're currently deleting the active question
    const wasActive = (idx === this.creatorActiveIndex);
    this.creatorQuestions.splice(idx, 1);

    if (wasActive) {
      this.creatorActiveIndex = Math.max(0, idx - 1);
    } else if (idx < this.creatorActiveIndex) {
      this.creatorActiveIndex--;
    }

    this.renderCreatorSidebar();
    this.loadCreatorQuestion(this.creatorActiveIndex);
  }

  addCreatorQuestion() {
    this.saveCurrentCreatorQuestion();
    this.creatorQuestions.push(this.getBlankQuestion());
    this.creatorActiveIndex = this.creatorQuestions.length - 1;
    this.renderCreatorSidebar();
    this.loadCreatorQuestion(this.creatorActiveIndex);
  }

  loadCreatorQuestion(index) {
    const q = this.creatorQuestions[index];
    
    // Set fields
    this.dom.creatorQType.value = q.type;
    this.dom.creatorQText.value = q.question;
    this.dom.creatorQHint.value = q.hint;
    this.dom.creatorQExplanation.value = q.explanation;

    this.renderCreatorOptions(q);
  }

  saveCurrentCreatorQuestion() {
    const q = this.creatorQuestions[this.creatorActiveIndex];
    if (!q) return;

    q.type = this.dom.creatorQType.value;
    q.question = this.dom.creatorQText.value.trim();
    q.hint = this.dom.creatorQHint.value.trim();
    q.explanation = this.dom.creatorQExplanation.value.trim();

    // Read options / answers based on type
    if (q.type === 'single' || q.type === 'multi') {
      const inputs = this.dom.creatorOptionsContainer.querySelectorAll('.creator-option-input');
      q.options = Array.from(inputs).map(inp => inp.value.trim());

      const correctBtns = this.dom.creatorOptionsContainer.querySelectorAll('.creator-option-correct-btn');
      if (q.type === 'single') {
        let answerVal = q.options[0] || '';
        correctBtns.forEach((btn, idx) => {
          if (btn.classList.contains('active')) {
            answerVal = q.options[idx] || '';
          }
        });
        q.answer = answerVal;
      } else {
        const correctAnswers = [];
        correctBtns.forEach((btn, idx) => {
          if (btn.classList.contains('active') && q.options[idx]) {
            correctAnswers.push(q.options[idx]);
          }
        });
        q.answer = correctAnswers;
      }
    } else if (q.type === 'boolean') {
      q.options = ["True", "False"];
      const correctBtns = this.dom.creatorOptionsContainer.querySelectorAll('.creator-option-correct-btn');
      q.answer = correctBtns[0].classList.contains('active') ? "True" : "False";
      
    } else if (q.type === 'blank') {
      q.options = [];
      const blankInp = this.dom.creatorOptionsContainer.querySelector('.creator-option-input');
      const val = blankInp ? blankInp.value.trim() : '';
      // Parse answers list comma separated
      q.answer = val.split(',').map(a => a.trim()).filter(a => a.length > 0);
    }
  }

  handleCreatorTypeChange(type) {
    const q = this.creatorQuestions[this.creatorActiveIndex];
    q.type = type;
    
    // Reset defaults based on type
    if (type === 'single') {
      q.options = ["Option 1", "Option 2", "Option 3", "Option 4"];
      q.answer = "Option 1";
    } else if (type === 'multi') {
      q.options = ["Option 1", "Option 2", "Option 3", "Option 4"];
      q.answer = ["Option 1"];
    } else if (type === 'boolean') {
      q.options = ["True", "False"];
      q.answer = "True";
    } else if (type === 'blank') {
      q.options = [];
      q.answer = ["Answer"];
    }

    this.renderCreatorOptions(q);
    this.renderCreatorSidebar();
  }

  renderCreatorOptions(q) {
    this.dom.creatorOptionsContainer.innerHTML = '';
    
    if (q.type === 'single' || q.type === 'multi') {
      this.dom.creatorOptionsGroup.classList.remove('hidden');
      this.dom.creatorAddOptBtn.style.display = 'inline-flex';

      q.options.forEach((opt, idx) => {
        this.renderOptionInputRow(q.type, opt, idx, q);
      });

    } else if (q.type === 'boolean') {
      this.dom.creatorOptionsGroup.classList.remove('hidden');
      this.dom.creatorAddOptBtn.style.display = 'none';

      // True Row
      const isTrueCorrect = (q.answer === "True");
      this.renderStaticBooleanRow("True", isTrueCorrect);

      // False Row
      const isFalseCorrect = (q.answer === "False");
      this.renderStaticBooleanRow("False", isFalseCorrect);

    } else if (q.type === 'blank') {
      this.dom.creatorOptionsGroup.classList.remove('hidden');
      this.dom.creatorAddOptBtn.style.display = 'none';

      const container = document.createElement('div');
      container.className = 'form-group';
      
      const label = document.createElement('label');
      label.className = 'creator-label';
      label.style.fontSize = '0.7rem';
      label.textContent = "Acceptable answers (separated by commas for alternates):";

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'creator-input creator-option-input';
      
      const valStr = Array.isArray(q.answer) ? q.answer.join(', ') : q.answer;
      input.value = valStr;
      
      container.appendChild(label);
      container.appendChild(input);
      this.dom.creatorOptionsContainer.appendChild(container);
    }
  }

  renderOptionInputRow(type, val, index, q) {
    const row = document.createElement('div');
    row.className = 'creator-option-row';

    // Correct indicator button
    const correctBtn = document.createElement('button');
    correctBtn.className = `creator-option-correct-btn ${type === 'single' ? 'radio' : ''}`;
    
    // Check if correct
    let isCorrect = false;
    if (type === 'single') {
      isCorrect = (val === q.answer);
    } else {
      isCorrect = Array.isArray(q.answer) && q.answer.includes(val);
    }

    if (isCorrect) correctBtn.classList.add('active');
    correctBtn.title = type === 'single' ? "Mark as single correct answer" : "Toggle correct checkbox";

    correctBtn.addEventListener('click', () => {
      this.audio.playClick();
      this.saveCurrentCreatorQuestion();
      
      if (type === 'single') {
        // Toggle off all others
        const btns = this.dom.creatorOptionsContainer.querySelectorAll('.creator-option-correct-btn');
        btns.forEach(b => b.classList.remove('active'));
        correctBtn.classList.add('active');
        q.answer = q.options[index];
      } else {
        // Multi toggle
        correctBtn.classList.toggle('active');
        const correctAnswers = [];
        const rows = this.dom.creatorOptionsContainer.querySelectorAll('.creator-option-row');
        rows.forEach((r, rIdx) => {
          const btn = r.querySelector('.creator-option-correct-btn');
          const inp = r.querySelector('.creator-option-input');
          if (btn.classList.contains('active') && inp.value.trim()) {
            correctAnswers.push(inp.value.trim());
          }
        });
        q.answer = correctAnswers;
      }
    });

    // Input Text field
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'creator-input creator-option-input';
    input.value = val;
    input.placeholder = `Option ${index + 1}`;
    input.addEventListener('change', () => {
      this.saveCurrentCreatorQuestion();
    });

    // Delete Option button
    const delBtn = document.createElement('button');
    delBtn.className = 'creator-option-delete';
    delBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;
    delBtn.title = 'Remove Option';
    delBtn.addEventListener('click', () => {
      this.audio.playSkip();
      this.saveCurrentCreatorQuestion();
      
      if (q.options.length <= 2) {
        alert("Choice questions must have at least 2 options.");
        return;
      }

      q.options.splice(index, 1);
      
      // Sanitise answers array
      if (type === 'single') {
        q.answer = q.options[0];
      } else {
        q.answer = q.answer.filter(ans => q.options.includes(ans));
      }

      this.renderCreatorOptions(q);
    });

    row.appendChild(correctBtn);
    row.appendChild(input);
    row.appendChild(delBtn);
    this.dom.creatorOptionsContainer.appendChild(row);
  }

  renderStaticBooleanRow(val, isCorrect) {
    const row = document.createElement('div');
    row.className = 'creator-option-row';

    const correctBtn = document.createElement('button');
    correctBtn.className = 'creator-option-correct-btn radio';
    if (isCorrect) correctBtn.classList.add('active');

    correctBtn.addEventListener('click', () => {
      this.audio.playClick();
      const btns = this.dom.creatorOptionsContainer.querySelectorAll('.creator-option-correct-btn');
      btns.forEach(b => b.classList.remove('active'));
      correctBtn.classList.add('active');
      
      const q = this.creatorQuestions[this.creatorActiveIndex];
      q.answer = val;
    });

    const label = document.createElement('span');
    label.className = 'option-text';
    label.textContent = val;
    label.style.fontWeight = '600';
    label.style.marginLeft = '8px';

    row.appendChild(correctBtn);
    row.appendChild(label);
    this.dom.creatorOptionsContainer.appendChild(row);
  }

  addCreatorOptionInput() {
    this.saveCurrentCreatorQuestion();
    const q = this.creatorQuestions[this.creatorActiveIndex];
    
    if (q.options.length >= 6) {
      alert("You can add a maximum of 6 options.");
      return;
    }

    q.options.push(`Option ${q.options.length + 1}`);
    this.renderCreatorOptions(q);
  }

  /* ==========================================================================
     Creator Validations
     ========================================================================== */
  validateCreatorQuestions() {
    this.saveCurrentCreatorQuestion();
    let errorMsg = "";

    try {
      this.creatorQuestions.forEach((q, idx) => {
        const qNum = idx + 1;
        if (!q.question.trim()) {
          throw new Error(`Question #${qNum} is missing the question text.`);
        }

        if (q.type === 'single') {
          // Check if correct answer is in options
          if (!q.options.includes(q.answer) || !q.answer) {
            throw new Error(`Question #${qNum} must select a correct option.`);
          }
          // Check for empty option text
          q.options.forEach((opt, optIdx) => {
            if (!opt.trim()) {
              throw new Error(`Question #${qNum} option #${optIdx + 1} cannot be blank.`);
            }
          });
        } else if (q.type === 'multi') {
          if (!Array.isArray(q.answer) || q.answer.length === 0) {
            throw new Error(`Question #${qNum} must have at least 1 correct answer checked.`);
          }
          q.options.forEach((opt, optIdx) => {
            if (!opt.trim()) {
              throw new Error(`Question #${qNum} option #${optIdx + 1} cannot be blank.`);
            }
          });
        } else if (q.type === 'blank') {
          if (!Array.isArray(q.answer) || q.answer.length === 0) {
            throw new Error(`Question #${qNum} must provide at least one correct fill-in answer.`);
          }
        }
      });
    } catch (e) {
      errorMsg = e.message;
    }

    if (errorMsg) {
      this.dom.creatorValidationError.textContent = errorMsg;
      this.dom.creatorValidationError.classList.remove('hidden');
      return false;
    }

    this.dom.creatorValidationError.classList.add('hidden');
    return true;
  }

  playCreatorQuiz() {
    if (!this.validateCreatorQuestions()) return;

    this.customQuizQuestions = this.creatorQuestions;
    this.customQuizTitle = this.dom.creatorQuizTitle.value.trim() || "Custom Quiz";
    
    this.dom.creatorModal.classList.add('hidden');
    this.startQuiz('custom');
  }

  shareCreatorQuiz() {
    if (!this.validateCreatorQuestions()) return;

    const title = this.dom.creatorQuizTitle.value.trim() || "Custom Quiz";
    const payload = {
      t: title,
      q: this.creatorQuestions
    };

    try {
      // Serialize & encode base64
      const json = JSON.stringify(payload);
      const base64 = btoa(unescape(encodeURIComponent(json)));
      
      // Form URL path
      const shareUrl = window.location.origin + window.location.pathname + '?quiz=' + base64;
      
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert(`Success! Share URL copied to clipboard for "${title}"!`);
      }).catch(err => {
        console.error('Failed to copy share link', err);
        // Fallback display in validation row
        this.dom.creatorValidationError.textContent = `Copy fallback URL: ${shareUrl}`;
        this.dom.creatorValidationError.classList.remove('hidden');
      });
    } catch (e) {
      alert("Error encoding quiz: " + e.message);
    }
  }

  /* ==========================================================================
     Helper Utilities
     ========================================================================== */
  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
}

// Initialise Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.quizApp = new QuizEngine();
});
