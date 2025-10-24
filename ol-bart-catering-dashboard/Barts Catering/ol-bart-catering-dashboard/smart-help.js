// Advanced Context-Aware Help Features
class SmartHelpFeatures {
  constructor() {
    this.userBehavior = {
      clickCount: 0,
      timeOnPage: 0,
      featuresUsed: new Set(),
      lastActivity: Date.now()
    };
    this.helpTriggers = new Map();
    this.init();
  }

  init() {
    this.trackUserBehavior();
    this.setupSmartNotifications();
    this.setupProgressiveDisclosure();
    this.setupEmergencyHelp();
  }

  trackUserBehavior() {
    // Track time on page
    setInterval(() => {
      this.userBehavior.timeOnPage += 1;
      this.checkForHelpOpportunities();
    }, 1000);

    // Track clicks and feature usage
    document.addEventListener('click', (e) => {
      this.userBehavior.clickCount++;
      this.userBehavior.lastActivity = Date.now();
      
      // Track which features are being used
      const feature = this.identifyFeature(e.target);
      if (feature) {
        this.userBehavior.featuresUsed.add(feature);
      }
    });

    // Track scroll behavior for help placement
    document.addEventListener('scroll', () => {
      this.userBehavior.lastActivity = Date.now();
    });
  }

  identifyFeature(element) {
    if (element.closest('.ai-assistant-floating')) return 'ai-assistant';
    if (element.closest('.dashboard-nav')) return 'navigation';
    if (element.closest('.live-metrics')) return 'metrics';
    if (element.closest('.hero-section')) return 'quick-actions';
    if (element.closest('.competitive-analysis')) return 'market-intelligence';
    if (element.closest('#global-search')) return 'search';
    return null;
  }

  checkForHelpOpportunities() {
    // New user - show progressive help
    if (this.userBehavior.timeOnPage === 10 && this.userBehavior.clickCount < 3) {
      this.showSmartSuggestion(
        'Getting Started',
        'I notice you\'re new here! Would you like me to show you the most important features first?',
        [
          { text: 'Show Me Around', callback: 'smartHelp.quickStartTour()' },
          { text: 'I\'ll Explore', callback: 'smartHelp.enableSmartHints()' }
        ]
      );
    }

    // User seems lost - offer help
    if (this.userBehavior.timeOnPage > 30 && this.userBehavior.clickCount < 5) {
      this.showSmartSuggestion(
        'Need Help Finding Something?',
        'You can use the search bar at the top, or I can show you where the most popular features are located.',
        [
          { text: 'Show Popular Features', callback: 'smartHelp.highlightPopularFeatures()' },
          { text: 'Open Search', callback: 'document.getElementById("global-search").focus()' }
        ]
      );
    }

    // Power user - suggest advanced features
    if (this.userBehavior.featuresUsed.size >= 3 && !this.userBehavior.featuresUsed.has('ai-assistant')) {
      this.showSmartSuggestion(
        'Ready for Advanced Features?',
        'I see you\'re comfortable with the basics! The AI Assistant can automate many of these tasks and provide insights.',
        [
          { text: 'Try AI Assistant', callback: 'document.querySelector(".ai-assistant-floating").click()' },
          { text: 'Show AI Features', callback: 'smartHelp.showAICapabilities()' }
        ]
      );
    }
  }

  setupSmartNotifications() {
    // Context-aware notifications based on page content
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              this.attachSmartHelp(node);
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  attachSmartHelp(element) {
    // Auto-attach help to new elements
    if (element.matches && element.matches('.workflow-card')) {
      this.addContextualTooltip(element, 'Workflow Management', 'Click to expand details, drag to reorder, or right-click for quick actions.');
    }
    
    if (element.matches && element.matches('.metric-card')) {
      this.addContextualTooltip(element, 'Live Metric', 'This updates in real-time. Click for detailed breakdown and historical data.');
    }
    
    if (element.matches && element.matches('.staff-card')) {
      this.addContextualTooltip(element, 'Staff Member', 'Click to view schedule, performance metrics, or send a message.');
    }
  }

  addContextualTooltip(element, title, description) {
    if (!element.hasAttribute('data-smart-help')) {
      element.setAttribute('data-smart-help', 'true');
      
      element.addEventListener('mouseenter', () => {
        if (window.helpSystem) {
          window.helpSystem.showTooltip(element, title, description);
        }
      });
      
      element.addEventListener('mouseleave', () => {
        if (window.helpSystem) {
          window.helpSystem.hideTooltip();
        }
      });
    }
  }

  setupProgressiveDisclosure() {
    // Show more advanced help as user progresses
    const helpLevels = [
      {
        condition: () => this.userBehavior.featuresUsed.size >= 2,
        message: 'Pro Tip: You can use Ctrl+/ to search anything quickly!',
        type: 'keyboard-shortcut'
      },
      {
        condition: () => this.userBehavior.featuresUsed.has('ai-assistant'),
        message: 'AI Tip: Try asking "What should I focus on today?" for personalized recommendations!',
        type: 'ai-usage'
      },
      {
        condition: () => this.userBehavior.timeOnPage > 120,
        message: 'Workflow Tip: Set up automated alerts to stay on top of important tasks!',
        type: 'automation'
      }
    ];

    setInterval(() => {
      helpLevels.forEach((level, index) => {
        if (level.condition() && !localStorage.getItem(`help-level-${index}`)) {
          setTimeout(() => {
            this.showSmartSuggestion('💡 Pro Tip', level.message);
            localStorage.setItem(`help-level-${index}`, 'shown');
          }, 2000);
        }
      });
    }, 10000);
  }

  setupEmergencyHelp() {
    // Detect when user might be struggling
    let rapidClickCount = 0;
    document.addEventListener('click', () => {
      rapidClickCount++;
      setTimeout(() => rapidClickCount--, 1000);
      
      if (rapidClickCount > 5) {
        this.showEmergencyHelp();
        rapidClickCount = 0;
      }
    });

    // Detect when user is inactive but page is focused
    let inactivityTimer;
    document.addEventListener('click', () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        if (document.hasFocus() && !localStorage.getItem('inactivity-help-shown')) {
          this.showSmartSuggestion(
            'Still There?',
            'If you need help finding something specific, I\'m here to assist!',
            [
              { text: 'Get Help', callback: 'helpSystem.showHelpMenu()' },
              { text: 'I\'m Fine', callback: 'localStorage.setItem("inactivity-help-shown", "true")' }
            ]
          );
        }
      }, 60000); // 1 minute of inactivity
    });
  }

  showEmergencyHelp() {
    this.showSmartSuggestion(
      '🆘 Need Quick Help?',
      'I noticed you\'re clicking around a lot. Would you like me to help you find what you\'re looking for?',
      [
        { text: 'Yes, Help Me!', callback: 'helpSystem.startGuidedTour()' },
        { text: 'Show Search', callback: 'document.getElementById("global-search").focus()' },
        { text: 'I\'m Okay', callback: '' }
      ]
    );
  }

  quickStartTour() {
    const quickSteps = [
      {
        element: '#global-search',
        title: 'Search Everything',
        content: 'Start here! Type anything you\'re looking for - orders, staff, recipes, or features.'
      },
      {
        element: '.ai-assistant-floating',
        title: 'Your AI Chef',
        content: 'Ask me anything! "What\'s on the menu tomorrow?" or "How much did we spend on ingredients?"'
      },
      {
        element: '.dashboard-nav',
        title: 'Main Sections',
        content: 'Operations (daily tasks), Finance (money stuff), Staff (team management), AI (advanced features).'
      }
    ];

    if (window.helpSystem) {
      window.helpSystem.runTour(quickSteps);
    }
  }

  highlightPopularFeatures() {
    const popularElements = [
      '.ai-assistant-floating',
      '.dashboard-nav a[onclick*="Operations"]',
      '#global-search',
      '.hero-cta button'
    ];

    popularElements.forEach((selector, index) => {
      const element = document.querySelector(selector);
      if (element) {
        setTimeout(() => {
          element.classList.add('help-highlight');
          setTimeout(() => element.classList.remove('help-highlight'), 2000);
        }, index * 500);
      }
    });

    this.showSmartSuggestion('Popular Features', 'These are the features most users love! The highlighted elements are great starting points.');
  }

  showAICapabilities() {
    this.showSmartSuggestion(
      '🤖 AI Assistant Capabilities',
      `I can help you with:<br>
       • Menu planning and recipe suggestions<br>
       • Cost analysis and budget optimization<br>
       • Staff scheduling and coordination<br>
       • Order tracking and timeline management<br>
       • Market insights and competitor analysis<br>
       • Automated alerts and notifications`,
      [
        { text: 'Try It Now', callback: 'document.querySelector(".ai-assistant-floating").click()' }
      ],
      12000
    );
  }

  enableSmartHints() {
    localStorage.setItem('smart-hints-enabled', 'true');
    this.showSmartSuggestion('Smart Hints Enabled!', 'I\'ll now provide contextual tips as you explore. Hover over elements for instant help!');
  }

  showSmartSuggestion(title, message, actions = [], duration = 8000) {
    if (window.helpSystem) {
      return window.helpSystem.showNotification(title, message, actions, duration);
    }
  }
}

// Initialize smart help features
const smartHelp = new SmartHelpFeatures();

// Export for global access
window.smartHelp = smartHelp;