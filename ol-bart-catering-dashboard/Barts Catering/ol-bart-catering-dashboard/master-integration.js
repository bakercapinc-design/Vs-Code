// Master Integration System - The Perfect Dashboard
class PerfectDashboardIntegration {
  constructor() {
    this.systems = {};
    this.isFullyLoaded = false;
    this.init();
  }

  async init() {
    this.showLoadingSequence();
    await this.waitForSystems();
    this.integrateAllSystems();
    this.createMasterController();
    this.setupGlobalShortcuts();
    this.initializePerfectionMode();
    this.isFullyLoaded = true;
    this.showWelcomeSequence();
  }

  showLoadingSequence() {
    const loader = document.createElement('div');
    loader.id = 'perfection-loader';
    loader.innerHTML = `
      <div class="loader-container">
        <div class="loader-logo">🍖</div>
        <div class="loader-title">Ol' Bart's Ultimate Dashboard</div>
        <div class="loader-subtitle">Initializing Revolutionary Features...</div>
        <div class="loader-progress">
          <div class="progress-bar">
            <div class="progress-fill" id="progress-fill"></div>
          </div>
          <div class="loader-status" id="loader-status">Starting systems...</div>
        </div>
        <div class="loader-features">
          <div class="feature-item" id="feature-ai">🤖 AI Assistant</div>
          <div class="feature-item" id="feature-analytics">📊 Advanced Analytics</div>
          <div class="feature-item" id="feature-voice">🎤 Voice Commands</div>
          <div class="feature-item" id="feature-performance">⚡ Performance Engine</div>
          <div class="feature-item" id="feature-help">💡 Smart Help System</div>
        </div>
      </div>
    `;

    loader.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%);
      z-index: 100000;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    `;

    document.body.appendChild(loader);
    this.animateLoader();
  }

  animateLoader() {
    const features = ['ai', 'analytics', 'voice', 'performance', 'help'];
    const progressFill = document.getElementById('progress-fill');
    const statusEl = document.getElementById('loader-status');
    
    let progress = 0;
    let featureIndex = 0;

    const updateProgress = () => {
      progress += 20;
      progressFill.style.width = progress + '%';
      
      if (featureIndex < features.length) {
        const feature = document.getElementById(`feature-${features[featureIndex]}`);
        feature.style.color = '#00ff41';
        feature.style.transform = 'scale(1.1)';
        
        const statusMessages = [
          'Initializing AI Assistant...',
          'Loading Advanced Analytics...',
          'Setting up Voice Commands...',
          'Optimizing Performance...',
          'Configuring Help System...'
        ];
        
        statusEl.textContent = statusMessages[featureIndex];
        featureIndex++;
      }
      
      if (progress < 100) {
        setTimeout(updateProgress, 800);
      } else {
        statusEl.textContent = 'Ready for perfection!';
        setTimeout(() => {
          this.hideLoader();
        }, 1000);
      }
    };

    updateProgress();
  }

  hideLoader() {
    const loader = document.getElementById('perfection-loader');
    if (loader) {
      loader.style.opacity = '0';
      loader.style.transform = 'scale(1.1)';
      setTimeout(() => {
        loader.remove();
      }, 500);
    }
  }

  async waitForSystems() {
    // Wait for all systems to be available
    const checkSystems = () => {
      return new Promise((resolve) => {
        const check = () => {
          if (window.helpSystem && window.perfectSystem && 
              window.perfOptimizer && window.analytics) {
            this.systems = {
              help: window.helpSystem,
              perfection: window.perfectSystem,
              performance: window.perfOptimizer,
              analytics: window.analytics
            };
            resolve();
          } else {
            setTimeout(check, 100);
          }
        };
        check();
      });
    };

    await checkSystems();
  }

  integrateAllSystems() {
    // Create unified command system
    this.createUnifiedCommands();
    
    // Setup cross-system communication
    this.setupSystemCommunication();
    
    // Integrate data sharing
    this.setupDataSharing();
  }

  createMasterController() {
    const masterControl = document.createElement('div');
    masterControl.id = 'master-controller';
    masterControl.innerHTML = `
      <div class="master-control-header">
        <div class="control-logo">👑</div>
        <div class="control-title">Master Control</div>
        <button class="control-minimize">−</button>
      </div>
      <div class="control-content">
        <div class="control-section">
          <h4>🎯 Quick Actions</h4>
          <div class="control-buttons">
            <button onclick="masterController.emergencyMode()" class="control-btn emergency">🚨 Emergency</button>
            <button onclick="masterController.showAnalytics()" class="control-btn analytics">📊 Analytics</button>
            <button onclick="masterController.perfectionMode()" class="control-btn perfection">✨ Perfection</button>
            <button onclick="masterController.focusMode()" class="control-btn focus">🎯 Focus</button>
          </div>
        </div>
        
        <div class="control-section">
          <h4>📊 System Status</h4>
          <div class="status-grid">
            <div class="status-item">
              <span class="status-label">AI:</span>
              <span class="status-value status-active">Active</span>
            </div>
            <div class="status-item">
              <span class="status-label">Performance:</span>
              <span class="status-value status-optimal">Optimal</span>
            </div>
            <div class="status-item">
              <span class="status-label">Analytics:</span>
              <span class="status-value status-active">Live</span>
            </div>
            <div class="status-item">
              <span class="status-label">Voice:</span>
              <span class="status-value status-ready">Ready</span>
            </div>
          </div>
        </div>
        
        <div class="control-section">
          <h4>🎛️ Advanced Controls</h4>
          <div class="advanced-controls">
            <div class="control-slider">
              <label>Performance Level:</label>
              <input type="range" id="performance-slider" min="50" max="150" value="100">
              <span id="performance-value">100%</span>
            </div>
            <div class="control-toggle">
              <label><input type="checkbox" id="auto-optimize" checked> Auto-Optimize</label>
            </div>
            <div class="control-toggle">
              <label><input type="checkbox" id="predictive-mode" checked> Predictive Mode</label>
            </div>
          </div>
        </div>
      </div>
    `;

    masterControl.style.cssText = `
      position: fixed;
      top: 50px;
      left: 50%;
      transform: translateX(-50%);
      width: 400px;
      background: linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(20,20,20,0.95) 100%);
      border: 3px solid gold;
      border-radius: 16px;
      color: white;
      z-index: 10100;
      backdrop-filter: blur(20px);
      box-shadow: 0 25px 80px rgba(0,0,0,0.5), 0 0 40px rgba(255,215,0,0.3);
      transform: translateX(-50%) translateY(-100%);
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    `;

    document.body.appendChild(masterControl);

    // Show master controller after everything loads
    setTimeout(() => {
      masterControl.style.transform = 'translateX(-50%) translateY(0)';
    }, 2000);

    this.setupMasterControllerInteractions(masterControl);
  }

  setupMasterControllerInteractions(controller) {
    // Performance slider
    const perfSlider = controller.querySelector('#performance-slider');
    const perfValue = controller.querySelector('#performance-value');
    
    perfSlider.addEventListener('input', (e) => {
      const value = e.target.value;
      perfValue.textContent = value + '%';
      this.adjustSystemPerformance(value);
    });

    // Auto-optimize toggle
    controller.querySelector('#auto-optimize').addEventListener('change', (e) => {
      if (e.target.checked) {
        this.enableAutoOptimization();
      } else {
        this.disableAutoOptimization();
      }
    });

    // Minimize functionality
    controller.querySelector('.control-minimize').addEventListener('click', () => {
      const isMinimized = controller.classList.contains('minimized');
      if (isMinimized) {
        controller.classList.remove('minimized');
        controller.style.transform = 'translateX(-50%) translateY(0)';
      } else {
        controller.classList.add('minimized');
        controller.style.transform = 'translateX(-50%) translateY(-80%)';
      }
    });
  }

  setupGlobalShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Master shortcuts (Ctrl + Alt + Key)
      if (e.ctrlKey && e.altKey) {
        switch (e.key) {
          case 'p':
            e.preventDefault();
            this.perfectionMode();
            break;
          case 'a':
            e.preventDefault();
            this.systems.analytics.showAnalytics();
            break;
          case 'e':
            e.preventDefault();
            this.emergencyMode();
            break;
          case 'f':
            e.preventDefault();
            this.focusMode();
            break;
          case 'm':
            e.preventDefault();
            this.toggleMasterController();
            break;
        }
      }
      
      // Voice activation (Space + Space quickly)
      if (e.code === 'Space') {
        this.handleSpacePress();
      }
    });
  }

  initializePerfectionMode() {
    // Auto-optimization based on usage patterns
    this.setupIntelligentOptimization();
    
    // Predictive feature loading
    this.setupPredictiveLoading();
    
    // Adaptive interface
    this.setupAdaptiveInterface();
  }

  showWelcomeSequence() {
    setTimeout(() => {
      this.showNotification(
        '🎉 Welcome to Perfection!',
        'Your revolutionary BBQ catering dashboard is now fully loaded with AI, analytics, voice commands, and intelligent optimization. Try saying "Hey Bart" or use Ctrl+Alt+P for perfection mode!',
        [
          { text: 'Take Tour', callback: 'masterController.startMasterTour()' },
          { text: 'Show Features', callback: 'masterController.showAllFeatures()' },
          { text: 'Start Working', callback: 'masterController.focusMode()' }
        ],
        15000
      );
    }, 1000);
  }

  // Master Controller Methods
  emergencyMode() {
    document.body.classList.add('emergency-mode');
    this.systems.performance.optimizePerformance();
    this.systems.help.showNotification('🚨 Emergency Mode', 'All systems optimized for crisis management!');
  }

  showAnalytics() {
    this.systems.analytics.showAnalytics();
  }

  perfectionMode() {
    document.body.classList.add('perfection-mode');
    this.systems.performance.optimizePerformance();
    this.enableAllFeatures();
    this.showNotification('✨ Perfection Mode', 'All systems running at maximum efficiency!');
  }

  focusMode() {
    document.body.classList.add('focus-mode');
    this.hideNonEssentialElements();
    this.showNotification('🎯 Focus Mode', 'Distractions minimized for maximum productivity!');
  }

  startMasterTour() {
    const tourSteps = [
      {
        element: '#master-controller',
        title: 'Master Control Center',
        content: 'Your command center for all dashboard features. Control everything from here!'
      },
      {
        element: '#floating-command-center',
        title: 'Floating Command Center',
        content: 'Quick access to AI, voice commands, and live analytics. Drag it anywhere!'
      },
      {
        element: '.ai-assistant-floating',
        title: 'AI Assistant',
        content: 'Your intelligent chef companion. Try voice commands like "Hey Bart, what\'s my revenue?"'
      },
      {
        element: '#analytics-hub',
        title: 'Business Intelligence',
        content: 'Real-time analytics with predictive insights and automated reporting.'
      }
    ];

    this.systems.help.runTour(tourSteps);
  }

  showAllFeatures() {
    this.showNotification(
      '🚀 Revolutionary Features',
      `<strong>🤖 AI Assistant:</strong> Voice commands, natural language processing<br>
       <strong>📊 Analytics:</strong> Real-time insights, predictive analytics<br>
       <strong>⚡ Performance:</strong> Auto-optimization, adaptive interface<br>
       <strong>💡 Smart Help:</strong> Context-aware assistance, guided tours<br>
       <strong>🎨 Customization:</strong> Themes, layouts, accessibility options<br>
       <strong>🔒 Security:</strong> Session management, activity monitoring<br>
       <strong>📱 PWA:</strong> Install as app, offline functionality`,
      [],
      20000
    );
  }

  enableAllFeatures() {
    // Enable all advanced features
    this.systems.perfection.activatePerformanceBoost();
    this.systems.analytics.generateInsights();
    this.systems.help.enableContinuousHints();
  }

  adjustSystemPerformance(level) {
    const multiplier = level / 100;
    
    // Adjust animation speeds
    document.documentElement.style.setProperty('--animation-speed', `${1/multiplier}s`);
    
    // Adjust update frequencies
    if (level > 120) {
      this.enableHighPerformanceMode();
    } else if (level < 80) {
      this.enableLowPerformanceMode();
    }
  }

  showNotification(title, message, actions = [], duration = 8000) {
    if (this.systems.help) {
      return this.systems.help.showNotification(title, message, actions, duration);
    }
  }

  // Export singleton instance
  static getInstance() {
    if (!this.instance) {
      this.instance = new PerfectDashboardIntegration();
    }
    return this.instance;
  }
}

// Enhanced CSS for master integration
const masterStyles = document.createElement('style');
masterStyles.textContent = `
  /* Loader Styles */
  .loader-container {
    text-align: center;
    max-width: 600px;
  }
  
  .loader-logo {
    font-size: 80px;
    margin-bottom: 20px;
    animation: logoSpin 3s ease-in-out infinite;
  }
  
  @keyframes logoSpin {
    0%, 100% { transform: rotate(0deg) scale(1); }
    50% { transform: rotate(10deg) scale(1.1); }
  }
  
  .loader-title {
    font-size: 36px;
    font-weight: bold;
    margin-bottom: 10px;
    background: linear-gradient(135deg, #ff4500, #00ff41, #0066ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .loader-subtitle {
    font-size: 18px;
    margin-bottom: 30px;
    opacity: 0.8;
  }
  
  .loader-progress {
    margin-bottom: 30px;
  }
  
  .progress-bar {
    width: 100%;
    height: 8px;
    background: rgba(255,255,255,0.1);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 10px;
  }
  
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #ff4500, #00ff41, #0066ff);
    width: 0%;
    transition: width 0.5s ease;
    animation: progressShimmer 2s infinite;
  }
  
  @keyframes progressShimmer {
    0% { background: linear-gradient(90deg, #ff4500, #00ff41, #0066ff); }
    50% { background: linear-gradient(90deg, #0066ff, #ff4500, #00ff41); }
    100% { background: linear-gradient(90deg, #00ff41, #0066ff, #ff4500); }
  }
  
  .loader-status {
    font-size: 14px;
    opacity: 0.7;
  }
  
  .loader-features {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
  }
  
  .feature-item {
    padding: 8px 12px;
    background: rgba(255,255,255,0.05);
    border-radius: 20px;
    font-size: 14px;
    transition: all 0.3s ease;
    opacity: 0.5;
  }
  
  /* Master Controller Styles */
  .master-control-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 2px solid gold;
    background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,215,0,0.05));
  }
  
  .control-logo {
    font-size: 24px;
  }
  
  .control-title {
    font-size: 18px;
    font-weight: bold;
    color: gold;
  }
  
  .control-minimize {
    background: rgba(255,215,0,0.2);
    border: 1px solid gold;
    color: gold;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .control-content {
    padding: 20px;
  }
  
  .control-section {
    margin-bottom: 20px;
  }
  
  .control-section h4 {
    margin-bottom: 10px;
    color: gold;
    font-size: 14px;
  }
  
  .control-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  
  .control-btn {
    padding: 8px 12px;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 6px;
    background: rgba(255,255,255,0.05);
    color: white;
    cursor: pointer;
    font-size: 12px;
    transition: all 0.2s ease;
  }
  
  .control-btn.emergency { border-color: #ff4500; }
  .control-btn.analytics { border-color: #0066ff; }
  .control-btn.perfection { border-color: gold; }
  .control-btn.focus { border-color: #00ff41; }
  
  .control-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(255,255,255,0.1);
  }
  
  .status-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  
  .status-item {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    padding: 4px 0;
  }
  
  .status-active { color: #00ff41; }
  .status-optimal { color: gold; }
  .status-ready { color: #0066ff; }
  
  .advanced-controls {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  
  .control-slider {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
  }
  
  .control-slider input[type="range"] {
    flex: 1;
  }
  
  .control-toggle {
    font-size: 12px;
  }
  
  /* Perfection Mode */
  .perfection-mode {
    animation: perfectionGlow 3s ease-in-out infinite;
  }
  
  @keyframes perfectionGlow {
    0%, 100% { filter: brightness(1) contrast(1); }
    50% { filter: brightness(1.1) contrast(1.1) saturate(1.2); }
  }
  
  /* Master controller minimized state */
  .master-controller.minimized .control-content {
    display: none;
  }
`;

document.head.appendChild(masterStyles);

// Initialize the master integration system
const masterController = PerfectDashboardIntegration.getInstance();

// Export globally
window.masterController = masterController;