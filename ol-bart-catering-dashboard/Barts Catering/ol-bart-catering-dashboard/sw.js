const CACHE_NAME = 'ol-barts-dashboard-v1';
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './main.js',
  './manifest.json'
];

// Install service worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch from cache
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});

// Update service worker
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Handle install prompt
self.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  // Store the event for later use
  window.deferredPrompt = event;
  
  // Show install button/banner
  const installBanner = document.createElement('div');
  installBanner.innerHTML = `
    <div style="position: fixed; top: 0; left: 0; right: 0; background: linear-gradient(135deg, #ff4500, #dc2626); color: white; padding: 12px; text-align: center; z-index: 10000; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
      <span style="margin-right: 15px;">📱 Install Ol' Bart's Dashboard for quick access!</span>
      <button onclick="installApp()" style="background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); color: white; padding: 8px 16px; border-radius: 20px; cursor: pointer; margin-right: 10px;">Install Now</button>
      <button onclick="this.parentElement.parentElement.remove()" style="background: transparent; border: 1px solid rgba(255,255,255,0.3); color: white; padding: 8px 16px; border-radius: 20px; cursor: pointer;">Maybe Later</button>
    </div>
  `;
  document.body.appendChild(installBanner);
  
  setTimeout(() => {
    if (installBanner.parentNode) {
      installBanner.remove();
    }
  }, 10000); // Auto-hide after 10 seconds
});

// Install app function
window.installApp = () => {
  if (window.deferredPrompt) {
    window.deferredPrompt.prompt();
    window.deferredPrompt.userChoice.then(choiceResult => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      }
      window.deferredPrompt = null;
    });
  }
};