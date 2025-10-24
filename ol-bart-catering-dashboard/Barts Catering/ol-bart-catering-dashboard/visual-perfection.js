// Ultimate Visual Enhancement System
class VisualPerfectionEngine {
  constructor() {
    this.isActive = false;
    this.currentTheme = 'ultimate-dark';
    this.visualEffects = true;
    this.init();
  }

  init() {
    this.createVisualEnhancements();
    this.setupDynamicBackground();
    this.createParticleSystem();
    this.enhanceExistingElements();
    this.setupResponsiveDesign();
    this.createImmersiveEffects();
    this.isActive = true;
  }

  createVisualEnhancements() {
    const enhancementStyles = document.createElement('style');
    enhancementStyles.id = 'visual-perfection-styles';
    enhancementStyles.textContent = `
      /* Ultimate Visual Enhancements */
      :root {
        --primary-orange: #ff4500;
        --primary-gold: #ffd700;
        --primary-green: #00ff41;
        --primary-blue: #0066ff;
        --dark-bg: #0a0a0a;
        --darker-bg: #050505;
        --accent-glow: rgba(255, 215, 0, 0.3);
        --text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
        --box-shadow-intense: 0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px var(--accent-glow);
        --animation-speed: 0.3s;
      }

      /* Enhanced Body */
      body {
        background: 
          linear-gradient(135deg, rgba(255, 69, 0, 0.03) 0%, rgba(0, 0, 0, 0.97) 30%, rgba(255, 215, 0, 0.02) 70%, rgba(0, 0, 0, 0.98) 100%),
          radial-gradient(circle at 20% 80%, rgba(255, 69, 0, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.05) 0%, transparent 50%);
        background-attachment: fixed;
        overflow-x: hidden;
        position: relative;
      }

      /* Enhanced Cards */
      .card, .dashboard-card, .metric-card, [class*="card"] {
        background: linear-gradient(135deg, 
          rgba(0, 0, 0, 0.9) 0%, 
          rgba(20, 20, 20, 0.95) 50%, 
          rgba(0, 0, 0, 0.9) 100%);
        border: 2px solid transparent;
        border-radius: 16px;
        backdrop-filter: blur(20px);
        box-shadow: var(--box-shadow-intense);
        transition: all var(--animation-speed) cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }

      .card::before, .dashboard-card::before, .metric-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 16px;
        padding: 2px;
        background: linear-gradient(135deg, var(--primary-gold), var(--primary-orange), var(--primary-green), var(--primary-blue));
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: subtract;
        opacity: 0.6;
        transition: opacity var(--animation-speed) ease;
      }

      .card:hover, .dashboard-card:hover, .metric-card:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 
          0 30px 80px rgba(0, 0, 0, 0.9), 
          0 0 60px var(--accent-glow),
          inset 0 0 20px rgba(255, 215, 0, 0.1);
      }

      .card:hover::before, .dashboard-card:hover::before, .metric-card:hover::before {
        opacity: 1;
      }

      /* Enhanced Buttons */
      button, .btn, [type="button"], input[type="submit"] {
        background: linear-gradient(135deg, 
          rgba(255, 69, 0, 0.8) 0%, 
          rgba(255, 215, 0, 0.8) 100%);
        border: none;
        border-radius: 12px;
        padding: 12px 24px;
        color: white;
        font-weight: bold;
        text-shadow: var(--text-shadow);
        box-shadow: 
          0 8px 25px rgba(255, 69, 0, 0.4),
          inset 0 1px 2px rgba(255, 255, 255, 0.3);
        transition: all var(--animation-speed) cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        cursor: pointer;
      }

      button::before, .btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        transition: left 0.6s ease;
      }

      button:hover, .btn:hover {
        transform: translateY(-3px) scale(1.05);
        box-shadow: 
          0 15px 40px rgba(255, 69, 0, 0.6),
          0 0 30px rgba(255, 215, 0, 0.4),
          inset 0 1px 2px rgba(255, 255, 255, 0.4);
      }

      button:hover::before, .btn:hover::before {
        left: 100%;
      }

      button:active, .btn:active {
        transform: translateY(-1px) scale(1.02);
      }

      /* Enhanced Input Fields */
      input, select, textarea {
        background: linear-gradient(135deg, 
          rgba(0, 0, 0, 0.8) 0%, 
          rgba(20, 20, 20, 0.9) 100%);
        border: 2px solid rgba(255, 215, 0, 0.3);
        border-radius: 8px;
        padding: 12px 16px;
        color: white;
        font-size: 14px;
        transition: all var(--animation-speed) ease;
        backdrop-filter: blur(10px);
      }

      input:focus, select:focus, textarea:focus {
        outline: none;
        border-color: var(--primary-gold);
        box-shadow: 
          0 0 20px rgba(255, 215, 0, 0.4),
          inset 0 0 10px rgba(255, 215, 0, 0.1);
        transform: scale(1.02);
      }

      /* Enhanced Tables */
      table {
        width: 100%;
        border-collapse: collapse;
        background: rgba(0, 0, 0, 0.8);
        border-radius: 12px;
        overflow: hidden;
        box-shadow: var(--box-shadow-intense);
      }

      th, td {
        padding: 16px;
        text-align: left;
        border-bottom: 1px solid rgba(255, 215, 0, 0.2);
        transition: background-color var(--animation-speed) ease;
      }

      th {
        background: linear-gradient(135deg, 
          rgba(255, 69, 0, 0.8) 0%, 
          rgba(255, 215, 0, 0.8) 100%);
        color: white;
        font-weight: bold;
        text-shadow: var(--text-shadow);
      }

      tr:hover td {
        background: rgba(255, 215, 0, 0.1);
        color: var(--primary-gold);
      }

      /* Enhanced Navigation */
      .nav-tabs, .tab-container, nav {
        background: linear-gradient(135deg, 
          rgba(0, 0, 0, 0.95) 0%, 
          rgba(20, 20, 20, 0.95) 100%);
        border-radius: 12px;
        padding: 8px;
        box-shadow: var(--box-shadow-intense);
        backdrop-filter: blur(20px);
      }

      .nav-tab, .tab, .nav-link {
        background: transparent;
        border: 2px solid transparent;
        border-radius: 8px;
        padding: 12px 20px;
        color: rgba(255, 255, 255, 0.7);
        transition: all var(--animation-speed) cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }

      .nav-tab.active, .tab.active, .nav-link.active {
        background: linear-gradient(135deg, 
          rgba(255, 69, 0, 0.3) 0%, 
          rgba(255, 215, 0, 0.3) 100%);
        border-color: var(--primary-gold);
        color: white;
        text-shadow: var(--text-shadow);
        box-shadow: 
          0 8px 25px rgba(255, 69, 0, 0.3),
          inset 0 0 20px rgba(255, 215, 0, 0.1);
      }

      .nav-tab:hover, .tab:hover, .nav-link:hover {
        background: rgba(255, 215, 0, 0.1);
        border-color: rgba(255, 215, 0, 0.5);
        color: var(--primary-gold);
        transform: translateY(-2px);
      }

      /* Enhanced Text Elements */
      h1, h2, h3, h4, h5, h6 {
        background: linear-gradient(135deg, var(--primary-gold), var(--primary-orange));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: none;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
        margin-bottom: 16px;
      }

      .text-primary, .primary-text {
        color: var(--primary-gold) !important;
        text-shadow: var(--text-shadow);
      }

      .text-success, .success-text {
        color: var(--primary-green) !important;
        text-shadow: 0 0 10px rgba(0, 255, 65, 0.3);
      }

      .text-danger, .danger-text {
        color: var(--primary-orange) !important;
        text-shadow: 0 0 10px rgba(255, 69, 0, 0.3);
      }

      /* Enhanced Alerts */
      .alert, .notification, .toast {
        background: linear-gradient(135deg, 
          rgba(0, 0, 0, 0.9) 0%, 
          rgba(20, 20, 20, 0.95) 100%);
        border: 2px solid var(--primary-gold);
        border-radius: 12px;
        padding: 16px 20px;
        color: white;
        box-shadow: var(--box-shadow-intense);
        backdrop-filter: blur(20px);
        position: relative;
        overflow: hidden;
      }

      .alert::before, .notification::before, .toast::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(180deg, var(--primary-gold), var(--primary-orange));
      }

      /* Enhanced Loading States */
      .loading, .spinner {
        position: relative;
        display: inline-block;
        width: 40px;
        height: 40px;
      }

      .loading::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border: 3px solid rgba(255, 215, 0, 0.3);
        border-top: 3px solid var(--primary-gold);
        border-radius: 50%;
        animation: ultimateSpin 1s linear infinite;
      }

      @keyframes ultimateSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      /* Enhanced Scrollbars */
      ::-webkit-scrollbar {
        width: 12px;
      }

      ::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.8);
        border-radius: 6px;
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(135deg, var(--primary-gold), var(--primary-orange));
        border-radius: 6px;
        border: 2px solid rgba(0, 0, 0, 0.8);
      }

      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(135deg, var(--primary-orange), var(--primary-gold));
      }

      /* Responsive Enhancements */
      @media (max-width: 768px) {
        .card, .dashboard-card, .metric-card {
          margin-bottom: 16px;
        }
        
        button, .btn {
          padding: 10px 20px;
          font-size: 14px;
        }
        
        h1 { font-size: 28px; }
        h2 { font-size: 24px; }
        h3 { font-size: 20px; }
      }

      /* Accessibility Enhancements */
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }

      /* High Contrast Mode */
      @media (prefers-contrast: high) {
        .card, .dashboard-card, .metric-card {
          border-width: 3px;
        }
        
        button, .btn {
          border: 2px solid white;
        }
      }

      /* Dark Mode Enhancements */
      @media (prefers-color-scheme: dark) {
        :root {
          --accent-glow: rgba(255, 215, 0, 0.4);
        }
      }
    `;

    document.head.appendChild(enhancementStyles);
  }

  setupDynamicBackground() {
    const dynamicBg = document.createElement('div');
    dynamicBg.id = 'dynamic-background';
    dynamicBg.innerHTML = `
      <div class="bg-layer bg-layer-1"></div>
      <div class="bg-layer bg-layer-2"></div>
      <div class="bg-layer bg-layer-3"></div>
      <div class="bg-gradient-overlay"></div>
    `;

    const bgStyles = document.createElement('style');
    bgStyles.textContent = `
      #dynamic-background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        overflow: hidden;
      }

      .bg-layer {
        position: absolute;
        width: 200%;
        height: 200%;
        opacity: 0.03;
      }

      .bg-layer-1 {
        background: radial-gradient(circle at 25% 25%, #ff4500 0%, transparent 50%);
        animation: floatLayer1 20s ease-in-out infinite;
      }

      .bg-layer-2 {
        background: radial-gradient(circle at 75% 75%, #ffd700 0%, transparent 50%);
        animation: floatLayer2 25s ease-in-out infinite reverse;
      }

      .bg-layer-3 {
        background: radial-gradient(circle at 50% 50%, #00ff41 0%, transparent 50%);
        animation: floatLayer3 30s ease-in-out infinite;
      }

      .bg-gradient-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, 
          rgba(0, 0, 0, 0.8) 0%, 
          rgba(0, 0, 0, 0.9) 50%, 
          rgba(0, 0, 0, 0.8) 100%);
      }

      @keyframes floatLayer1 {
        0%, 100% { transform: translate(-10%, -10%) rotate(0deg); }
        50% { transform: translate(-5%, -5%) rotate(5deg); }
      }

      @keyframes floatLayer2 {
        0%, 100% { transform: translate(-5%, -15%) rotate(0deg); }
        50% { transform: translate(-10%, -10%) rotate(-3deg); }
      }

      @keyframes floatLayer3 {
        0%, 100% { transform: translate(-15%, -5%) rotate(0deg); }
        50% { transform: translate(-8%, -12%) rotate(2deg); }
      }
    `;

    document.head.appendChild(bgStyles);
    document.body.prepend(dynamicBg);
  }

  createParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.id = 'particle-system';
    
    // Create floating particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'floating-particle';
      particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: radial-gradient(circle, rgba(255, 215, 0, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particleFloat ${10 + Math.random() * 20}s ease-in-out infinite;
        animation-delay: ${Math.random() * 10}s;
      `;
      particleContainer.appendChild(particle);
    }

    const particleStyles = document.createElement('style');
    particleStyles.textContent = `
      @keyframes particleFloat {
        0%, 100% {
          transform: translateY(0px) translateX(0px) scale(0.5);
          opacity: 0;
        }
        10%, 90% {
          opacity: 1;
        }
        50% {
          transform: translateY(-100px) translateX(50px) scale(1);
          opacity: 0.8;
        }
      }
    `;

    document.head.appendChild(particleStyles);
    document.body.appendChild(particleContainer);
  }

  enhanceExistingElements() {
    // Add glow effects to important elements
    const importantSelectors = [
      'h1', 'h2', '.metric-value', '.price', '.total',
      '.status-active', '.success', '.revenue'
    ];

    importantSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        el.style.textShadow = '0 0 15px rgba(255, 215, 0, 0.5)';
      });
    });

    // Enhanced hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('button, .btn, .card, input, select');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        el.style.transform += ' scale(1.05)';
      });
      
      el.addEventListener('mouseleave', () => {
        el.style.transform = el.style.transform.replace(' scale(1.05)', '');
      });
    });
  }

  setupResponsiveDesign() {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    
    const handleMobileView = (e) => {
      if (e.matches) {
        document.body.classList.add('mobile-optimized');
        this.optimizeForMobile();
      } else {
        document.body.classList.remove('mobile-optimized');
        this.optimizeForDesktop();
      }
    };

    mediaQuery.addListener(handleMobileView);
    handleMobileView(mediaQuery);
  }

  createImmersiveEffects() {
    // Mouse tracking effects
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      // Subtle background shift based on mouse position
      const bgLayers = document.querySelectorAll('.bg-layer');
      bgLayers.forEach((layer, index) => {
        const intensity = (index + 1) * 2;
        layer.style.transform = `translate(${x * intensity}px, ${y * intensity}px)`;
      });
    });

    // Scroll-based parallax effects
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.card, .dashboard-card');
      
      parallaxElements.forEach((el, index) => {
        const speed = 1 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed * 0.05}px)`;
      });
    });
  }

  optimizeForMobile() {
    const mobileStyles = document.createElement('style');
    mobileStyles.id = 'mobile-optimizations';
    mobileStyles.textContent = `
      .mobile-optimized .card,
      .mobile-optimized .dashboard-card {
        margin-bottom: 12px;
        padding: 16px;
      }
      
      .mobile-optimized button,
      .mobile-optimized .btn {
        padding: 12px 20px;
        font-size: 16px;
        min-height: 44px;
      }
      
      .mobile-optimized input,
      .mobile-optimized select {
        padding: 14px 16px;
        font-size: 16px;
        min-height: 44px;
      }
    `;
    
    document.head.appendChild(mobileStyles);
  }

  optimizeForDesktop() {
    const mobileStyles = document.getElementById('mobile-optimizations');
    if (mobileStyles) {
      mobileStyles.remove();
    }
  }

  // Public methods for external control
  toggleVisualEffects() {
    this.visualEffects = !this.visualEffects;
    const particleSystem = document.getElementById('particle-system');
    const dynamicBg = document.getElementById('dynamic-background');
    
    if (this.visualEffects) {
      particleSystem.style.display = 'block';
      dynamicBg.style.display = 'block';
    } else {
      particleSystem.style.display = 'none';
      dynamicBg.style.display = 'none';
    }
  }

  setTheme(themeName) {
    this.currentTheme = themeName;
    document.body.className = document.body.className.replace(/theme-\w+/, '') + ` theme-${themeName}`;
  }

  enhanceElement(element) {
    if (!element) return;
    
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    element.addEventListener('mouseenter', () => {
      element.style.transform = 'translateY(-2px) scale(1.02)';
      element.style.boxShadow = '0 15px 40px rgba(255, 215, 0, 0.3)';
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = 'translateY(0) scale(1)';
      element.style.boxShadow = '';
    });
  }
}

// Initialize the visual perfection engine
const visualEngine = new VisualPerfectionEngine();

// Export globally
window.visualEngine = visualEngine;