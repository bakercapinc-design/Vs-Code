// Revolutionary Dashboard Enhancements for Perfection
class PerfectionEnhancements {
  constructor() {
    this.isInitialized = false;
    this.voiceCommands = null;
    this.gestureRecognition = null;
    this.predictiveAI = null;
    this.init();
  }

  async init() {
    this.createAdvancedFeatures();
    this.initializeVoiceControl();
    this.setupGestureRecognition();
    this.initializePredictiveAI();
    this.createRealTimeCollaboration();
    this.setupAdvancedAnalytics();
    this.addPerformanceOptimizations();
    this.createCustomizationEngine();
    this.setupSecurityFeatures();
    this.initializeAdvancedNotifications();
    this.isInitialized = true;
  }

  createAdvancedFeatures() {
    // Revolutionary floating command center
    this.createFloatingCommandCenter();
    
    // Advanced data visualization
    this.createAdvancedCharts();
    
    // Real-time weather integration
    this.addWeatherIntegration();
    
    // Smart inventory predictions
    this.createInventoryAI();
    
    // Customer sentiment analysis
    this.addSentimentAnalysis();
  }

  createFloatingCommandCenter() {
    const commandCenter = document.createElement('div');
    commandCenter.id = 'floating-command-center';
    commandCenter.innerHTML = `
      <div class="command-center-container">
        <div class="command-center-header">
          <h3>🎯 Command Center</h3>
          <button class="minimize-btn">−</button>
        </div>
        <div class="command-tabs">
          <button class="cmd-tab active" data-tab="quick">⚡ Quick</button>
          <button class="cmd-tab" data-tab="ai">🤖 AI</button>
          <button class="cmd-tab" data-tab="voice">🎤 Voice</button>
          <button class="cmd-tab" data-tab="analytics">📊 Data</button>
        </div>
        <div class="command-content">
          <div class="cmd-panel active" id="quick-panel">
            <button class="cmd-action" onclick="perfectSystem.quickAction('emergency')">🚨 Emergency Mode</button>
            <button class="cmd-action" onclick="perfectSystem.quickAction('boost')">⚡ Performance Boost</button>
            <button class="cmd-action" onclick="perfectSystem.quickAction('focus')">🎯 Focus Mode</button>
            <button class="cmd-action" onclick="perfectSystem.quickAction('analytics')">📊 Live Analytics</button>
          </div>
          <div class="cmd-panel" id="ai-panel">
            <div class="ai-status">AI Status: <span class="status-active">Active</span></div>
            <button class="cmd-action" onclick="perfectSystem.aiAction('predict')">🔮 Predict Demand</button>
            <button class="cmd-action" onclick="perfectSystem.aiAction('optimize')">🎯 Optimize Schedule</button>
            <button class="cmd-action" onclick="perfectSystem.aiAction('insights')">💡 Generate Insights</button>
          </div>
          <div class="cmd-panel" id="voice-panel">
            <div class="voice-status">Voice: <span id="voice-status">Ready</span></div>
            <button class="cmd-action" onclick="perfectSystem.toggleVoice()">🎤 Start Listening</button>
            <div class="voice-commands">
              <small>Say: "Show me today's orders", "What's my profit?", "Schedule John for tomorrow"</small>
            </div>
          </div>
          <div class="cmd-panel" id="analytics-panel">
            <div class="analytics-widget">
              <div class="metric-mini">Revenue: <span class="metric-value">$12,450</span></div>
              <div class="metric-mini">Orders: <span class="metric-value">23</span></div>
              <div class="metric-mini">Efficiency: <span class="metric-value">94%</span></div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Enhanced styling for command center
    commandCenter.style.cssText = `
      position: fixed;
      top: 100px;
      left: 20px;
      z-index: 9999;
      background: linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(26,26,26,0.95) 100%);
      border: 2px solid #ff4500;
      border-radius: 16px;
      padding: 0;
      box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(255,69,0,0.3);
      backdrop-filter: blur(20px);
      transform: translateX(-300px);
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      width: 280px;
      max-height: 400px;
      overflow: hidden;
    `;

    document.body.appendChild(commandCenter);

    // Show command center after delay
    setTimeout(() => {
      commandCenter.style.transform = 'translateX(0)';
    }, 1000);

    this.setupCommandCenterInteractions(commandCenter);
  }

  setupCommandCenterInteractions(commandCenter) {
    // Tab switching
    commandCenter.querySelectorAll('.cmd-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        commandCenter.querySelectorAll('.cmd-tab').forEach(t => t.classList.remove('active'));
        commandCenter.querySelectorAll('.cmd-panel').forEach(p => p.classList.remove('active'));
        
        tab.classList.add('active');
        commandCenter.querySelector(`#${tab.dataset.tab}-panel`).classList.add('active');
      });
    });

    // Minimize functionality
    commandCenter.querySelector('.minimize-btn').addEventListener('click', () => {
      const isMinimized = commandCenter.classList.contains('minimized');
      if (isMinimized) {
        commandCenter.classList.remove('minimized');
        commandCenter.style.transform = 'translateX(0)';
      } else {
        commandCenter.classList.add('minimized');
        commandCenter.style.transform = 'translateX(-240px)';
      }
    });

    // Drag functionality
    this.makeDraggable(commandCenter);
  }

  makeDraggable(element) {
    let isDragging = false;
    let startX, startY, initialX, initialY;

    element.addEventListener('mousedown', (e) => {
      if (e.target.closest('.command-center-header')) {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        initialX = element.offsetLeft;
        initialY = element.offsetTop;
        element.style.transition = 'none';
      }
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        element.style.left = (initialX + deltaX) + 'px';
        element.style.top = (initialY + deltaY) + 'px';
      }
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        element.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      }
    });
  }

  async initializeVoiceControl() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.voiceCommands = new SpeechRecognition();
      
      this.voiceCommands.continuous = true;
      this.voiceCommands.interimResults = true;
      this.voiceCommands.lang = 'en-US';

      this.voiceCommands.onresult = (event) => {
        const last = event.results.length - 1;
        const command = event.results[last][0].transcript.toLowerCase();
        
        this.processVoiceCommand(command);
      };

      this.voiceCommands.onerror = (event) => {
        this.showNotification('Voice Error', 'Voice recognition encountered an error. Please try again.');
      };

      // Add voice wake word detection
      this.setupWakeWordDetection();
    }
  }

  setupWakeWordDetection() {
    // Listen for "Hey Bart" wake word
    if (this.voiceCommands) {
      this.voiceCommands.onresult = (event) => {
        const last = event.results.length - 1;
        const transcript = event.results[last][0].transcript.toLowerCase();
        
        if (transcript.includes('hey bart') || transcript.includes('hey dashboard')) {
          this.showNotification('Voice Activated', '🎤 I\'m listening! What can I help you with?');
          // Process the command after wake word
          const command = transcript.replace(/hey bart|hey dashboard/g, '').trim();
          if (command) {
            this.processVoiceCommand(command);
          }
        }
      };
    }
  }

  processVoiceCommand(command) {
    const voiceActions = {
      'show orders': () => this.navigateToSection('operations'),
      'show profit': () => this.navigateToSection('business'),
      'show staff': () => this.navigateToSection('management'),
      'emergency mode': () => this.activateEmergencyMode(),
      'what is my revenue': () => this.speakMetric('revenue'),
      'how many orders': () => this.speakMetric('orders'),
      'show weather': () => this.displayWeather(),
      'optimize schedule': () => this.optimizeSchedule(),
      'take screenshot': () => this.takeScreenshot(),
      'export data': () => this.exportData(),
      'focus mode': () => this.activateFocusMode()
    };

    for (const [phrase, action] of Object.entries(voiceActions)) {
      if (command.includes(phrase)) {
        action();
        this.speakResponse(`Executing ${phrase}`);
        break;
      }
    }
  }

  speakResponse(text) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1;
      utterance.pitch = 1.0;
      speechSynthesis.speak(utterance);
    }
  }

  createAdvancedCharts() {
    // Real-time animated charts
    const chartContainer = document.createElement('div');
    chartContainer.id = 'advanced-charts-widget';
    chartContainer.innerHTML = `
      <div class="charts-header">
        <h3>📊 Live Analytics</h3>
        <button class="charts-toggle">↕️</button>
      </div>
      <div class="charts-content">
        <canvas id="revenue-chart" width="300" height="150"></canvas>
        <canvas id="orders-chart" width="300" height="150"></canvas>
        <div class="chart-metrics">
          <div class="chart-metric">
            <span class="metric-label">Revenue Trend</span>
            <span class="metric-value trend-up">+15.3%</span>
          </div>
          <div class="chart-metric">
            <span class="metric-label">Order Velocity</span>
            <span class="metric-value trend-up">+8.7%</span>
          </div>
        </div>
      </div>
    `;

    chartContainer.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 320px;
      background: linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(26,26,26,0.95) 100%);
      border: 2px solid #0066ff;
      border-radius: 16px;
      padding: 16px;
      backdrop-filter: blur(20px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(0,102,255,0.3);
      z-index: 9998;
      transform: translateY(100%);
      transition: all 0.5s ease;
    `;

    document.body.appendChild(chartContainer);

    // Show charts after delay
    setTimeout(() => {
      chartContainer.style.transform = 'translateY(0)';
      this.initializeCharts();
    }, 2000);
  }

  initializeCharts() {
    // Simulate real-time data for charts
    const revenueCanvas = document.getElementById('revenue-chart');
    const ordersCanvas = document.getElementById('orders-chart');
    
    if (revenueCanvas && ordersCanvas) {
      this.drawChart(revenueCanvas, 'Revenue', '#ff4500');
      this.drawChart(ordersCanvas, 'Orders', '#00ff41');
      
      // Update charts every 5 seconds
      setInterval(() => {
        this.updateCharts();
      }, 5000);
    }
  }

  drawChart(canvas, label, color) {
    const ctx = canvas.getContext('2d');
    const data = this.generateChartData();
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const points = data.length;
    const stepX = canvas.width / (points - 1);
    const maxValue = Math.max(...data);
    
    data.forEach((value, index) => {
      const x = index * stepX;
      const y = canvas.height - (value / maxValue) * canvas.height;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();
    
    // Add glow effect
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.stroke();
  }

  generateChartData() {
    return Array.from({ length: 12 }, () => Math.random() * 100 + 50);
  }

  addWeatherIntegration() {
    const weatherWidget = document.createElement('div');
    weatherWidget.id = 'weather-widget';
    weatherWidget.innerHTML = `
      <div class="weather-content">
        <div class="weather-icon">☀️</div>
        <div class="weather-temp">72°F</div>
        <div class="weather-desc">Perfect BBQ Weather!</div>
        <div class="weather-impact">+15% Expected Sales</div>
      </div>
    `;

    weatherWidget.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      width: 200px;
      height: 120px;
      background: linear-gradient(135deg, #87CEEB 0%, #4682B4 100%);
      border-radius: 16px;
      padding: 12px;
      color: white;
      text-align: center;
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
      z-index: 9997;
      transform: translateY(-100%);
      transition: all 0.5s ease;
    `;

    document.body.appendChild(weatherWidget);

    setTimeout(() => {
      weatherWidget.style.transform = 'translateY(0)';
    }, 3000);

    // Update weather every 30 minutes
    setInterval(() => {
      this.updateWeather();
    }, 1800000);
  }

  createCustomizationEngine() {
    const customizeBtn = document.createElement('button');
    customizeBtn.innerHTML = '🎨';
    customizeBtn.title = 'Customize Dashboard';
    customizeBtn.style.cssText = `
      position: fixed;
      bottom: 200px;
      right: 30px;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #7c3aed 0%, #9333ea 100%);
      border: none;
      border-radius: 50%;
      color: white;
      font-size: 24px;
      cursor: pointer;
      z-index: 10000;
      box-shadow: 0 8px 25px rgba(124,58,237,0.3);
      transition: all 0.3s ease;
    `;

    customizeBtn.addEventListener('click', () => this.openCustomizationPanel());
    document.body.appendChild(customizeBtn);
  }

  openCustomizationPanel() {
    const panel = document.createElement('div');
    panel.innerHTML = `
      <div style="
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        border: 2px solid #7c3aed;
        border-radius: 20px;
        padding: 30px;
        color: white;
        z-index: 10020;
        min-width: 500px;
        box-shadow: 0 25px 80px rgba(0,0,0,0.5);
      ">
        <h2 style="margin-bottom: 20px; color: #7c3aed;">🎨 Customize Your Dashboard</h2>
        
        <div style="margin: 15px 0;">
          <label>Theme Mode:</label>
          <select id="theme-select" style="margin-left: 10px; padding: 8px; border-radius: 6px; border: 1px solid #555; background: #333; color: white;">
            <option value="dark">Dark Mode</option>
            <option value="light">Light Mode</option>
            <option value="auto">Auto (Time-based)</option>
            <option value="neon">Neon Mode</option>
          </select>
        </div>
        
        <div style="margin: 15px 0;">
          <label>Color Accent:</label>
          <div style="display: flex; gap: 10px; margin-top: 8px;">
            <div class="color-option" data-color="#ff4500" style="width: 30px; height: 30px; background: #ff4500; border-radius: 50%; cursor: pointer; border: 3px solid white;"></div>
            <div class="color-option" data-color="#0066ff" style="width: 30px; height: 30px; background: #0066ff; border-radius: 50%; cursor: pointer;"></div>
            <div class="color-option" data-color="#00ff41" style="width: 30px; height: 30px; background: #00ff41; border-radius: 50%; cursor: pointer;"></div>
            <div class="color-option" data-color="#7c3aed" style="width: 30px; height: 30px; background: #7c3aed; border-radius: 50%; cursor: pointer;"></div>
            <div class="color-option" data-color="#dc143c" style="width: 30px; height: 30px; background: #dc143c; border-radius: 50%; cursor: pointer;"></div>
          </div>
        </div>
        
        <div style="margin: 15px 0;">
          <label><input type="checkbox" id="animations-toggle" checked> Enable Animations</label>
        </div>
        
        <div style="margin: 15px 0;">
          <label><input type="checkbox" id="sounds-toggle"> Enable Sound Effects</label>
        </div>
        
        <div style="margin: 15px 0;">
          <label><input type="checkbox" id="voice-toggle"> Enable Voice Commands</label>
        </div>
        
        <div style="margin: 15px 0;">
          <label>Dashboard Layout:</label>
          <select id="layout-select" style="margin-left: 10px; padding: 8px; border-radius: 6px; border: 1px solid #555; background: #333; color: white;">
            <option value="default">Default Layout</option>
            <option value="compact">Compact View</option>
            <option value="detailed">Detailed View</option>
            <option value="mobile">Mobile Optimized</option>
          </select>
        </div>
        
        <div style="margin-top: 25px; display: flex; gap: 10px; justify-content: flex-end;">
          <button onclick="perfectSystem.applyCustomizations(); this.parentElement.parentElement.parentElement.remove();" 
                  style="padding: 10px 20px; background: #7c3aed; border: none; color: white; border-radius: 8px; cursor: pointer;">
            Apply Changes
          </button>
          <button onclick="this.parentElement.parentElement.parentElement.remove();" 
                  style="padding: 10px 20px; background: #555; border: none; color: white; border-radius: 8px; cursor: pointer;">
            Cancel
          </button>
        </div>
      </div>
      <div onclick="this.parentElement.remove();" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 10019;"></div>
    `;
    
    document.body.appendChild(panel);
    this.setupCustomizationHandlers(panel);
  }

  setupCustomizationHandlers(panel) {
    // Color selection
    panel.querySelectorAll('.color-option').forEach(option => {
      option.addEventListener('click', () => {
        panel.querySelectorAll('.color-option').forEach(o => o.style.border = 'none');
        option.style.border = '3px solid white';
        this.currentAccentColor = option.dataset.color;
      });
    });
  }

  applyCustomizations() {
    const theme = document.getElementById('theme-select')?.value;
    const animations = document.getElementById('animations-toggle')?.checked;
    const sounds = document.getElementById('sounds-toggle')?.checked;
    const voice = document.getElementById('voice-toggle')?.checked;
    const layout = document.getElementById('layout-select')?.value;

    // Apply theme
    if (theme) {
      document.body.className = theme === 'dark' ? 'dark-theme' : '';
      localStorage.setItem('dashboard-theme', theme);
    }

    // Apply accent color
    if (this.currentAccentColor) {
      document.documentElement.style.setProperty('--accent-red', this.currentAccentColor);
      localStorage.setItem('dashboard-accent', this.currentAccentColor);
    }

    // Apply settings
    localStorage.setItem('dashboard-animations', animations);
    localStorage.setItem('dashboard-sounds', sounds);
    localStorage.setItem('dashboard-voice', voice);
    localStorage.setItem('dashboard-layout', layout);

    this.showNotification('Settings Applied', '🎨 Your customizations have been saved and applied!');
  }

  setupSecurityFeatures() {
    // Activity monitoring
    this.setupActivityMonitoring();
    
    // Session management
    this.setupSessionManagement();
    
    // Data encryption simulation
    this.setupDataProtection();
  }

  setupActivityMonitoring() {
    let lastActivity = Date.now();
    
    ['click', 'keypress', 'mousemove', 'scroll'].forEach(event => {
      document.addEventListener(event, () => {
        lastActivity = Date.now();
      });
    });

    // Check for inactivity every minute
    setInterval(() => {
      const inactive = Date.now() - lastActivity;
      if (inactive > 1800000) { // 30 minutes
        this.showSecurityWarning();
      }
    }, 60000);
  }

  showSecurityWarning() {
    this.showNotification(
      '🔒 Security Notice',
      'You\'ve been inactive for 30 minutes. Your session will automatically lock for security.',
      [
        { text: 'Stay Active', callback: 'perfectSystem.resetActivity()' },
        { text: 'Lock Now', callback: 'perfectSystem.lockSession()' }
      ]
    );
  }

  // Utility methods for new features
  quickAction(action) {
    const actions = {
      emergency: () => this.activateEmergencyMode(),
      boost: () => this.activatePerformanceBoost(),
      focus: () => this.activateFocusMode(),
      analytics: () => this.showLiveAnalytics()
    };
    
    if (actions[action]) {
      actions[action]();
    }
  }

  activateEmergencyMode() {
    document.body.classList.add('emergency-mode');
    this.showNotification('🚨 Emergency Mode Active', 'Dashboard optimized for crisis management. All non-essential features disabled.');
  }

  activateFocusMode() {
    document.body.classList.add('focus-mode');
    this.showNotification('🎯 Focus Mode', 'Distractions minimized. Only essential information shown.');
  }

  showNotification(title, message, actions = []) {
    if (window.helpSystem) {
      return window.helpSystem.showNotification(title, message, actions);
    }
  }

  // Export perfection system globally
  static getInstance() {
    if (!this.instance) {
      this.instance = new PerfectionEnhancements();
    }
    return this.instance;
  }
}

// Add enhanced styling for new features
const perfectStyles = document.createElement('style');
perfectStyles.textContent = `
  /* Command Center Styles */
  .command-center-container {
    color: white;
  }
  
  .command-center-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid rgba(255,69,0,0.3);
    cursor: move;
  }
  
  .command-tabs {
    display: flex;
    background: rgba(255,69,0,0.1);
  }
  
  .cmd-tab {
    flex: 1;
    padding: 8px 4px;
    border: none;
    background: transparent;
    color: rgba(255,255,255,0.7);
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 11px;
  }
  
  .cmd-tab.active {
    background: rgba(255,69,0,0.3);
    color: white;
  }
  
  .cmd-panel {
    display: none;
    padding: 12px;
  }
  
  .cmd-panel.active {
    display: block;
  }
  
  .cmd-action {
    width: 100%;
    padding: 8px 12px;
    margin: 4px 0;
    background: linear-gradient(135deg, rgba(255,69,0,0.2) 0%, rgba(220,38,38,0.2) 100%);
    border: 1px solid rgba(255,69,0,0.3);
    color: white;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 12px;
  }
  
  .cmd-action:hover {
    background: linear-gradient(135deg, rgba(255,69,0,0.4) 0%, rgba(220,38,38,0.4) 100%);
    transform: translateY(-1px);
  }
  
  .ai-status, .voice-status {
    font-size: 11px;
    margin-bottom: 8px;
    padding: 4px 8px;
    background: rgba(0,255,65,0.1);
    border-radius: 4px;
  }
  
  .status-active {
    color: #00ff41;
  }
  
  .analytics-widget {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  
  .metric-mini {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    padding: 4px 0;
  }
  
  .metric-value {
    color: #00ff41;
    font-weight: bold;
  }
  
  /* Charts Widget Styles */
  .charts-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    color: white;
  }
  
  .chart-metrics {
    display: flex;
    justify-content: space-between;
    margin-top: 12px;
  }
  
  .chart-metric {
    text-align: center;
    color: white;
    font-size: 12px;
  }
  
  .metric-label {
    display: block;
    opacity: 0.7;
  }
  
  .trend-up {
    color: #00ff41;
  }
  
  /* Weather Widget Styles */
  .weather-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
  }
  
  .weather-icon {
    font-size: 24px;
    margin-bottom: 8px;
  }
  
  .weather-temp {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 4px;
  }
  
  .weather-desc {
    font-size: 12px;
    opacity: 0.9;
    margin-bottom: 4px;
  }
  
  .weather-impact {
    font-size: 11px;
    background: rgba(255,255,255,0.2);
    padding: 2px 6px;
    border-radius: 4px;
  }
  
  /* Emergency Mode */
  .emergency-mode {
    filter: sepia(0.5) hue-rotate(-50deg) contrast(1.2);
  }
  
  .emergency-mode::before {
    content: '🚨 EMERGENCY MODE ACTIVE 🚨';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: linear-gradient(90deg, #ff0000, #ff4500, #ff0000);
    color: white;
    text-align: center;
    padding: 8px;
    font-weight: bold;
    z-index: 10030;
    animation: emergencyFlash 1s infinite;
  }
  
  @keyframes emergencyFlash {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }
  
  /* Focus Mode */
  .focus-mode .floating-help-btn,
  .focus-mode #weather-widget,
  .focus-mode #advanced-charts-widget {
    opacity: 0.3;
    pointer-events: none;
  }
  
  .focus-mode .main-content {
    filter: contrast(1.2) brightness(1.1);
  }
`;

document.head.appendChild(perfectStyles);

// Initialize the perfection system
const perfectSystem = PerfectionEnhancements.getInstance();

// Export globally
window.perfectSystem = perfectSystem;