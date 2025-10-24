// Comprehensive Workflow Enhancement System
class WorkflowEnhancer {
  constructor() {
    this.activeWorkflow = null;
    this.workflowSteps = {};
    this.currentStep = 0;
    this.init();
  }

  init() {
    this.createWorkflowOverlay();
    this.enhanceAllSections();
    this.createWorkflowTours();
    this.setupKeyboardNavigation();
    this.createReadabilityControls();
  }

  createWorkflowOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'workflow-overlay';
    overlay.innerHTML = `
      <div class="workflow-guide-panel">
        <div class="guide-header">
          <h3>🧭 Workflow Guide</h3>
          <div class="guide-controls">
            <button class="guide-btn" onclick="workflowEnhancer.prevStep()" id="prev-step" disabled>← Previous</button>
            <span class="step-counter" id="step-counter">Step 1 of 5</span>
            <button class="guide-btn primary" onclick="workflowEnhancer.nextStep()" id="next-step">Next →</button>
          </div>
          <button class="close-guide" onclick="workflowEnhancer.hideGuide()">×</button>
        </div>
        
        <div class="guide-content">
          <div class="current-step-info">
            <div class="step-icon" id="step-icon">🎯</div>
            <div class="step-details">
              <h4 id="step-title">Getting Started</h4>
              <p id="step-description">Let's walk through your BBQ catering workflow step by step.</p>
              <div class="step-tips" id="step-tips">
                <strong>💡 Pro Tip:</strong> Use keyboard shortcuts (← →) to navigate steps quickly.
              </div>
            </div>
          </div>
          
          <div class="guide-actions">
            <button class="action-btn" onclick="workflowEnhancer.skipToSection('operations')">Skip to Operations</button>
            <button class="action-btn" onclick="workflowEnhancer.skipToSection('management')">Skip to Management</button>
            <button class="action-btn" onclick="workflowEnhancer.skipToSection('business')">Skip to Business</button>
          </div>
        </div>
        
        <div class="workflow-minimap">
          <div class="minimap-step completed" data-step="0">Start</div>
          <div class="minimap-step active" data-step="1">Setup</div>
          <div class="minimap-step" data-step="2">Plan</div>
          <div class="minimap-step" data-step="3">Execute</div>
          <div class="minimap-step" data-step="4">Complete</div>
        </div>
      </div>
    `;

    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
      z-index: 10000;
      display: none;
      align-items: center;
      justify-content: center;
    `;

    document.body.appendChild(overlay);
    this.setupOverlayStyles();
  }

  setupOverlayStyles() {
    const overlayStyles = document.createElement('style');
    overlayStyles.textContent = `
      .workflow-guide-panel {
        background: linear-gradient(135deg, rgba(0,0,0,0.95), rgba(30,30,30,0.95));
        border: 3px solid gold;
        border-radius: 20px;
        width: 90%;
        max-width: 800px;
        color: white;
        overflow: hidden;
        box-shadow: 0 25px 80px rgba(0,0,0,0.8);
        animation: slideInGuide 0.5s ease-out;
      }
      
      @keyframes slideInGuide {
        from {
          opacity: 0;
          transform: translateY(-50px) scale(0.9);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      
      .guide-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 24px 32px;
        background: linear-gradient(135deg, rgba(255,69,0,0.2), rgba(255,215,0,0.1));
        border-bottom: 2px solid gold;
      }
      
      .guide-header h3 {
        margin: 0;
        color: gold;
        font-size: 24px;
      }
      
      .guide-controls {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      
      .guide-btn {
        padding: 8px 16px;
        border: 2px solid rgba(255,215,0,0.5);
        border-radius: 8px;
        background: transparent;
        color: gold;
        cursor: pointer;
        transition: all 0.2s ease;
        font-size: 14px;
      }
      
      .guide-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      
      .guide-btn.primary {
        background: linear-gradient(135deg, #ff4500, #ffd700);
        color: white;
        border-color: transparent;
      }
      
      .guide-btn:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(255,215,0,0.3);
      }
      
      .step-counter {
        font-size: 14px;
        color: rgba(255,255,255,0.8);
        min-width: 80px;
        text-align: center;
      }
      
      .close-guide {
        background: rgba(255,0,0,0.2);
        border: 2px solid #ff4500;
        color: #ff4500;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        font-size: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .guide-content {
        padding: 32px;
      }
      
      .current-step-info {
        display: flex;
        gap: 20px;
        margin-bottom: 24px;
      }
      
      .step-icon {
        font-size: 48px;
        flex-shrink: 0;
      }
      
      .step-details {
        flex: 1;
      }
      
      .step-details h4 {
        margin: 0 0 8px 0;
        font-size: 20px;
        color: gold;
      }
      
      .step-details p {
        margin: 0 0 16px 0;
        line-height: 1.5;
        color: rgba(255,255,255,0.8);
      }
      
      .step-tips {
        padding: 12px 16px;
        background: rgba(0,255,65,0.1);
        border: 1px solid rgba(0,255,65,0.3);
        border-radius: 8px;
        font-size: 14px;
      }
      
      .guide-actions {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }
      
      .action-btn {
        padding: 10px 16px;
        background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.3);
        border-radius: 8px;
        color: white;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s ease;
      }
      
      .action-btn:hover {
        background: rgba(255,215,0,0.2);
        border-color: gold;
        transform: translateY(-1px);
      }
      
      .workflow-minimap {
        display: flex;
        justify-content: center;
        padding: 20px;
        background: rgba(0,0,0,0.5);
        border-top: 1px solid rgba(255,215,0,0.2);
        gap: 8px;
      }
      
      .minimap-step {
        padding: 8px 12px;
        border-radius: 20px;
        font-size: 12px;
        background: rgba(255,255,255,0.1);
        color: rgba(255,255,255,0.6);
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .minimap-step.completed {
        background: linear-gradient(135deg, #00ff41, #0066ff);
        color: white;
      }
      
      .minimap-step.active {
        background: linear-gradient(135deg, #ff4500, #ffd700);
        color: white;
        animation: pulseActive 2s ease-in-out infinite;
      }
      
      @keyframes pulseActive {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
      }
      
      .minimap-step:hover {
        transform: translateY(-2px);
      }
    `;
    
    document.head.appendChild(overlayStyles);
  }

  enhanceAllSections() {
    // Add visual workflow indicators to all major sections
    const sections = document.querySelectorAll('section, .dashboard-section, .page');
    
    sections.forEach((section, index) => {
      if (!section.querySelector('.workflow-indicator')) {
        this.addWorkflowIndicator(section, index);
      }
    });

    // Enhance navigation elements
    this.enhanceNavigation();
    
    // Add progress tracking
    this.addProgressTracking();
  }

  addWorkflowIndicator(section, index) {
    const indicator = document.createElement('div');
    indicator.className = 'workflow-indicator';
    indicator.innerHTML = `
      <div class="indicator-number">${index + 1}</div>
      <div class="indicator-line"></div>
    `;
    
    indicator.style.cssText = `
      position: absolute;
      left: -30px;
      top: 20px;
      z-index: 5;
    `;

    const indicatorStyles = `
      .workflow-indicator {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      
      .indicator-number {
        width: 30px;
        height: 30px;
        background: linear-gradient(135deg, #ff4500, #ffd700);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 14px;
        box-shadow: 0 2px 8px rgba(255,69,0,0.4);
      }
      
      .indicator-line {
        width: 2px;
        height: 60px;
        background: linear-gradient(180deg, rgba(255,69,0,0.5), transparent);
        margin-top: 5px;
      }
    `;

    if (!document.getElementById('indicator-styles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'indicator-styles';
      styleSheet.textContent = indicatorStyles;
      document.head.appendChild(styleSheet);
    }

    if (section.style.position !== 'absolute' && section.style.position !== 'fixed') {
      section.style.position = 'relative';
    }
    
    section.appendChild(indicator);
  }

  enhanceNavigation() {
    // Add breadcrumbs to navigation
    const nav = document.querySelector('.dashboard-nav') || document.querySelector('nav');
    
    if (nav && !nav.querySelector('.nav-breadcrumbs')) {
      const breadcrumbs = document.createElement('div');
      breadcrumbs.className = 'nav-breadcrumbs';
      breadcrumbs.innerHTML = `
        <div class="breadcrumb-item active">
          <span class="breadcrumb-icon">🏠</span>
          <span class="breadcrumb-text">Dashboard</span>
        </div>
        <div class="breadcrumb-separator">›</div>
        <div class="breadcrumb-item">
          <span class="breadcrumb-icon">🔥</span>
          <span class="breadcrumb-text">Operations</span>
        </div>
      `;
      
      breadcrumbs.style.cssText = `
        display: flex;
        align-items: center;
        padding: 12px 20px;
        background: rgba(0,0,0,0.3);
        border-radius: 8px;
        margin: 10px 0;
        gap: 8px;
      `;

      nav.insertBefore(breadcrumbs, nav.firstChild);
    }
  }

  addProgressTracking() {
    // Add overall progress tracker
    const progressTracker = document.createElement('div');
    progressTracker.id = 'workflow-progress-tracker';
    progressTracker.innerHTML = `
      <div class="progress-header">
        <span class="progress-title">🎯 Workflow Progress</span>
        <span class="progress-percentage">25%</span>
      </div>
      <div class="progress-bar-container">
        <div class="progress-bar-fill" style="width: 25%"></div>
      </div>
      <div class="progress-tasks">
        <div class="task-item completed">✓ Dashboard Setup</div>
        <div class="task-item active">📊 Data Collection</div>
        <div class="task-item pending">🎪 Event Planning</div>
        <div class="task-item pending">💰 Cost Calculation</div>
      </div>
    `;
    
    progressTracker.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      width: 300px;
      background: linear-gradient(135deg, rgba(0,0,0,0.95), rgba(25,25,25,0.95));
      border: 2px solid rgba(255,215,0,0.6);
      border-radius: 12px;
      padding: 16px;
      color: white;
      z-index: 9000;
      backdrop-filter: blur(20px);
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
    `;

    document.body.appendChild(progressTracker);
    this.setupProgressStyles();
  }

  setupProgressStyles() {
    const progressStyles = document.createElement('style');
    progressStyles.textContent = `
      .progress-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }
      
      .progress-title {
        font-size: 14px;
        font-weight: bold;
      }
      
      .progress-percentage {
        font-size: 14px;
        color: gold;
        font-weight: bold;
      }
      
      .progress-bar-container {
        width: 100%;
        height: 8px;
        background: rgba(255,255,255,0.1);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 12px;
      }
      
      .progress-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #ff4500, #ffd700);
        border-radius: 4px;
        transition: width 0.5s ease;
      }
      
      .progress-tasks {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      
      .task-item {
        font-size: 12px;
        padding: 4px 8px;
        border-radius: 4px;
        transition: all 0.2s ease;
      }
      
      .task-item.completed {
        background: rgba(0,255,65,0.2);
        color: #00ff41;
      }
      
      .task-item.active {
        background: rgba(255,69,0,0.2);
        color: #ff4500;
        border-left: 3px solid #ff4500;
      }
      
      .task-item.pending {
        background: rgba(255,255,255,0.05);
        color: rgba(255,255,255,0.6);
      }
      
      @media (max-width: 768px) {
        #workflow-progress-tracker {
          bottom: 10px;
          left: 10px;
          right: 10px;
          width: auto;
        }
      }
    `;
    
    document.head.appendChild(progressStyles);
  }

  createWorkflowTours() {
    this.workflowSteps = {
      'operations': [
        {
          title: "Operations Dashboard",
          description: "Your command center for daily BBQ operations. Monitor orders, track inventory, and manage staff.",
          icon: "🔥",
          tips: "Check the live metrics first thing each morning to plan your day."
        },
        {
          title: "Customer Questionnaire",
          description: "Collect detailed customer requirements to provide accurate quotes and exceptional service.",
          icon: "📋",
          tips: "The AI will automatically suggest menu items based on customer preferences."
        },
        {
          title: "Real-Time Metrics",
          description: "Monitor your business performance with live data updates every 30 seconds.",
          icon: "📊",
          tips: "Watch for the profit margin - the AI optimizes this automatically."
        }
      ],
      'management': [
        {
          title: "Staff Management",
          description: "Schedule staff, assign roles, and track performance across all events.",
          icon: "👥",
          tips: "Use the AI recommendations for optimal staff allocation."
        },
        {
          title: "Inventory Control",
          description: "Track ingredients, manage suppliers, and prevent stockouts.",
          icon: "📦",
          tips: "Set up automatic reorder points to never run out of key ingredients."
        }
      ],
      'business': [
        {
          title: "Business Analytics",
          description: "Deep dive into your business performance with advanced analytics and insights.",
          icon: "💼",
          tips: "Review weekly trends to identify growth opportunities."
        },
        {
          title: "Financial Management",
          description: "Track expenses, profits, and cash flow for better financial control.",
          icon: "💰",
          tips: "The cost calculator includes hidden costs like fuel and labor."
        }
      ]
    };
  }

  createReadabilityControls() {
    const controls = document.createElement('div');
    controls.id = 'readability-controls';
    controls.innerHTML = `
      <button class="readability-btn" onclick="workflowEnhancer.increaseFontSize()" title="Increase Font Size">A+</button>
      <button class="readability-btn" onclick="workflowEnhancer.decreaseFontSize()" title="Decrease Font Size">A-</button>
      <button class="readability-btn" onclick="workflowEnhancer.toggleHighContrast()" title="Toggle High Contrast">🌓</button>
      <button class="readability-btn" onclick="workflowEnhancer.showWorkflowGuide()" title="Show Workflow Guide">📚</button>
    `;
    
    controls.style.cssText = `
      position: fixed;
      top: 20px;
      left: 20px;
      display: flex;
      gap: 8px;
      z-index: 9500;
    `;
    
    document.body.appendChild(controls);
    
    const controlStyles = document.createElement('style');
    controlStyles.textContent = `
      .readability-btn {
        width: 40px;
        height: 40px;
        background: rgba(0,0,0,0.8);
        border: 2px solid rgba(255,215,0,0.6);
        border-radius: 50%;
        color: gold;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        transition: all 0.2s ease;
        backdrop-filter: blur(10px);
      }
      
      .readability-btn:hover {
        background: rgba(255,215,0,0.2);
        transform: scale(1.1);
      }
    `;
    
    document.head.appendChild(controlStyles);
  }

  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (e.altKey) {
        switch (e.key) {
          case 'ArrowLeft':
            e.preventDefault();
            this.prevStep();
            break;
          case 'ArrowRight':
            e.preventDefault();
            this.nextStep();
            break;
          case 'g':
            e.preventDefault();
            this.showWorkflowGuide();
            break;
          case 'h':
            e.preventDefault();
            this.showHelp();
            break;
        }
      }
    });
  }

  // Public Methods
  showWorkflowGuide() {
    const overlay = document.getElementById('workflow-overlay');
    if (overlay) {
      overlay.style.display = 'flex';
      this.currentStep = 0;
      this.updateGuideContent();
    }
  }

  hideGuide() {
    const overlay = document.getElementById('workflow-overlay');
    if (overlay) {
      overlay.style.display = 'none';
    }
  }

  nextStep() {
    if (this.currentStep < 4) {
      this.currentStep++;
      this.updateGuideContent();
      this.updateProgress();
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.updateGuideContent();
      this.updateProgress();
    }
  }

  updateGuideContent() {
    const steps = [
      {
        title: "Welcome to Ol' Bart's Dashboard",
        description: "This revolutionary BBQ catering system will transform how you manage your business. Let's start with a quick overview.",
        icon: "🍖",
        tips: "Take your time to explore each section. The AI is always ready to help!"
      },
      {
        title: "Operations Center",
        description: "Your daily command center. Monitor orders, check inventory, and manage staff from one powerful interface.",
        icon: "🔥",
        tips: "The live metrics update every 30 seconds to keep you informed in real-time."
      },
      {
        title: "AI Assistant Integration",
        description: "Your intelligent cooking companion understands voice commands and provides proactive suggestions.",
        icon: "🤖",
        tips: "Try saying 'Hey Bart, what's my profit today?' to get instant insights."
      },
      {
        title: "Workflow Automation",
        description: "Automated SMS alerts, smart scheduling, and cost optimization work behind the scenes.",
        icon: "⚙️",
        tips: "The system learns your patterns and suggests improvements automatically."
      },
      {
        title: "Ready to Dominate BBQ!",
        description: "You're all set! Your dashboard is now configured for maximum efficiency and profitability.",
        icon: "🏆",
        tips: "Remember: Use keyboard shortcuts (Alt + ←/→) to navigate quickly through workflows."
      }
    ];

    const step = steps[this.currentStep];
    
    document.getElementById('step-icon').textContent = step.icon;
    document.getElementById('step-title').textContent = step.title;
    document.getElementById('step-description').textContent = step.description;
    document.getElementById('step-tips').innerHTML = `<strong>💡 Pro Tip:</strong> ${step.tips}`;
    document.getElementById('step-counter').textContent = `Step ${this.currentStep + 1} of ${steps.length}`;
    
    // Update navigation buttons
    document.getElementById('prev-step').disabled = this.currentStep === 0;
    document.getElementById('next-step').textContent = this.currentStep === steps.length - 1 ? 'Finish' : 'Next →';
    
    if (this.currentStep === steps.length - 1) {
      document.getElementById('next-step').onclick = () => this.hideGuide();
    }
    
    // Update minimap
    const minimapSteps = document.querySelectorAll('.minimap-step');
    minimapSteps.forEach((step, index) => {
      step.classList.remove('active', 'completed');
      if (index < this.currentStep) {
        step.classList.add('completed');
      } else if (index === this.currentStep) {
        step.classList.add('active');
      }
    });
  }

  updateProgress() {
    const percentage = Math.round(((this.currentStep + 1) / 5) * 100);
    const progressEl = document.querySelector('.progress-percentage');
    const progressFill = document.querySelector('.progress-bar-fill');
    
    if (progressEl) progressEl.textContent = percentage + '%';
    if (progressFill) progressFill.style.width = percentage + '%';
  }

  skipToSection(section) {
    // Navigate to specific section
    const targetTab = document.querySelector(`[onclick*="${section}"]`);
    if (targetTab) {
      targetTab.click();
    }
    this.hideGuide();
  }

  increaseFontSize() {
    document.documentElement.style.fontSize = 
      (parseFloat(getComputedStyle(document.documentElement).fontSize) + 2) + 'px';
  }

  decreaseFontSize() {
    document.documentElement.style.fontSize = 
      (parseFloat(getComputedStyle(document.documentElement).fontSize) - 2) + 'px';
  }

  toggleHighContrast() {
    document.body.classList.toggle('high-contrast-mode');
  }

  showHelp() {
    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '🎯 Workflow Help',
        'Use Alt + ← → to navigate steps, Alt + G for guide, Alt + H for help. Click any section number for quick navigation.',
        [],
        8000
      );
    }
  }
}

// Initialize the workflow enhancer
const workflowEnhancer = new WorkflowEnhancer();

// Export globally
window.workflowEnhancer = workflowEnhancer;

// Auto-show guide for new users
setTimeout(() => {
  if (!localStorage.getItem('workflow-guide-shown')) {
    workflowEnhancer.showWorkflowGuide();
    localStorage.setItem('workflow-guide-shown', 'true');
  }
}, 2000);