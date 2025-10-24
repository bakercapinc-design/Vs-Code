// Interactive Help System with Tooltips and Notifications
class HelpSystem {
  constructor() {
    this.tooltips = new Map();
    this.notifications = [];
    this.currentTour = null;
    this.init();
  }

  init() {
    this.createTooltipStyles();
    this.setupTooltips();
    this.startWelcomeSequence();
    this.setupNotificationSystem();
  }

  createTooltipStyles() {
    const styles = document.createElement('style');
    styles.textContent = `
      .help-tooltip {
        position: absolute;
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3), 0 0 20px rgba(255,69,0,0.2);
        border: 2px solid #ff4500;
        z-index: 10000;
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.3s ease;
        pointer-events: none;
        max-width: 300px;
        line-height: 1.4;
      }

      .help-tooltip.show {
        opacity: 1;
        transform: translateY(0);
      }

      .help-tooltip::before {
        content: '';
        position: absolute;
        top: -8px;
        left: 50%;
        transform: translateX(-50%);
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-bottom: 8px solid #ff4500;
      }

      .help-notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #7c3aed 0%, #0066ff 100%);
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(124,58,237,0.3);
        border: 2px solid rgba(255,255,255,0.2);
        z-index: 10001;
        min-width: 300px;
        max-width: 400px;
        transform: translateX(100%);
        transition: all 0.4s ease;
        cursor: pointer;
      }

      .help-notification.show {
        transform: translateX(0);
      }

      .help-notification .notification-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        font-weight: 700;
        font-size: 16px;
      }

      .help-notification .notification-close {
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
      }

      .help-notification .notification-body {
        font-size: 14px;
        line-height: 1.4;
        margin-bottom: 12px;
      }

      .help-notification .notification-actions {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }

      .help-notification button {
        background: rgba(255,255,255,0.2);
        border: 1px solid rgba(255,255,255,0.3);
        color: white;
        padding: 6px 12px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
        transition: all 0.2s ease;
      }

      .help-notification button:hover {
        background: rgba(255,255,255,0.3);
      }

      .help-highlight {
        position: relative;
        animation: helpPulse 2s infinite;
      }

      @keyframes helpPulse {
        0%, 100% { box-shadow: 0 0 15px rgba(255,69,0,0.4); }
        50% { box-shadow: 0 0 25px rgba(255,69,0,0.8); }
      }

      .help-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
      }

      .help-overlay.show {
        opacity: 1;
        pointer-events: all;
      }

      .help-spotlight {
        position: absolute;
        border: 3px solid #ff4500;
        border-radius: 8px;
        box-shadow: 0 0 0 9999px rgba(0,0,0,0.8);
        transition: all 0.3s ease;
        pointer-events: none;
      }

      .floating-help-btn {
        position: fixed;
        bottom: 120px;
        right: 30px;
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #00ff41 0%, #00cc33 100%);
        border-radius: 50%;
        border: 3px solid rgba(255,255,255,0.3);
        color: white;
        font-size: 24px;
        cursor: pointer;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8px 25px rgba(0,255,65,0.3);
        transition: all 0.3s ease;
        animation: helpFloat 3s ease-in-out infinite;
      }

      .floating-help-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 12px 35px rgba(0,255,65,0.5);
      }

      @keyframes helpFloat {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
      }
    `;
    document.head.appendChild(styles);
  }

  setupTooltips() {
    const tooltipConfig = [
      {
        selector: '.ai-assistant-floating',
        title: 'AI Chef Bot Assistant',
        content: 'Click to chat with our AI assistant! Get recipe suggestions, menu planning help, and instant answers to your catering questions.'
      },
      {
        selector: '.dashboard-nav a[onclick*="Operations"]',
        title: 'Operations Center',
        content: 'Manage your kitchen operations, track orders, monitor cooking times, and coordinate with your team in real-time.'
      },
      {
        selector: '.dashboard-nav a[onclick*="Finance"]',
        title: 'Financial Dashboard',
        content: 'View profit margins, track expenses, analyze costs, and manage your budget with AI-powered insights.'
      },
      {
        selector: '.dashboard-nav a[onclick*="Staff"]',
        title: 'Staff Management',
        content: 'Schedule employees, track performance, manage payroll, and coordinate team communications.'
      },
      {
        selector: '.dashboard-nav a[onclick*="AI"]',
        title: 'AI Command Center',
        content: 'Access advanced AI features including predictive analytics, automated recommendations, and smart workflow optimization.'
      },
      {
        selector: '#global-search',
        title: 'Global Search',
        content: 'Search across all dashboard features, find specific orders, staff info, or any data instantly.'
      },
      {
        selector: '#theme-toggle',
        title: 'Theme Selector',
        content: 'Switch between light and dark themes to customize your dashboard appearance.'
      },
      {
        selector: '.hero-cta button',
        title: 'Quick Actions',
        content: 'Access the most common tasks quickly - perfect for busy service times!'
      },
      {
        selector: '.live-metrics .metric-card',
        title: 'Live Metrics',
        content: 'Real-time data about your business performance. These update automatically throughout the day.'
      },
      {
        selector: '.competitive-insight-card',
        title: 'Market Intelligence',
        content: 'Stay ahead of competitors with AI-powered market analysis and pricing recommendations.'
      }
    ];

    tooltipConfig.forEach(config => {
      this.addTooltip(config.selector, config.title, config.content);
    });
  }

  addTooltip(selector, title, content) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      if (element && !element.hasAttribute('data-tooltip-added')) {
        element.setAttribute('data-tooltip-added', 'true');
        
        element.addEventListener('mouseenter', (e) => {
          this.showTooltip(e.target, title, content);
        });
        
        element.addEventListener('mouseleave', () => {
          this.hideTooltip();
        });
      }
    });
  }

  showTooltip(element, title, content) {
    this.hideTooltip(); // Hide any existing tooltip
    
    const tooltip = document.createElement('div');
    tooltip.className = 'help-tooltip';
    tooltip.innerHTML = `
      <div style="font-weight: 700; margin-bottom: 6px; color: #ff4500;">${title}</div>
      <div>${content}</div>
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    
    let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
    let top = rect.top - tooltipRect.height - 15;
    
    // Adjust if tooltip would go off screen
    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10) {
      left = window.innerWidth - tooltipRect.width - 10;
    }
    if (top < 10) {
      top = rect.bottom + 15;
      tooltip.style.transform = 'rotate(180deg)';
      tooltip.querySelector('::before') && (tooltip.querySelector('::before').style.transform = 'translateX(-50%) rotate(180deg)');
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    
    setTimeout(() => tooltip.classList.add('show'), 10);
    
    this.currentTooltip = tooltip;
  }

  hideTooltip() {
    if (this.currentTooltip) {
      this.currentTooltip.remove();
      this.currentTooltip = null;
    }
  }

  setupNotificationSystem() {
    // Create floating help button
    const helpBtn = document.createElement('div');
    helpBtn.className = 'floating-help-btn';
    helpBtn.innerHTML = '💡';
    helpBtn.title = 'Get Help & Tips';
    helpBtn.addEventListener('click', () => this.showHelpMenu());
    document.body.appendChild(helpBtn);
  }

  showNotification(title, message, actions = [], duration = 8000) {
    const notification = document.createElement('div');
    notification.className = 'help-notification';
    
    const actionsHtml = actions.map(action => 
      `<button onclick="${action.callback}">${action.text}</button>`
    ).join('');
    
    notification.innerHTML = `
      <div class="notification-header">
        <span>💡 ${title}</span>
        <button class="notification-close">×</button>
      </div>
      <div class="notification-body">${message}</div>
      <div class="notification-actions">${actionsHtml}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto-hide after duration
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 400);
    }, duration);
    
    // Close button handler
    notification.querySelector('.notification-close').addEventListener('click', () => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 400);
    });
    
    return notification;
  }

  startWelcomeSequence() {
    setTimeout(() => {
      this.showNotification(
        'Welcome to Ol\' Bart\'s Dashboard!',
        'I\'m here to help you navigate all the powerful features. Hover over any element to see helpful tips, or click the help button for guided tours.',
        [
          { text: 'Start Tour', callback: 'helpSystem.startGuidedTour()' },
          { text: 'Show Tips', callback: 'helpSystem.enableContinuousHints()' }
        ],
        12000
      );
    }, 2000);
  }

  startGuidedTour() {
    const tourSteps = [
      {
        element: '.dashboard-header h1',
        title: 'Dashboard Overview',
        content: 'This is your command center for managing Ol\' Bart\'s catering business. Everything you need is organized into easy-to-navigate sections.'
      },
      {
        element: '.dashboard-nav',
        title: 'Navigation Menu',
        content: 'Use these tabs to switch between different areas: Operations for daily tasks, Finance for money management, Staff for team coordination, and AI for advanced features.'
      },
      {
        element: '.ai-assistant-floating',
        title: 'AI Assistant',
        content: 'Your personal AI chef is always available! Click here anytime for recipe help, scheduling advice, or answers to catering questions.'
      },
      {
        element: '.hero-section',
        title: 'Quick Actions',
        content: 'Access your most important daily tasks right from the homepage. Perfect for busy service times!'
      },
      {
        element: '.live-metrics',
        title: 'Live Business Metrics',
        content: 'Watch your business performance in real-time. These numbers update automatically as orders come in and events are completed.'
      }
    ];

    this.runTour(tourSteps);
  }

  runTour(steps) {
    let currentStep = 0;
    const overlay = document.createElement('div');
    overlay.className = 'help-overlay';
    document.body.appendChild(overlay);

    const showStep = () => {
      if (currentStep >= steps.length) {
        overlay.remove();
        this.showNotification('Tour Complete!', 'You\'re all set! Remember, you can hover over any element for quick help, or click the help button anytime.');
        return;
      }

      const step = steps[currentStep];
      const element = document.querySelector(step.element);
      
      if (element) {
        overlay.classList.add('show');
        
        // Highlight the element
        element.classList.add('help-highlight');
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Show tooltip-style help
        setTimeout(() => {
          this.showTooltip(element, step.title, step.content + '<br><br><small>Click anywhere to continue...</small>');
        }, 500);
        
        // Next step on click
        const nextStep = () => {
          element.classList.remove('help-highlight');
          this.hideTooltip();
          currentStep++;
          setTimeout(showStep, 800);
          overlay.removeEventListener('click', nextStep);
        };
        
        overlay.addEventListener('click', nextStep);
      } else {
        currentStep++;
        showStep();
      }
    };

    showStep();
  }

  enableContinuousHints() {
    // Show contextual hints based on user actions
    this.showNotification('Continuous Hints Enabled!', 'I\'ll now show you helpful tips as you use the dashboard. You can disable this anytime from the help menu.');
    
    // Monitor for first-time interactions
    this.setupContextualHints();
  }

  setupContextualHints() {
    // Hint when hovering over AI assistant for the first time
    const aiButton = document.querySelector('.ai-assistant-floating');
    if (aiButton && !localStorage.getItem('ai-hint-shown')) {
      aiButton.addEventListener('mouseenter', () => {
        this.showNotification('AI Assistant Tip', 'Try asking: "What should I prep for tomorrow?" or "Show me popular menu items" - I understand natural language!');
        localStorage.setItem('ai-hint-shown', 'true');
      }, { once: true });
    }

    // Hint when first visiting different pages
    document.addEventListener('click', (e) => {
      if (e.target.matches('.dashboard-nav a')) {
        const page = e.target.textContent.trim();
        const hintKey = `${page}-hint-shown`;
        
        if (!localStorage.getItem(hintKey)) {
          setTimeout(() => {
            const hints = {
              'Operations': 'Pro tip: Use the workflow timeline to stay ahead of your prep schedule!',
              'Finance': 'Set up automated cost tracking to maximize your profits!',
              'Staff': 'Schedule templates save hours each week - try creating one!',
              'AI Features': 'The prediction engine learns from your patterns to suggest optimizations!'
            };
            
            if (hints[page]) {
              this.showNotification(`${page} Tip`, hints[page]);
              localStorage.setItem(hintKey, 'true');
            }
          }, 1500);
        }
      }
    });
  }

  showHelpMenu() {
    const helpMenu = document.createElement('div');
    helpMenu.innerHTML = `
      <div style="
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        color: white;
        padding: 24px;
        border-radius: 16px;
        border: 2px solid #ff4500;
        box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        z-index: 10002;
        min-width: 400px;
      ">
        <h3 style="margin: 0 0 16px 0; color: #ff4500;">🔧 Help & Support</h3>
        <div style="margin-bottom: 12px;">
          <button onclick="helpSystem.startGuidedTour(); this.parentElement.parentElement.parentElement.remove();" 
                  style="width: 100%; padding: 12px; margin: 4px 0; background: linear-gradient(135deg, #7c3aed, #0066ff); border: none; color: white; border-radius: 8px; cursor: pointer;">
            🎯 Take Guided Tour
          </button>
        </div>
        <div style="margin-bottom: 12px;">
          <button onclick="helpSystem.showFeatureGuide(); this.parentElement.parentElement.parentElement.remove();" 
                  style="width: 100%; padding: 12px; margin: 4px 0; background: linear-gradient(135deg, #ff4500, #dc2626); border: none; color: white; border-radius: 8px; cursor: pointer;">
            📚 Feature Guide
          </button>
        </div>
        <div style="margin-bottom: 12px;">
          <button onclick="helpSystem.showShortcuts(); this.parentElement.parentElement.parentElement.remove();" 
                  style="width: 100%; padding: 12px; margin: 4px 0; background: linear-gradient(135deg, #00ff41, #00cc33); border: none; color: white; border-radius: 8px; cursor: pointer;">
            ⌨️ Keyboard Shortcuts
          </button>
        </div>
        <button onclick="this.parentElement.parentElement.remove();" 
                style="width: 100%; padding: 8px; margin: 8px 0 0 0; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; border-radius: 6px; cursor: pointer;">
          Close
        </button>
      </div>
      <div onclick="this.parentElement.remove();" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 10001;"></div>
    `;
    document.body.appendChild(helpMenu);
  }

  showFeatureGuide() {
    this.showNotification(
      'Feature Guide',
      `<strong>🍖 Operations:</strong> Order tracking, kitchen timers, inventory<br>
       <strong>💰 Finance:</strong> Cost analysis, profit tracking, budgets<br>
       <strong>👥 Staff:</strong> Scheduling, performance, communication<br>
       <strong>🤖 AI Features:</strong> Predictions, recommendations, automation<br>
       <strong>💬 AI Assistant:</strong> 24/7 help with recipes, planning, questions`,
      [],
      15000
    );
  }

  showShortcuts() {
    this.showNotification(
      'Keyboard Shortcuts',
      `<strong>Ctrl + /:</strong> Open search<br>
       <strong>Ctrl + 1-4:</strong> Switch between main tabs<br>
       <strong>Ctrl + Shift + A:</strong> Open AI Assistant<br>
       <strong>Ctrl + Shift + H:</strong> Show this help menu<br>
       <strong>Escape:</strong> Close current modal/tooltip`,
      [],
      12000
    );
  }
}

// Initialize help system
const helpSystem = new HelpSystem();

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === 'H') {
    e.preventDefault();
    helpSystem.showHelpMenu();
  }
  if (e.ctrlKey && e.shiftKey && e.key === 'A') {
    e.preventDefault();
    const aiButton = document.querySelector('.ai-assistant-floating');
    if (aiButton) aiButton.click();
  }
  if (e.key === 'Escape') {
    helpSystem.hideTooltip();
  }
});

// Export for global access
window.helpSystem = helpSystem;