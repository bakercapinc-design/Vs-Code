// Revolutionary Features Showcase System
class FeaturesShowcase {
  constructor() {
    this.isActive = false;
    this.currentDemo = null;
    this.init();
  }

  init() {
    this.createShowcaseInterface();
    this.setupDemoModes();
    this.createFeatureCards();
    this.isActive = true;
  }

  createShowcaseInterface() {
    const showcase = document.createElement('div');
    showcase.id = 'features-showcase';
    showcase.innerHTML = `
      <div class="showcase-header">
        <div class="showcase-logo">🚀</div>
        <h2>Revolutionary Features</h2>
        <button class="showcase-close" onclick="featuresShowcase.hide()">×</button>
      </div>
      
      <div class="showcase-content">
        <div class="features-grid">
          
          <div class="feature-card ai-card" onclick="featuresShowcase.demoAI()">
            <div class="feature-icon">🤖</div>
            <h3>AI Assistant</h3>
            <p>Voice commands, natural language processing, intelligent recommendations</p>
            <div class="feature-demo-btn">Try Demo</div>
          </div>
          
          <div class="feature-card analytics-card" onclick="featuresShowcase.demoAnalytics()">
            <div class="feature-icon">📊</div>
            <h3>Advanced Analytics</h3>
            <p>Real-time insights, predictive analytics, business intelligence</p>
            <div class="feature-demo-btn">View Analytics</div>
          </div>
          
          <div class="feature-card voice-card" onclick="featuresShowcase.demoVoice()">
            <div class="feature-icon">🎤</div>
            <h3>Voice Control</h3>
            <p>Hands-free operation, voice commands, speech recognition</p>
            <div class="feature-demo-btn">Say "Hey Bart"</div>
          </div>
          
          <div class="feature-card performance-card" onclick="featuresShowcase.demoPerformance()">
            <div class="feature-icon">⚡</div>
            <h3>Performance Engine</h3>
            <p>Auto-optimization, adaptive interface, smart resource management</p>
            <div class="feature-demo-btn">View Stats</div>
          </div>
          
          <div class="feature-card help-card" onclick="featuresShowcase.demoHelp()">
            <div class="feature-icon">💡</div>
            <h3>Smart Help System</h3>
            <p>Context-aware assistance, guided tours, intelligent tooltips</p>
            <div class="feature-demo-btn">Get Help</div>
          </div>
          
          <div class="feature-card automation-card" onclick="featuresShowcase.demoAutomation()">
            <div class="feature-icon">🔄</div>
            <h3>Automation Hub</h3>
            <p>Workflow automation, SMS alerts, smart scheduling</p>
            <div class="feature-demo-btn">See Automation</div>
          </div>
          
          <div class="feature-card cost-card" onclick="featuresShowcase.demoCostOptimization()">
            <div class="feature-icon">💰</div>
            <h3>Cost Optimization</h3>
            <p>Live pricing, profit analysis, cost reduction suggestions</p>
            <div class="feature-demo-btn">Optimize Costs</div>
          </div>
          
          <div class="feature-card pwa-card" onclick="featuresShowcase.demoPWA()">
            <div class="feature-icon">📱</div>
            <h3>Progressive Web App</h3>
            <p>Install as app, offline functionality, push notifications</p>
            <div class="feature-demo-btn">Install App</div>
          </div>
          
        </div>
        
        <div class="showcase-footer">
          <button class="showcase-btn primary" onclick="featuresShowcase.runAllDemos()">
            🎯 Demo All Features
          </button>
          <button class="showcase-btn secondary" onclick="featuresShowcase.showTechnicalSpecs()">
            🔧 Technical Specs
          </button>
          <button class="showcase-btn accent" onclick="featuresShowcase.exportFeatureList()">
            📋 Export Features
          </button>
        </div>
      </div>
    `;

    showcase.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0);
      width: 90%;
      max-width: 1200px;
      max-height: 90vh;
      background: linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(20,20,20,0.95) 100%);
      border: 3px solid gold;
      border-radius: 24px;
      color: white;
      z-index: 10200;
      backdrop-filter: blur(25px);
      box-shadow: 
        0 50px 100px rgba(0,0,0,0.8), 
        0 0 60px rgba(255,215,0,0.4),
        inset 0 1px 2px rgba(255,255,255,0.1);
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      overflow-y: auto;
    `;

    document.body.appendChild(showcase);
    this.setupShowcaseStyles();
  }

  setupShowcaseStyles() {
    const showcaseStyles = document.createElement('style');
    showcaseStyles.textContent = `
      .showcase-header {
        display: flex;
        align-items: center;
        padding: 24px 32px;
        border-bottom: 2px solid gold;
        background: linear-gradient(135deg, rgba(255,69,0,0.1), rgba(255,215,0,0.1));
      }
      
      .showcase-logo {
        font-size: 32px;
        margin-right: 16px;
      }
      
      .showcase-header h2 {
        flex: 1;
        margin: 0;
        font-size: 28px;
        background: linear-gradient(135deg, #ffd700, #ff4500);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      
      .showcase-close {
        background: rgba(255,0,0,0.2);
        border: 2px solid #ff4500;
        color: #ff4500;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
      }
      
      .showcase-close:hover {
        background: rgba(255,0,0,0.4);
        transform: scale(1.1);
      }
      
      .showcase-content {
        padding: 32px;
      }
      
      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-bottom: 32px;
      }
      
      .feature-card {
        background: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(30,30,30,0.8) 100%);
        border: 2px solid transparent;
        border-radius: 16px;
        padding: 24px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }
      
      .feature-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 16px;
        padding: 2px;
        background: linear-gradient(135deg, transparent, rgba(255,215,0,0.5), transparent);
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: subtract;
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      .feature-card:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(255,215,0,0.2);
      }
      
      .feature-card:hover::before {
        opacity: 1;
      }
      
      .feature-icon {
        font-size: 48px;
        margin-bottom: 16px;
        text-align: center;
      }
      
      .feature-card h3 {
        font-size: 20px;
        margin-bottom: 12px;
        color: gold;
        text-align: center;
      }
      
      .feature-card p {
        font-size: 14px;
        line-height: 1.5;
        opacity: 0.8;
        margin-bottom: 16px;
        text-align: center;
      }
      
      .feature-demo-btn {
        background: linear-gradient(135deg, rgba(255,69,0,0.8), rgba(255,215,0,0.8));
        border: none;
        border-radius: 8px;
        padding: 10px 16px;
        color: white;
        font-weight: bold;
        text-align: center;
        font-size: 14px;
        transition: all 0.2s ease;
      }
      
      .feature-demo-btn:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 15px rgba(255,69,0,0.4);
      }
      
      .ai-card:hover { border-color: #00ff41; }
      .analytics-card:hover { border-color: #0066ff; }
      .voice-card:hover { border-color: #ff4500; }
      .performance-card:hover { border-color: #ffd700; }
      .help-card:hover { border-color: #00ffff; }
      .automation-card:hover { border-color: #ff00ff; }
      .cost-card:hover { border-color: #00ff00; }
      .pwa-card:hover { border-color: #ff8000; }
      
      .showcase-footer {
        display: flex;
        justify-content: center;
        gap: 16px;
        padding-top: 24px;
        border-top: 1px solid rgba(255,215,0,0.2);
      }
      
      .showcase-btn {
        padding: 12px 24px;
        border: 2px solid;
        border-radius: 12px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        min-width: 160px;
      }
      
      .showcase-btn.primary {
        background: linear-gradient(135deg, #ff4500, #ffd700);
        border-color: gold;
        color: white;
      }
      
      .showcase-btn.secondary {
        background: transparent;
        border-color: #0066ff;
        color: #0066ff;
      }
      
      .showcase-btn.accent {
        background: transparent;
        border-color: #00ff41;
        color: #00ff41;
      }
      
      .showcase-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(255,215,0,0.3);
      }
      
      @media (max-width: 768px) {
        .features-grid {
          grid-template-columns: 1fr;
        }
        
        .showcase-footer {
          flex-direction: column;
        }
        
        .showcase-btn {
          min-width: auto;
        }
      }
    `;

    document.head.appendChild(showcaseStyles);
  }

  // Demo Methods
  demoAI() {
    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '🤖 AI Assistant Demo',
        'Try saying "Hey Bart, show me today\'s revenue" or "What\'s my busiest day?" The AI understands natural language!',
        [
          { text: 'Try Voice Command', callback: 'speechRecognition?.start()' },
          { text: 'Chat with AI', callback: 'aiAssistant?.showChat()' }
        ]
      );
    }
  }

  demoAnalytics() {
    if (window.analytics) {
      window.analytics.showAnalytics();
      setTimeout(() => {
        window.analytics.generateInsights();
      }, 1000);
    }
  }

  demoVoice() {
    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '🎤 Voice Control Demo',
        'Say "Hey Bart" to activate voice commands. Try: "Show analytics", "What\'s my profit?", "Schedule event", or "Help me"',
        [
          { text: 'Start Listening', callback: 'speechRecognition?.start()' }
        ]
      );
    }
  }

  demoPerformance() {
    if (window.perfOptimizer) {
      window.perfOptimizer.showWidget();
      window.perfOptimizer.optimizePerformance();
    }
  }

  demoHelp() {
    if (window.helpSystem) {
      window.helpSystem.startContextualHelp();
      window.helpSystem.showNotification(
        '💡 Smart Help Demo',
        'Move your mouse over any element to see contextual help. The system learns your behavior and provides proactive assistance!'
      );
    }
  }

  demoAutomation() {
    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '🔄 Automation Demo',
        'Automated SMS alerts, workflow management, and smart scheduling are all configured. The system automatically sends reminders and optimizes your operations!',
        [
          { text: 'View Workflows', callback: 'this.showAutomationDetails()' }
        ]
      );
    }
  }

  demoCostOptimization() {
    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '💰 Cost Optimization Demo',
        'Live cost calculator with profit analysis. The system tracks ingredient costs, suggests optimizations, and maximizes your margins!',
        [
          { text: 'Open Calculator', callback: 'this.showCostCalculator()' }
        ]
      );
    }
  }

  demoPWA() {
    if (window.pwaDashboard) {
      window.pwaDashboard.showInstallPrompt();
    } else if (window.helpSystem) {
      window.helpSystem.showNotification(
        '📱 PWA Demo',
        'This dashboard can be installed as a native app! Works offline, sends push notifications, and provides a desktop-class experience.',
        [
          { text: 'Install Now', callback: 'window.open(window.location.href)' }
        ]
      );
    }
  }

  runAllDemos() {
    const demoSequence = [
      () => this.demoAI(),
      () => setTimeout(() => this.demoAnalytics(), 3000),
      () => setTimeout(() => this.demoVoice(), 6000),
      () => setTimeout(() => this.demoPerformance(), 9000),
      () => setTimeout(() => this.demoHelp(), 12000),
    ];

    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '🎯 Full Feature Demo',
        'Running comprehensive demo of all revolutionary features. Watch and interact!',
        [],
        15000
      );
    }

    demoSequence.forEach(demo => demo());
  }

  showTechnicalSpecs() {
    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '🔧 Technical Specifications',
        `<strong>🏗️ Architecture:</strong> Vanilla JavaScript, PWA, Service Workers<br>
         <strong>🎨 UI/UX:</strong> CSS Grid, Flexbox, Custom Animations, Responsive Design<br>
         <strong>🤖 AI Features:</strong> Speech Recognition, Natural Language Processing, Machine Learning Simulation<br>
         <strong>📊 Analytics:</strong> Real-time Data Processing, Predictive Analytics, Business Intelligence<br>
         <strong>⚡ Performance:</strong> Lazy Loading, Code Splitting, Optimization Algorithms<br>
         <strong>🔒 Security:</strong> Session Management, Data Validation, Secure Communication<br>
         <strong>📱 PWA:</strong> Service Workers, Offline Support, Push Notifications, App Install`,
        [],
        25000
      );
    }
  }

  exportFeatureList() {
    const features = {
      "Revolutionary BBQ Catering Dashboard": {
        "AI Assistant": [
          "Voice command recognition",
          "Natural language processing", 
          "Intelligent recommendations",
          "Conversational interface",
          "Context-aware responses"
        ],
        "Advanced Analytics": [
          "Real-time business metrics",
          "Predictive analytics",
          "Revenue forecasting", 
          "Customer behavior analysis",
          "Performance insights"
        ],
        "Performance Engine": [
          "Auto-optimization algorithms",
          "Adaptive interface",
          "Resource management",
          "Speed optimization",
          "Memory efficiency"
        ],
        "Smart Help System": [
          "Context-aware assistance", 
          "Guided tours",
          "Interactive tooltips",
          "Behavior tracking",
          "Proactive suggestions"
        ],
        "Automation Hub": [
          "Workflow automation",
          "SMS alert system",
          "Smart scheduling",
          "Task management", 
          "Process optimization"
        ],
        "Cost Optimization": [
          "Live pricing calculator",
          "Profit analysis",
          "Cost reduction suggestions",
          "Margin optimization",
          "Inventory tracking"
        ],
        "Progressive Web App": [
          "App installation",
          "Offline functionality", 
          "Push notifications",
          "Desktop integration",
          "Cross-platform support"
        ]
      }
    };

    const dataStr = JSON.stringify(features, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ol-bart-revolutionary-features.json';
    link.click();
    URL.revokeObjectURL(url);

    if (window.helpSystem) {
      window.helpSystem.showNotification(
        '📋 Features Exported',
        'Complete feature list has been exported as JSON file. Perfect for documentation or presentations!'
      );
    }
  }

  show() {
    const showcase = document.getElementById('features-showcase');
    if (showcase) {
      showcase.style.transform = 'translate(-50%, -50%) scale(1)';
      showcase.style.opacity = '1';
    }
  }

  hide() {
    const showcase = document.getElementById('features-showcase');
    if (showcase) {
      showcase.style.transform = 'translate(-50%, -50%) scale(0)';
      showcase.style.opacity = '0';
    }
  }
}

// Initialize the features showcase
const featuresShowcase = new FeaturesShowcase();

// Add global access button
const showFeaturesBtn = document.createElement('button');
showFeaturesBtn.innerHTML = '🚀 Features';
showFeaturesBtn.onclick = () => featuresShowcase.show();
showFeaturesBtn.style.cssText = `
  position: fixed;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, #ff4500, #ffd700);
  border: 2px solid gold;
  color: white;
  padding: 12px 20px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  z-index: 10000;
  box-shadow: 0 8px 25px rgba(255,69,0,0.4);
  transition: all 0.3s ease;
`;

showFeaturesBtn.addEventListener('mouseenter', () => {
  showFeaturesBtn.style.transform = 'scale(1.1) translateY(-2px)';
  showFeaturesBtn.style.boxShadow = '0 12px 35px rgba(255,69,0,0.6)';
});

showFeaturesBtn.addEventListener('mouseleave', () => {
  showFeaturesBtn.style.transform = 'scale(1) translateY(0)';
  showFeaturesBtn.style.boxShadow = '0 8px 25px rgba(255,69,0,0.4)';
});

document.body.appendChild(showFeaturesBtn);

// Export globally  
window.featuresShowcase = featuresShowcase;