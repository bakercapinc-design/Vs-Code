// PWA Installation & Enhanced Visual Effects
let deferredPrompt;

// PWA Install functionality
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  
  // Show install banner with enhanced styling
  const installBanner = document.createElement('div');
  installBanner.id = 'install-banner';
  installBanner.innerHTML = `
    <div style="
      position: fixed; 
      top: 0; 
      left: 0; 
      right: 0; 
      background: linear-gradient(135deg, #ff4500, #dc2626); 
      color: white; 
      padding: 16px; 
      text-align: center; 
      z-index: 10000; 
      box-shadow: 0 4px 20px rgba(255,69,0,0.4);
      animation: bannerSlide 0.5s ease-out;
    ">
      <div style="max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: center; gap: 20px; flex-wrap: wrap;">
        <span style="font-size: 24px;">📱</span>
        <span style="font-weight: 700; font-size: 18px;">Install Ol' Bart's Dashboard for instant access!</span>
        <button id="install-btn" style="
          background: rgba(255,255,255,0.2); 
          border: 2px solid rgba(255,255,255,0.4); 
          color: white; 
          padding: 12px 24px; 
          border-radius: 25px; 
          cursor: pointer; 
          font-weight: 700;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        " onmouseover="this.style.background='rgba(255,255,255,0.3)'" onmouseout="this.style.background='rgba(255,255,255,0.2)'">
          Install Now
        </button>
        <button id="dismiss-btn" style="
          background: transparent; 
          border: 2px solid rgba(255,255,255,0.3); 
          color: white; 
          padding: 12px 20px; 
          border-radius: 25px; 
          cursor: pointer;
          transition: all 0.3s ease;
        " onmouseover="this.style.borderColor='rgba(255,255,255,0.6)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.3)'">
          Maybe Later
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(installBanner);
  
  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes bannerSlide {
      from { transform: translateY(-100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  
  // Install button handler
  document.getElementById('install-btn').addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to install prompt: ${outcome}`);
      deferredPrompt = null;
      installBanner.remove();
    }
  });
  
  // Dismiss button handler
  document.getElementById('dismiss-btn').addEventListener('click', () => {
    installBanner.remove();
  });
  
  // Auto-hide after 15 seconds
  setTimeout(() => {
    if (installBanner.parentNode) {
      installBanner.remove();
    }
  }, 15000);
});

// Handle successful installation
window.addEventListener('appinstalled', (evt) => {
  console.log('Ol\' Bart\'s Dashboard has been installed successfully!');
  // Show success message
  const successMsg = document.createElement('div');
  successMsg.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #00ff41, #00cc33);
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(0,255,65,0.3);
      z-index: 10000;
      font-weight: 700;
      animation: successPop 0.5s ease-out;
    ">
      🎉 Dashboard installed successfully!
    </div>
  `;
  
  document.body.appendChild(successMsg);
  setTimeout(() => successMsg.remove(), 4000);
});

// Enhanced Visual Effects for Dark Theme
function initializeEnhancedEffects() {
  // Add particle effect to background
  const particleContainer = document.createElement('div');
  particleContainer.id = 'particle-container';
  particleContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
  `;
  
  // Create floating particles
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      background: ${['#ff4500', '#7c3aed', '#0066ff', '#ff6600'][Math.floor(Math.random() * 4)]};
      border-radius: 50%;
      opacity: ${Math.random() * 0.5 + 0.2};
      animation: float ${Math.random() * 20 + 15}s linear infinite;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      box-shadow: 0 0 10px currentColor;
    `;
    particleContainer.appendChild(particle);
  }
  
  document.body.appendChild(particleContainer);
  
  // Add floating animation
  const floatStyles = document.createElement('style');
  floatStyles.textContent = `
    @keyframes float {
      0% { transform: translateY(100vh) translateX(0) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px) rotate(360deg); opacity: 0; }
    }
    
    @keyframes successPop {
      0% { transform: translateX(100%) scale(0.8); opacity: 0; }
      100% { transform: translateX(0) scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(floatStyles);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeEnhancedEffects);

// Enhanced color schemes and dynamic theming
function enhanceColorSchemes() {
  // Create dynamic color shifting
  setInterval(() => {
    const colors = ['#ff4500', '#7c3aed', '#0066ff', '#ff6600', '#dc143c'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Update theme color meta tag
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.content = randomColor;
    }
  }, 30000); // Change every 30 seconds
}

// Initialize color enhancement
document.addEventListener('DOMContentLoaded', enhanceColorSchemes);