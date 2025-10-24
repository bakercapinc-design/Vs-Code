// Enhanced Workflow UI System
class WorkflowUIManager {
  constructor() {
    this.currentWorkflow = null;
    this.workflowHistory = [];
    this.isActive = false;
    this.init();
  }

  init() {
    this.createWorkflowNavigation();
    this.enhanceExistingWorkflows();
    this.setupReadabilityFeatures();
    this.createWorkflowWizard();
    this.isActive = true;
  }

  createWorkflowNavigation() {
    // Create improved navigation structure
    const workflowNav = document.createElement('div');
    workflowNav.id = 'workflow-navigation';
    workflowNav.innerHTML = `
      <div class="workflow-nav-header">
        <div class="nav-logo">🔄</div>
        <h3>Workflow Center</h3>
        <button class="nav-toggle" onclick="workflowUI.toggleNav()">☰</button>
      </div>
      
      <div class="workflow-nav-content">
        <div class="workflow-section">
          <h4>📋 Quick Workflows</h4>
          <div class="workflow-quick-actions">
            <button class="workflow-btn primary" onclick="workflowUI.startEventPlanning()">
              <span class="btn-icon">🎪</span>
              <div class="btn-content">
                <div class="btn-title">Plan Event</div>
                <div class="btn-subtitle">Complete event setup</div>
              </div>
            </button>
            
            <button class="workflow-btn secondary" onclick="workflowUI.startStaffScheduling()">
              <span class="btn-icon">👥</span>
              <div class="btn-content">
                <div class="btn-title">Schedule Staff</div>
                <div class="btn-subtitle">Assign roles & times</div>
              </div>
            </button>
            
            <button class="workflow-btn accent" onclick="workflowUI.startInventoryCheck()">
              <span class="btn-icon">📦</span>
              <div class="btn-content">
                <div class="btn-title">Check Inventory</div>
                <div class="btn-subtitle">Stock levels & orders</div>
              </div>
            </button>
            
            <button class="workflow-btn success" onclick="workflowUI.startCostCalculation()">
              <span class="btn-icon">💰</span>
              <div class="btn-content">
                <div class="btn-title">Calculate Costs</div>
                <div class="btn-subtitle">Pricing & margins</div>
              </div>
            </button>
          </div>
        </div>
        
        <div class="workflow-section">
          <h4>🎯 Active Workflows</h4>
          <div class="active-workflows" id="active-workflows">
            <div class="workflow-item active">
              <div class="workflow-progress">
                <div class="progress-ring">
                  <div class="progress-circle" data-progress="65"></div>
                </div>
              </div>
              <div class="workflow-info">
                <div class="workflow-title">Johnson Wedding</div>
                <div class="workflow-status">Step 3 of 5 - Staff Assignment</div>
                <div class="workflow-time">Due: Tomorrow 2:00 PM</div>
              </div>
              <button class="workflow-continue" onclick="workflowUI.continueWorkflow('johnson-wedding')">Continue</button>
            </div>
            
            <div class="workflow-item pending">
              <div class="workflow-progress">
                <div class="progress-ring">
                  <div class="progress-circle" data-progress="30"></div>
                </div>
              </div>
              <div class="workflow-info">
                <div class="workflow-title">Corporate Lunch</div>
                <div class="workflow-status">Step 2 of 6 - Menu Planning</div>
                <div class="workflow-time">Due: Friday 11:00 AM</div>
              </div>
              <button class="workflow-continue" onclick="workflowUI.continueWorkflow('corporate-lunch')">Continue</button>
            </div>
          </div>
        </div>
        
        <div class="workflow-section">
          <h4>📊 Workflow Analytics</h4>
          <div class="workflow-stats">
            <div class="stat-item">
              <div class="stat-value">12</div>
              <div class="stat-label">Completed Today</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">3</div>
              <div class="stat-label">In Progress</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">95%</div>
              <div class="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    `;

    workflowNav.style.cssText = `
      position: fixed;
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      width: 350px;
      max-height: 80vh;
      background: linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(25,25,25,0.95) 100%);
      border: 2px solid rgba(255,215,0,0.6);
      border-radius: 16px;
      color: white;
      z-index: 9999;
      backdrop-filter: blur(20px);
      box-shadow: 0 25px 80px rgba(0,0,0,0.8), 0 0 40px rgba(255,215,0,0.3);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
    `;

    document.body.appendChild(workflowNav);
    this.setupWorkflowStyles();
  }

  setupWorkflowStyles() {
    const workflowStyles = document.createElement('style');
    workflowStyles.id = 'workflow-ui-styles';
    workflowStyles.textContent = `
      /* Workflow Navigation Styles */
      .workflow-nav-header {
        display: flex;
        align-items: center;
        padding: 20px 24px;
        border-bottom: 2px solid rgba(255,215,0,0.3);
        background: linear-gradient(135deg, rgba(255,69,0,0.1), rgba(255,215,0,0.1));
      }
      
      .nav-logo {
        font-size: 24px;
        margin-right: 12px;
      }
      
      .workflow-nav-header h3 {
        flex: 1;
        margin: 0;
        font-size: 18px;
        color: gold;
      }
      
      .nav-toggle {
        background: rgba(255,215,0,0.2);
        border: 1px solid gold;
        color: gold;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 16px;
      }
      
      .workflow-nav-content {
        padding: 20px;
        max-height: calc(80vh - 80px);
        overflow-y: auto;
      }
      
      .workflow-section {
        margin-bottom: 24px;
      }
      
      .workflow-section h4 {
        font-size: 14px;
        margin-bottom: 12px;
        color: rgba(255,255,255,0.8);
        border-bottom: 1px solid rgba(255,215,0,0.2);
        padding-bottom: 6px;
      }
      
      /* Enhanced Workflow Buttons */
      .workflow-quick-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      
      .workflow-btn {
        display: flex;
        align-items: center;
        padding: 12px 16px;
        border: 2px solid transparent;
        border-radius: 12px;
        background: rgba(255,255,255,0.05);
        color: white;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }
      
      .workflow-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        transition: left 0.6s ease;
      }
      
      .workflow-btn:hover::before {
        left: 100%;
      }
      
      .workflow-btn.primary {
        border-color: rgba(255,69,0,0.5);
        background: linear-gradient(135deg, rgba(255,69,0,0.2), rgba(255,69,0,0.1));
      }
      
      .workflow-btn.secondary {
        border-color: rgba(0,102,255,0.5);
        background: linear-gradient(135deg, rgba(0,102,255,0.2), rgba(0,102,255,0.1));
      }
      
      .workflow-btn.accent {
        border-color: rgba(255,215,0,0.5);
        background: linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,215,0,0.1));
      }
      
      .workflow-btn.success {
        border-color: rgba(0,255,65,0.5);
        background: linear-gradient(135deg, rgba(0,255,65,0.2), rgba(0,255,65,0.1));
      }
      
      .workflow-btn:hover {
        transform: translateX(5px) scale(1.02);
        box-shadow: 0 8px 25px rgba(255,215,0,0.3);
      }
      
      .btn-icon {
        font-size: 28px;
        margin-right: 12px;
        min-width: 40px;
        text-align: center;
      }
      
      .btn-content {
        flex: 1;
      }
      
      .btn-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 2px;
      }
      
      .btn-subtitle {
        font-size: 12px;
        opacity: 0.7;
      }
      
      /* Active Workflows */
      .workflow-item {
        display: flex;
        align-items: center;
        padding: 16px;
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,215,0,0.2);
        border-radius: 12px;
        margin-bottom: 12px;
        transition: all 0.3s ease;
      }
      
      .workflow-item:hover {
        background: rgba(255,215,0,0.1);
        border-color: rgba(255,215,0,0.4);
        transform: translateY(-2px);
      }
      
      .workflow-item.active {
        border-color: rgba(0,255,65,0.5);
        background: linear-gradient(135deg, rgba(0,255,65,0.1), transparent);
      }
      
      .workflow-item.pending {
        border-color: rgba(255,165,0,0.5);
        background: linear-gradient(135deg, rgba(255,165,0,0.1), transparent);
      }
      
      /* Progress Rings */
      .workflow-progress {
        margin-right: 12px;
      }
      
      .progress-ring {
        width: 40px;
        height: 40px;
        position: relative;
      }
      
      .progress-circle {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 3px solid rgba(255,255,255,0.1);
        position: relative;
        overflow: hidden;
      }
      
      .progress-circle::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 3px solid transparent;
        border-top-color: #00ff41;
        transform: rotate(0deg);
        animation: progressSpin 2s ease-in-out;
      }
      
      @keyframes progressSpin {
        from { transform: rotate(0deg); }
        to { transform: rotate(calc(var(--progress, 0) * 3.6deg)); }
      }
      
      .workflow-info {
        flex: 1;
      }
      
      .workflow-title {
        font-size: 14px;
        font-weight: bold;
        color: gold;
        margin-bottom: 4px;
      }
      
      .workflow-status {
        font-size: 12px;
        opacity: 0.8;
        margin-bottom: 2px;
      }
      
      .workflow-time {
        font-size: 11px;
        opacity: 0.6;
        color: #ff9500;
      }
      
      .workflow-continue {
        background: linear-gradient(135deg, #00ff41, #0066ff);
        border: none;
        color: white;
        padding: 6px 12px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .workflow-continue:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(0,255,65,0.4);
      }
      
      /* Workflow Stats */
      .workflow-stats {
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }
      
      .stat-item {
        text-align: center;
        padding: 12px 8px;
        background: rgba(255,255,255,0.05);
        border-radius: 8px;
        flex: 1;
      }
      
      .stat-value {
        font-size: 20px;
        font-weight: bold;
        color: gold;
        margin-bottom: 4px;
      }
      
      .stat-label {
        font-size: 11px;
        opacity: 0.7;
      }
      
      /* Responsive Design */
      @media (max-width: 768px) {
        #workflow-navigation {
          width: 90%;
          right: 5%;
        }
        
        .workflow-btn {
          padding: 10px 12px;
        }
        
        .btn-icon {
          font-size: 24px;
          min-width: 36px;
        }
        
        .btn-title {
          font-size: 14px;
        }
      }
      
      /* Collapsed State */
      .workflow-nav-collapsed .workflow-nav-content {
        display: none;
      }
      
      .workflow-nav-collapsed {
        width: auto;
        min-width: 200px;
      }
      
      /* Enhanced Readability Features */
      .workflow-step-indicator {
        display: flex;
        align-items: center;
        margin-bottom: 20px;
        padding: 16px;
        background: linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,69,0,0.05));
        border-radius: 12px;
        border: 1px solid rgba(255,215,0,0.3);
      }
      
      .step-number {
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, #ff4500, #ffd700);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: white;
        margin-right: 16px;
        font-size: 18px;
      }
      
      .step-info {
        flex: 1;
      }
      
      .step-title {
        font-size: 18px;
        font-weight: bold;
        color: gold;
        margin-bottom: 4px;
      }
      
      .step-description {
        font-size: 14px;
        opacity: 0.8;
        line-height: 1.4;
      }
      
      .step-actions {
        display: flex;
        gap: 8px;
      }
      
      .step-action {
        padding: 8px 16px;
        border: 1px solid rgba(255,215,0,0.5);
        border-radius: 6px;
        background: transparent;
        color: gold;
        cursor: pointer;
        font-size: 12px;
        transition: all 0.2s ease;
      }
      
      .step-action:hover {
        background: rgba(255,215,0,0.1);
        transform: translateY(-1px);
      }
      
      .step-action.primary {
        background: linear-gradient(135deg, #ff4500, #ffd700);
        color: white;
        border-color: transparent;
      }
    `;

    document.head.appendChild(workflowStyles);
  }

  enhanceExistingWorkflows() {
    // Find existing workflow elements and enhance them
    const existingWorkflows = document.querySelectorAll('.workflow, .process, .step, [class*="workflow"]');
    
    existingWorkflows.forEach((element, index) => {
      this.enhanceWorkflowElement(element, index);
    });

    // Add step indicators to main content areas
    this.addStepIndicators();
  }

  enhanceWorkflowElement(element, index) {
    // Add enhanced visual hierarchy
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Add hover effects
    element.addEventListener('mouseenter', () => {
      element.style.transform = 'translateY(-4px) scale(1.02)';
      element.style.boxShadow = '0 15px 40px rgba(255,215,0,0.2)';
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = 'translateY(0) scale(1)';
      element.style.boxShadow = 'none';
    });

    // Add workflow numbering if not present
    if (!element.querySelector('.workflow-number')) {
      const number = document.createElement('div');
      number.className = 'workflow-number';
      number.textContent = index + 1;
      number.style.cssText = `
        position: absolute;
        top: -10px;
        left: -10px;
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
        z-index: 10;
      `;
      element.style.position = 'relative';
      element.appendChild(number);
    }
  }

  addStepIndicators() {
    // Add step indicators to main workflow areas
    const mainContent = document.querySelector('#main-content') || document.querySelector('.main-content') || document.querySelector('main');
    
    if (mainContent) {
      const stepIndicator = document.createElement('div');
      stepIndicator.className = 'workflow-step-indicator';
      stepIndicator.innerHTML = `
        <div class="step-number">1</div>
        <div class="step-info">
          <div class="step-title">Welcome to Your Workflow</div>
          <div class="step-description">Follow the guided steps to complete your catering workflow efficiently</div>
        </div>
        <div class="step-actions">
          <button class="step-action primary" onclick="workflowUI.nextStep()">Start</button>
          <button class="step-action" onclick="workflowUI.showWorkflowHelp()">Help</button>
        </div>
      `;
      
      mainContent.insertBefore(stepIndicator, mainContent.firstChild);
    }
  }

  setupReadabilityFeatures() {
    // Enhanced typography and spacing
    const readabilityStyles = document.createElement('style');
    readabilityStyles.textContent = `
      /* Enhanced Readability */
      .workflow-content {
        line-height: 1.6;
        font-size: 16px;
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
      }
      
      .workflow-heading {
        font-size: 24px;
        font-weight: 600;
        color: gold;
        margin-bottom: 16px;
        border-bottom: 2px solid rgba(255,215,0,0.3);
        padding-bottom: 8px;
      }
      
      .workflow-text {
        color: rgba(255,255,255,0.9);
        margin-bottom: 16px;
      }
      
      .workflow-list {
        list-style: none;
        padding: 0;
      }
      
      .workflow-list li {
        display: flex;
        align-items: center;
        padding: 12px;
        margin-bottom: 8px;
        background: rgba(255,255,255,0.05);
        border-radius: 8px;
        border-left: 4px solid gold;
        transition: all 0.2s ease;
      }
      
      .workflow-list li:hover {
        background: rgba(255,215,0,0.1);
        transform: translateX(5px);
      }
      
      .workflow-list li::before {
        content: "✓";
        background: linear-gradient(135deg, #00ff41, #0066ff);
        color: white;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 12px;
        font-weight: bold;
        font-size: 14px;
      }
      
      /* Focus indicators for accessibility */
      button:focus,
      input:focus,
      select:focus {
        outline: 3px solid rgba(255,215,0,0.6);
        outline-offset: 2px;
      }
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        .workflow-btn,
        .workflow-item {
          border-width: 3px;
        }
        
        .workflow-text {
          color: white;
        }
      }
      
      /* Reduced motion support */
      @media (prefers-reduced-motion: reduce) {
        .workflow-btn,
        .workflow-item,
        .step-action {
          transition: none;
        }
        
        .progress-circle::before {
          animation: none;
        }
      }
    `;
    
    document.head.appendChild(readabilityStyles);
  }

  createWorkflowWizard() {
    // Create an interactive workflow wizard
    const wizard = document.createElement('div');
    wizard.id = 'workflow-wizard';
    wizard.innerHTML = `
      <div class="wizard-overlay" onclick="workflowUI.closeWizard()"></div>
      <div class="wizard-container">
        <div class="wizard-header">
          <h2>Workflow Assistant</h2>
          <button class="wizard-close" onclick="workflowUI.closeWizard()">×</button>
        </div>
        <div class="wizard-content">
          <div class="wizard-step active" data-step="1">
            <h3>What would you like to accomplish?</h3>
            <div class="wizard-options">
              <button class="wizard-option" onclick="workflowUI.selectWizardOption('event')">
                <span class="option-icon">🎪</span>
                <span class="option-text">Plan a New Event</span>
              </button>
              <button class="wizard-option" onclick="workflowUI.selectWizardOption('staff')">
                <span class="option-icon">👥</span>
                <span class="option-text">Manage Staff</span>
              </button>
              <button class="wizard-option" onclick="workflowUI.selectWizardOption('inventory')">
                <span class="option-icon">📦</span>
                <span class="option-text">Check Inventory</span>
              </button>
              <button class="wizard-option" onclick="workflowUI.selectWizardOption('costs')">
                <span class="option-icon">💰</span>
                <span class="option-text">Calculate Costs</span>
              </button>
            </div>
          </div>
        </div>
        <div class="wizard-navigation">
          <button class="wizard-nav-btn" id="wizard-prev" onclick="workflowUI.prevWizardStep()">Previous</button>
          <div class="wizard-progress">
            <div class="progress-dots">
              <div class="dot active"></div>
              <div class="dot"></div>
              <div class="dot"></div>
            </div>
          </div>
          <button class="wizard-nav-btn primary" id="wizard-next" onclick="workflowUI.nextWizardStep()">Next</button>
        </div>
      </div>
    `;

    wizard.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 10500;
      display: none;
    `;

    document.body.appendChild(wizard);
    this.setupWizardStyles();
  }

  setupWizardStyles() {
    const wizardStyles = document.createElement('style');
    wizardStyles.textContent = `
      .wizard-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        backdrop-filter: blur(10px);
      }
      
      .wizard-container {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 600px;
        background: linear-gradient(135deg, rgba(0,0,0,0.95), rgba(30,30,30,0.95));
        border: 3px solid gold;
        border-radius: 20px;
        color: white;
        overflow: hidden;
        box-shadow: 0 30px 100px rgba(0,0,0,0.8);
      }
      
      .wizard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24px 32px;
        background: linear-gradient(135deg, rgba(255,69,0,0.1), rgba(255,215,0,0.1));
        border-bottom: 2px solid gold;
      }
      
      .wizard-header h2 {
        margin: 0;
        color: gold;
        font-size: 24px;
      }
      
      .wizard-close {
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
      
      .wizard-content {
        padding: 32px;
        min-height: 300px;
      }
      
      .wizard-step {
        display: none;
      }
      
      .wizard-step.active {
        display: block;
        animation: fadeInSlide 0.4s ease-out;
      }
      
      @keyframes fadeInSlide {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .wizard-step h3 {
        text-align: center;
        margin-bottom: 32px;
        color: white;
        font-size: 20px;
      }
      
      .wizard-options {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 16px;
      }
      
      .wizard-option {
        display: flex;
        align-items: center;
        padding: 20px;
        background: rgba(255,255,255,0.05);
        border: 2px solid rgba(255,215,0,0.3);
        border-radius: 12px;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
      }
      
      .wizard-option:hover {
        background: rgba(255,215,0,0.1);
        border-color: gold;
        transform: translateY(-4px);
        box-shadow: 0 8px 25px rgba(255,215,0,0.3);
      }
      
      .option-icon {
        font-size: 32px;
        margin-right: 16px;
      }
      
      .option-text {
        font-size: 16px;
        font-weight: bold;
      }
      
      .wizard-navigation {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24px 32px;
        background: rgba(0,0,0,0.5);
        border-top: 1px solid rgba(255,215,0,0.2);
      }
      
      .wizard-nav-btn {
        padding: 12px 24px;
        border: 2px solid rgba(255,215,0,0.5);
        border-radius: 8px;
        background: transparent;
        color: gold;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .wizard-nav-btn.primary {
        background: linear-gradient(135deg, #ff4500, #ffd700);
        color: white;
        border-color: transparent;
      }
      
      .wizard-nav-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(255,215,0,0.4);
      }
      
      .wizard-progress {
        display: flex;
        align-items: center;
      }
      
      .progress-dots {
        display: flex;
        gap: 8px;
      }
      
      .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        transition: all 0.2s ease;
      }
      
      .dot.active {
        background: gold;
        transform: scale(1.2);
      }
    `;
    
    document.head.appendChild(wizardStyles);
  }

  // Public Methods
  toggleNav() {
    const nav = document.getElementById('workflow-navigation');
    nav.classList.toggle('workflow-nav-collapsed');
  }

  showWorkflowWizard() {
    const wizard = document.getElementById('workflow-wizard');
    if (wizard) {
      wizard.style.display = 'block';
    }
  }

  closeWizard() {
    const wizard = document.getElementById('workflow-wizard');
    if (wizard) {
      wizard.style.display = 'none';
    }
  }

  startEventPlanning() {
    this.showNotification('🎪 Event Planning Workflow', 'Starting comprehensive event planning process...');
    // Navigate to event planning section with enhanced UI
    this.navigateToSection('event-planning');
  }

  startStaffScheduling() {
    this.showNotification('👥 Staff Scheduling', 'Opening staff management workflow...');
    this.navigateToSection('staff-scheduling');
  }

  startInventoryCheck() {
    this.showNotification('📦 Inventory Check', 'Initializing inventory management system...');
    this.navigateToSection('inventory');
  }

  startCostCalculation() {
    this.showNotification('💰 Cost Calculation', 'Loading advanced cost optimization tools...');
    this.navigateToSection('pricing');
  }

  navigateToSection(sectionId) {
    // Enhanced section navigation with smooth transitions
    const targetTab = document.querySelector(`[onclick*="${sectionId}"], [data-section="${sectionId}"]`);
    if (targetTab) {
      targetTab.click();
    }
    
    // Add visual feedback
    setTimeout(() => {
      const section = document.querySelector(`#${sectionId}`) || 
                    document.querySelector(`[data-section="${sectionId}"]`) ||
                    document.querySelector(`.${sectionId}-section`);
      
      if (section) {
        section.style.animation = 'highlightSection 2s ease-out';
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }

  showNotification(title, message, duration = 5000) {
    if (window.helpSystem) {
      return window.helpSystem.showNotification(title, message, [], duration);
    }
  }

  nextStep() {
    this.showNotification('➡️ Next Step', 'Proceeding to next workflow step...');
  }

  showWorkflowHelp() {
    this.showNotification('💡 Workflow Help', 'Interactive help system activated. Hover over elements for assistance!');
  }

  continueWorkflow(workflowId) {
    this.showNotification(`🔄 Continuing ${workflowId}`, `Resuming workflow: ${workflowId.replace('-', ' ')}`);
  }
}

// Enhanced section highlight animation
const highlightStyles = document.createElement('style');
highlightStyles.textContent = `
  @keyframes highlightSection {
    0% {
      box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.8);
      transform: scale(1);
    }
    50% {
      box-shadow: 0 0 0 20px rgba(255, 215, 0, 0.2);
      transform: scale(1.02);
    }
    100% {
      box-shadow: 0 0 0 40px rgba(255, 215, 0, 0);
      transform: scale(1);
    }
  }
`;
document.head.appendChild(highlightStyles);

// Initialize the enhanced workflow UI system
const workflowUI = new WorkflowUIManager();

// Export globally
window.workflowUI = workflowUI;