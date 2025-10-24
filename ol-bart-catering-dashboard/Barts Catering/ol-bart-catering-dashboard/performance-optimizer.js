// Advanced Performance & UX Optimization System
class PerformanceOptimizer {
  constructor() {
    this.performanceMetrics = {};
    this.optimizations = new Map();
    this.userPreferences = {};
    this.init();
  }

  init() {
    this.setupPerformanceMonitoring();
    this.initializeLazyLoading();
    this.setupIntelligentCaching();
    this.createAdaptiveInterface();
    this.setupPredictiveLoading();
    this.initializeAccessibilityEnhancements();
    this.createAdvancedAnimations();
  }

  setupPerformanceMonitoring() {
    // Monitor Core Web Vitals
    this.monitorLargestContentfulPaint();
    this.monitorFirstInputDelay();
    this.monitorCumulativeLayoutShift();
    this.createPerformanceWidget();
  }

  createPerformanceWidget() {
    const perfWidget = document.createElement('div');
    perfWidget.id = 'performance-widget';
    perfWidget.innerHTML = `
      <div class="perf-header">
        <span>⚡ Performance</span>
        <button class="perf-toggle">📊</button>
      </div>
      <div class="perf-content">
        <div class="perf-metric">
          <span class="perf-label">FPS:</span>
          <span class="perf-value" id="fps-counter">60</span>
        </div>
        <div class="perf-metric">
          <span class="perf-label">Memory:</span>
          <span class="perf-value" id="memory-usage">0MB</span>
        </div>
        <div class="perf-metric">
          <span class="perf-label">Load Time:</span>
          <span class="perf-value" id="load-time">0ms</span>
        </div>
        <div class="perf-actions">
          <button onclick="perfOptimizer.optimizePerformance()">🚀 Boost</button>
          <button onclick="perfOptimizer.clearCache()">🧹 Clear</button>
        </div>
      </div>
    `;

    perfWidget.style.cssText = `
      position: fixed;
      top: 150px;
      right: 20px;
      width: 180px;
      background: linear-gradient(135deg, rgba(0,255,65,0.1) 0%, rgba(0,204,51,0.1) 100%);
      border: 2px solid #00ff41;
      border-radius: 12px;
      padding: 12px;
      color: white;
      font-size: 12px;
      z-index: 9996;
      backdrop-filter: blur(15px);
      transform: translateX(200px);
      transition: all 0.3s ease;
    `;

    document.body.appendChild(perfWidget);

    // Show widget after delay
    setTimeout(() => {
      perfWidget.style.transform = 'translateX(0)';
    }, 4000);

    this.startPerformanceTracking();
  }

  startPerformanceTracking() {
    let lastTime = performance.now();
    let frameCount = 0;

    const trackFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        document.getElementById('fps-counter').textContent = fps;
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(trackFPS);
    };

    trackFPS();

    // Track memory usage
    if (performance.memory) {
      setInterval(() => {
        const memoryMB = Math.round(performance.memory.usedJSHeapSize / 1048576);
        document.getElementById('memory-usage').textContent = memoryMB + 'MB';
      }, 2000);
    }

    // Track load time
    window.addEventListener('load', () => {
      const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
      document.getElementById('load-time').textContent = loadTime + 'ms';
    });
  }

  initializeLazyLoading() {
    // Intersection Observer for lazy loading
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          observer.unobserve(img);
        }
      });
    });

    // Observe all lazy images
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });

    // Lazy load content sections
    this.setupContentLazyLoading();
  }

  setupContentLazyLoading() {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('loaded');
          this.loadSectionContent(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.dashboard-section').forEach(section => {
      sectionObserver.observe(section);
    });
  }

  createAdaptiveInterface() {
    // Detect device capabilities
    this.detectDeviceCapabilities();
    
    // Adaptive quality based on performance
    this.setupAdaptiveQuality();
    
    // Smart resource management
    this.setupResourceManagement();
  }

  detectDeviceCapabilities() {
    const capabilities = {
      cores: navigator.hardwareConcurrency || 4,
      memory: navigator.deviceMemory || 4,
      connection: navigator.connection?.effectiveType || '4g',
      battery: null
    };

    // Battery API
    if ('getBattery' in navigator) {
      navigator.getBattery().then(battery => {
        capabilities.battery = {
          level: battery.level,
          charging: battery.charging
        };
        this.adjustForBattery(capabilities.battery);
      });
    }

    this.optimizeForDevice(capabilities);
  }

  optimizeForDevice(capabilities) {
    // Low-end device optimizations
    if (capabilities.cores <= 2 || capabilities.memory <= 2) {
      this.enableLowEndMode();
    }

    // Slow connection optimizations
    if (capabilities.connection === 'slow-2g' || capabilities.connection === '2g') {
      this.enableDataSaverMode();
    }

    // High-end device enhancements
    if (capabilities.cores >= 8 && capabilities.memory >= 8) {
      this.enableHighEndFeatures();
    }
  }

  enableLowEndMode() {
    document.body.classList.add('low-end-mode');
    this.showNotification('Performance Mode', '🔋 Optimized for your device - some visual effects reduced for better performance.');
  }

  enableDataSaverMode() {
    document.body.classList.add('data-saver-mode');
    this.showNotification('Data Saver', '📱 Data saver mode active - reduced bandwidth usage.');
  }

  setupPredictiveLoading() {
    // Track user navigation patterns
    this.navigationPatterns = new Map();
    this.setupNavigationTracking();
    
    // Preload likely next sections
    this.setupPredictivePreloading();
  }

  setupNavigationTracking() {
    let currentPage = 'home';
    
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[onclick*="showPage"]');
      if (link) {
        const targetPage = this.extractPageFromOnclick(link.getAttribute('onclick'));
        
        if (!this.navigationPatterns.has(currentPage)) {
          this.navigationPatterns.set(currentPage, new Map());
        }
        
        const fromPageMap = this.navigationPatterns.get(currentPage);
        fromPageMap.set(targetPage, (fromPageMap.get(targetPage) || 0) + 1);
        
        currentPage = targetPage;
      }
    });
  }

  initializeAccessibilityEnhancements() {
    this.setupKeyboardNavigation();
    this.createAccessibilityWidget();
    this.setupScreenReaderSupport();
    this.addHighContrastMode();
  }

  createAccessibilityWidget() {
    const a11yWidget = document.createElement('div');
    a11yWidget.id = 'accessibility-widget';
    a11yWidget.innerHTML = `
      <button class="a11y-toggle" title="Accessibility Options">♿</button>
      <div class="a11y-panel">
        <h3>Accessibility Options</h3>
        <div class="a11y-option">
          <label><input type="checkbox" id="high-contrast-toggle"> High Contrast</label>
        </div>
        <div class="a11y-option">
          <label><input type="checkbox" id="large-text-toggle"> Large Text</label>
        </div>
        <div class="a11y-option">
          <label><input type="checkbox" id="reduced-motion-toggle"> Reduce Motion</label>
        </div>
        <div class="a11y-option">
          <label><input type="checkbox" id="keyboard-nav-toggle"> Keyboard Navigation</label>
        </div>
        <div class="a11y-option">
          <label><input type="checkbox" id="screen-reader-toggle"> Screen Reader Mode</label>
        </div>
        <div class="a11y-slider">
          <label>Font Size: <input type="range" id="font-size-slider" min="12" max="24" value="16"></label>
        </div>
      </div>
    `;

    a11yWidget.style.cssText = `
      position: fixed;
      bottom: 280px;
      right: 30px;
      z-index: 10000;
    `;

    document.body.appendChild(a11yWidget);
    this.setupAccessibilityHandlers();
  }

  setupAccessibilityHandlers() {
    // High contrast toggle
    document.getElementById('high-contrast-toggle').addEventListener('change', (e) => {
      document.body.classList.toggle('high-contrast', e.target.checked);
    });

    // Large text toggle
    document.getElementById('large-text-toggle').addEventListener('change', (e) => {
      document.body.classList.toggle('large-text', e.target.checked);
    });

    // Reduced motion
    document.getElementById('reduced-motion-toggle').addEventListener('change', (e) => {
      document.body.classList.toggle('reduced-motion', e.target.checked);
    });

    // Font size slider
    document.getElementById('font-size-slider').addEventListener('input', (e) => {
      document.documentElement.style.fontSize = e.target.value + 'px';
    });
  }

  createAdvancedAnimations() {
    // Intersection-based animations
    this.setupScrollAnimations();
    
    // Physics-based transitions
    this.setupPhysicsAnimations();
    
    // Micro-interactions
    this.setupMicroInteractions();
  }

  setupScrollAnimations() {
    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1 });

    // Add animation classes to elements
    document.querySelectorAll('.dashboard-section, .metric-card, .workflow-card').forEach(el => {
      el.classList.add('animate-on-scroll');
      animationObserver.observe(el);
    });
  }

  setupMicroInteractions() {
    // Button hover effects
    document.querySelectorAll('button, .cmd-action').forEach(button => {
      button.addEventListener('mouseenter', (e) => {
        e.target.style.transform = 'translateY(-2px) scale(1.02)';
      });
      
      button.addEventListener('mouseleave', (e) => {
        e.target.style.transform = 'translateY(0) scale(1)';
      });
      
      button.addEventListener('mousedown', (e) => {
        e.target.style.transform = 'translateY(1px) scale(0.98)';
      });
      
      button.addEventListener('mouseup', (e) => {
        e.target.style.transform = 'translateY(-2px) scale(1.02)';
      });
    });
  }

  // Performance optimization methods
  optimizePerformance() {
    // Clear unused DOM elements
    this.cleanupUnusedElements();
    
    // Optimize images
    this.optimizeImages();
    
    // Garbage collection simulation
    this.simulateGarbageCollection();
    
    this.showNotification('Performance Boosted', '🚀 Dashboard optimized! Memory cleaned and animations enhanced.');
  }

  clearCache() {
    // Clear browser cache
    if ('caches' in window) {
      caches.keys().then(names => {
        names.forEach(name => {
          caches.delete(name);
        });
      });
    }
    
    // Clear local storage optimization data
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('perf-')) {
        localStorage.removeItem(key);
      }
    });
    
    this.showNotification('Cache Cleared', '🧹 All cached data cleared. Fresh start initiated!');
  }

  showNotification(title, message) {
    if (window.helpSystem) {
      return window.helpSystem.showNotification(title, message);
    }
  }
}

// Enhanced CSS for performance features
const perfStyles = document.createElement('style');
perfStyles.textContent = `
  /* Performance Widget */
  .perf-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    font-weight: bold;
  }
  
  .perf-metric {
    display: flex;
    justify-content: space-between;
    margin: 4px 0;
  }
  
  .perf-value {
    color: #00ff41;
    font-weight: bold;
  }
  
  .perf-actions {
    display: flex;
    gap: 4px;
    margin-top: 8px;
  }
  
  .perf-actions button {
    flex: 1;
    padding: 4px 6px;
    border: 1px solid #00ff41;
    background: rgba(0,255,65,0.1);
    color: white;
    border-radius: 4px;
    cursor: pointer;
    font-size: 10px;
  }
  
  /* Accessibility Widget */
  .a11y-toggle {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
    border: none;
    color: white;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 8px 25px rgba(255,107,53,0.3);
  }
  
  .a11y-panel {
    position: absolute;
    bottom: 70px;
    right: 0;
    width: 250px;
    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
    border: 2px solid #ff6b35;
    border-radius: 12px;
    padding: 16px;
    color: white;
    display: none;
  }
  
  .a11y-toggle:hover + .a11y-panel,
  .a11y-panel:hover {
    display: block;
  }
  
  .a11y-option {
    margin: 8px 0;
  }
  
  .a11y-slider {
    margin: 12px 0;
  }
  
  .a11y-slider input[type="range"] {
    width: 100%;
    margin-top: 4px;
  }
  
  /* Performance optimizations */
  .low-end-mode .cmd-action,
  .low-end-mode .help-tooltip {
    transition: none !important;
    animation: none !important;
  }
  
  .data-saver-mode img {
    filter: contrast(0.8) brightness(0.9);
  }
  
  /* Accessibility enhancements */
  .high-contrast {
    filter: contrast(2) brightness(1.2);
  }
  
  .large-text {
    font-size: 1.2em !important;
  }
  
  .reduced-motion * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  /* Scroll animations */
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .animate-on-scroll.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  /* Micro-interactions */
  button, .cmd-action {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
  }
  
  /* Loading states */
  .loading {
    position: relative;
    overflow: hidden;
  }
  
  .loading::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
    animation: loading-shimmer 1.5s infinite;
  }
  
  @keyframes loading-shimmer {
    0% { left: -100%; }
    100% { left: 100%; }
  }
`;

document.head.appendChild(perfStyles);

// Initialize performance optimizer
const perfOptimizer = new PerformanceOptimizer();

// Export globally
window.perfOptimizer = perfOptimizer;