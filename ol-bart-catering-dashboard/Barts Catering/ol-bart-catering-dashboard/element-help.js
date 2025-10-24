// Enhanced Element-Specific Help & Interactive Features
class ElementHelpManager {
  constructor() {
    this.activeTooltips = new Map();
    this.init();
  }

  init() {
    this.enhanceExistingElements();
    this.addInteractiveFeatures();
    this.setupHoverHints();
    this.createHelpIndicators();
  }

  enhanceExistingElements() {
    // Add help to navigation elements
    this.addNavigationHelp();
    
    // Add help to form elements
    this.addFormHelp();
    
    // Add help to dashboard sections
    this.addSectionHelp();
    
    // Add help to buttons and controls
    this.addControlHelp();
  }

  addNavigationHelp() {
    const navItems = [
      { 
        selector: 'a[onclick*="operations"]', 
        title: '🔥 Operations Center',
        content: 'Monitor kitchen workflow, track orders in real-time, manage cooking timers, and coordinate with your team. Perfect for busy service times!',
        features: ['Order tracking', 'Kitchen timers', 'Team coordination', 'Workflow management']
      },
      { 
        selector: 'a[onclick*="management"]', 
        title: '📊 Management Hub',
        content: 'Staff scheduling, performance tracking, payroll management, and team communication tools. Everything you need to manage your crew.',
        features: ['Staff scheduling', 'Performance metrics', 'Payroll tracking', 'Team messaging']
      },
      { 
        selector: 'a[onclick*="business"]', 
        title: '💼 Business Intelligence',
        content: 'Financial analysis, profit tracking, cost optimization, and market insights. Make data-driven decisions for your business.',
        features: ['Profit analysis', 'Cost tracking', 'Market insights', 'Financial reports']
      },
      { 
        selector: 'a[onclick*="emergency"]', 
        title: '🚨 Emergency Dashboard',
        content: 'Quick access to emergency contacts, backup plans, equipment troubleshooting, and crisis management tools.',
        features: ['Emergency contacts', 'Backup procedures', 'Equipment troubleshooting', 'Crisis protocols']
      }
    ];

    navItems.forEach(item => {
      this.addAdvancedTooltip(item.selector, item.title, item.content, item.features);
    });
  }

  addFormHelp() {
    // Search bar help
    this.addAdvancedTooltip(
      '#global-search',
      '🔍 Smart Search',
      'Search across all your data instantly! Try searching for orders, staff names, menu items, or even ask questions like "show me today\'s events".',
      ['Natural language search', 'Global data access', 'Quick filters', 'Voice search (coming soon)']
    );

    // AI chat input help
    this.addAdvancedTooltip(
      '#ai-input',
      '💬 AI Chat Input',
      'Ask me anything in natural language! I understand context and can help with recipes, scheduling, costs, and business insights.',
      ['Natural language processing', 'Context awareness', 'Multi-topic support', 'Follow-up questions']
    );
  }

  addSectionHelp() {
    // Hero section help
    this.addAdvancedTooltip(
      '.hero-section',
      '🚀 Quick Actions Center',
      'Access your most important daily tasks right from the homepage. These change based on your schedule and urgent items.',
      ['Context-aware actions', 'Priority tasks', 'Quick access', 'Smart suggestions']
    );

    // Metrics section help
    this.addAdvancedTooltip(
      '.live-metrics',
      '📊 Live Business Metrics',
      'Real-time performance indicators that update automatically. Click any metric for detailed breakdowns and historical trends.',
      ['Real-time updates', 'Historical data', 'Interactive charts', 'Performance alerts']
    );

    // Competitive analysis help
    this.addAdvancedTooltip(
      '.competitive-analysis',
      '🎯 Market Intelligence',
      'AI-powered competitive analysis keeps you ahead of the market. Get pricing recommendations and trend insights.',
      ['Competitor tracking', 'Price optimization', 'Market trends', 'AI recommendations']
    );
  }

  addControlHelp() {
    // Theme toggle help
    this.addAdvancedTooltip(
      '#theme-toggle',
      '🌙 Theme Selector',
      'Switch between light and dark themes. Your preference is saved automatically and syncs across all devices.',
      ['Theme persistence', 'Device sync', 'Accessibility options', 'Custom themes (pro)']
    );

    // Contrast toggle help
    this.addAdvancedTooltip(
      '#contrast-toggle',
      '♿ Accessibility Mode',
      'High contrast mode for better visibility. Includes enhanced text sizes and improved color contrast ratios.',
      ['WCAG compliance', 'Enhanced readability', 'Color contrast boost', 'Text size options']
    );
  }

  addAdvancedTooltip(selector, title, content, features = []) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      if (!element.hasAttribute('data-advanced-tooltip')) {
        element.setAttribute('data-advanced-tooltip', 'true');
        
        // Add visual hint indicator
        this.addHelpIndicator(element);
        
        element.addEventListener('mouseenter', (e) => {
          this.showAdvancedTooltip(e.target, title, content, features);
        });
        
        element.addEventListener('mouseleave', () => {
          this.hideAdvancedTooltip();
        });

        // Add click for detailed help
        element.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          this.showDetailedHelp(title, content, features);
        });
      }
    });
  }

  addHelpIndicator(element) {
    // Add a subtle help indicator
    const indicator = document.createElement('div');
    indicator.className = 'help-indicator';
    indicator.innerHTML = '?';
    indicator.style.cssText = `
      position: absolute;
      top: -5px;
      right: -5px;
      width: 16px;
      height: 16px;
      background: linear-gradient(135deg, #00ff41, #00cc33);
      color: white;
      border-radius: 50%;
      font-size: 10px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
      z-index: 1000;
      pointer-events: none;
      box-shadow: 0 2px 8px rgba(0,255,65,0.3);
    `;

    // Position the indicator
    if (element.style.position !== 'absolute' && element.style.position !== 'relative') {
      element.style.position = 'relative';
    }
    element.appendChild(indicator);

    // Show indicator on hover
    element.addEventListener('mouseenter', () => {
      indicator.style.opacity = '1';
    });
    
    element.addEventListener('mouseleave', () => {
      indicator.style.opacity = '0';
    });
  }

  showAdvancedTooltip(element, title, content, features) {
    this.hideAdvancedTooltip();
    
    const tooltip = document.createElement('div');
    tooltip.className = 'advanced-help-tooltip';
    
    const featuresHtml = features.length > 0 ? 
      `<div class="tooltip-features">
        <strong>Key Features:</strong>
        <ul>${features.map(f => `<li>• ${f}</li>`).join('')}</ul>
       </div>` : '';
    
    tooltip.innerHTML = `
      <div class="tooltip-header">
        <span class="tooltip-title">${title}</span>
        <span class="tooltip-hint">Right-click for more info</span>
      </div>
      <div class="tooltip-content">${content}</div>
      ${featuresHtml}
    `;
    
    // Enhanced tooltip styling
    tooltip.style.cssText = `
      position: absolute;
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      color: white;
      padding: 16px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 12px 35px rgba(0,0,0,0.4), 0 0 25px rgba(255,69,0,0.2);
      border: 2px solid #ff4500;
      z-index: 10000;
      opacity: 0;
      transform: translateY(10px) scale(0.95);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
      max-width: 350px;
      line-height: 1.5;
    `;
    
    document.body.appendChild(tooltip);
    
    // Position tooltip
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
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    
    // Animate in
    setTimeout(() => {
      tooltip.style.opacity = '1';
      tooltip.style.transform = 'translateY(0) scale(1)';
    }, 10);
    
    this.currentAdvancedTooltip = tooltip;
  }

  hideAdvancedTooltip() {
    if (this.currentAdvancedTooltip) {
      this.currentAdvancedTooltip.style.opacity = '0';
      this.currentAdvancedTooltip.style.transform = 'translateY(10px) scale(0.95)';
      setTimeout(() => {
        if (this.currentAdvancedTooltip) {
          this.currentAdvancedTooltip.remove();
          this.currentAdvancedTooltip = null;
        }
      }, 300);
    }
  }

  showDetailedHelp(title, content, features) {
    const helpModal = document.createElement('div');
    helpModal.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 10010;
        display: flex;
        align-items: center;
        justify-content: center;
      " onclick="this.remove()">
        <div style="
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: white;
          padding: 32px;
          border-radius: 16px;
          border: 2px solid #ff4500;
          max-width: 500px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          animation: modalSlideIn 0.3s ease-out;
        " onclick="event.stopPropagation()">
          <h3 style="margin: 0 0 16px 0; color: #ff4500; font-size: 24px;">${title}</h3>
          <p style="margin-bottom: 20px; line-height: 1.6;">${content}</p>
          ${features.length > 0 ? `
            <div style="margin-bottom: 20px;">
              <h4 style="color: #00ff41; margin-bottom: 12px;">Available Features:</h4>
              <ul style="list-style: none; padding: 0;">
                ${features.map(f => `<li style="padding: 4px 0; color: #ffffff;">✓ ${f}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
          <div style="display: flex; gap: 12px; justify-content: flex-end;">
            <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                    style="padding: 8px 16px; background: #ff4500; border: none; color: white; border-radius: 8px; cursor: pointer;">
              Got It!
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(helpModal);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes modalSlideIn {
        from { transform: scale(0.8) translateY(20px); opacity: 0; }
        to { transform: scale(1) translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }

  addInteractiveFeatures() {
    // Add interactive hints to dynamic content
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            this.processNewElement(node);
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  processNewElement(element) {
    // Add help to common dynamic elements
    if (element.classList && element.classList.contains('workflow-card')) {
      this.addAdvancedTooltip(
        element,
        '📋 Workflow Item',
        'Track your catering job progress. Click to expand, drag to reorder, or use the action menu for quick updates.',
        ['Progress tracking', 'Drag & drop', 'Quick actions', 'Status updates']
      );
    }
    
    if (element.classList && element.classList.contains('staff-member')) {
      this.addAdvancedTooltip(
        element,
        '👤 Team Member',
        'View staff details, schedule, and performance. Click for detailed info or quick actions like messaging.',
        ['Schedule view', 'Performance metrics', 'Contact info', 'Quick messaging']
      );
    }
  }

  setupHoverHints() {
    // Add CSS for enhanced tooltips
    const style = document.createElement('style');
    style.textContent = `
      .tooltip-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid rgba(255,69,0,0.3);
      }
      
      .tooltip-title {
        font-weight: 700;
        color: #ff4500;
        font-size: 16px;
      }
      
      .tooltip-hint {
        font-size: 11px;
        color: #888;
        background: rgba(255,255,255,0.1);
        padding: 2px 6px;
        border-radius: 4px;
      }
      
      .tooltip-content {
        margin-bottom: 12px;
        line-height: 1.5;
      }
      
      .tooltip-features {
        background: rgba(0,255,65,0.1);
        padding: 10px;
        border-radius: 6px;
        border-left: 3px solid #00ff41;
      }
      
      .tooltip-features ul {
        margin: 8px 0 0 0;
        padding: 0;
        list-style: none;
      }
      
      .tooltip-features li {
        color: #00ff41;
        font-size: 12px;
        margin: 2px 0;
      }
      
      .help-indicator {
        animation: helpBounce 2s infinite;
      }
      
      @keyframes helpBounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
      }
    `;
    document.head.appendChild(style);
  }

  createHelpIndicators() {
    // Add floating help indicators for important features
    setTimeout(() => {
      const importantElements = [
        { selector: '.ai-assistant-floating', priority: 'high' },
        { selector: '#global-search', priority: 'medium' },
        { selector: '.dashboard-nav a:first-child', priority: 'medium' }
      ];

      importantElements.forEach((item, index) => {
        setTimeout(() => {
          const element = document.querySelector(item.selector);
          if (element && !localStorage.getItem(`help-indicator-${index}`)) {
            this.showFloatingIndicator(element, item.priority);
            localStorage.setItem(`help-indicator-${index}`, 'shown');
          }
        }, index * 1000);
      });
    }, 3000);
  }

  showFloatingIndicator(element, priority) {
    const colors = {
      high: '#ff4500',
      medium: '#00ff41',
      low: '#0066ff'
    };

    const indicator = document.createElement('div');
    indicator.style.cssText = `
      position: absolute;
      top: -10px;
      right: -10px;
      width: 20px;
      height: 20px;
      background: ${colors[priority]};
      border-radius: 50%;
      animation: helpPulse 2s infinite;
      z-index: 1000;
      pointer-events: none;
      box-shadow: 0 0 15px ${colors[priority]};
    `;

    if (element.style.position !== 'absolute' && element.style.position !== 'relative') {
      element.style.position = 'relative';
    }
    element.appendChild(indicator);

    // Remove after 5 seconds
    setTimeout(() => {
      indicator.remove();
    }, 5000);
  }
}

// Enhanced animations
const helpAnimations = document.createElement('style');
helpAnimations.textContent = `
  @keyframes helpPulse {
    0%, 100% { 
      transform: scale(1); 
      opacity: 1; 
    }
    50% { 
      transform: scale(1.2); 
      opacity: 0.7; 
    }
  }
`;
document.head.appendChild(helpAnimations);

// Initialize enhanced help manager
const elementHelpManager = new ElementHelpManager();

// Export for global access
window.elementHelpManager = elementHelpManager;