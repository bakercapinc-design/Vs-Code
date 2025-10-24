// Advanced Analytics & Business Intelligence System
class AdvancedAnalytics {
  constructor() {
    this.dataPoints = new Map();
    this.insights = [];
    this.predictions = {};
    this.realTimeData = {};
    this.init();
  }

  init() {
    this.setupRealTimeTracking();
    this.createAdvancedDashboard();
    this.initializePredictiveAnalytics();
    this.setupBusinessIntelligence();
    this.createInsightsEngine();
    this.setupDataVisualization();
  }

  setupRealTimeTracking() {
    // Simulate real-time business data
    this.startDataCollection();
    this.createDataStreams();
    this.setupEventTracking();
  }

  startDataCollection() {
    setInterval(() => {
      this.collectBusinessMetrics();
      this.updatePredictions();
      this.generateInsights();
    }, 5000); // Update every 5 seconds
  }

  collectBusinessMetrics() {
    const now = new Date();
    const metrics = {
      timestamp: now.toISOString(),
      revenue: this.simulateRevenue(),
      orders: this.simulateOrders(),
      efficiency: this.simulateEfficiency(),
      customerSatisfaction: this.simulateCustomerSatisfaction(),
      staffProductivity: this.simulateStaffProductivity(),
      inventoryLevels: this.simulateInventoryLevels(),
      weatherImpact: this.simulateWeatherImpact(),
      marketTrends: this.simulateMarketTrends()
    };

    this.dataPoints.set(now.getTime(), metrics);
    this.realTimeData = metrics;
    this.updateAnalyticsDashboard();
  }

  createAdvancedDashboard() {
    const analyticsHub = document.createElement('div');
    analyticsHub.id = 'analytics-hub';
    analyticsHub.innerHTML = `
      <div class="analytics-header">
        <h3>📊 Business Intelligence Hub</h3>
        <div class="analytics-controls">
          <button onclick="analytics.exportReport()">📋 Export</button>
          <button onclick="analytics.generateInsights()">💡 Insights</button>
          <button onclick="analytics.toggleFullscreen()">⛶ Fullscreen</button>
        </div>
      </div>
      
      <div class="analytics-grid">
        <div class="analytics-card revenue-card">
          <div class="card-header">
            <span class="card-icon">💰</span>
            <span class="card-title">Revenue Analytics</span>
          </div>
          <div class="card-content">
            <div class="primary-metric">$<span id="current-revenue">0</span></div>
            <div class="metric-trend" id="revenue-trend">+0%</div>
            <div class="mini-chart" id="revenue-chart-mini"></div>
          </div>
        </div>
        
        <div class="analytics-card orders-card">
          <div class="card-header">
            <span class="card-icon">📦</span>
            <span class="card-title">Order Analytics</span>
          </div>
          <div class="card-content">
            <div class="primary-metric"><span id="current-orders">0</span></div>
            <div class="metric-trend" id="orders-trend">+0%</div>
            <div class="mini-chart" id="orders-chart-mini"></div>
          </div>
        </div>
        
        <div class="analytics-card efficiency-card">
          <div class="card-header">
            <span class="card-icon">⚡</span>
            <span class="card-title">Efficiency Score</span>
          </div>
          <div class="card-content">
            <div class="primary-metric"><span id="efficiency-score">0</span>%</div>
            <div class="efficiency-breakdown">
              <div class="efficiency-item">
                <span>Kitchen:</span> <span id="kitchen-efficiency">0%</span>
              </div>
              <div class="efficiency-item">
                <span>Delivery:</span> <span id="delivery-efficiency">0%</span>
              </div>
              <div class="efficiency-item">
                <span>Staff:</span> <span id="staff-efficiency">0%</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="analytics-card insights-card">
          <div class="card-header">
            <span class="card-icon">🔮</span>
            <span class="card-title">AI Insights</span>
          </div>
          <div class="card-content">
            <div id="insights-list">
              <div class="insight-item">Analyzing data...</div>
            </div>
          </div>
        </div>
        
        <div class="analytics-card predictions-card">
          <div class="card-header">
            <span class="card-icon">📈</span>
            <span class="card-title">Predictions</span>
          </div>
          <div class="card-content">
            <div class="prediction-item">
              <span class="prediction-label">Tomorrow's Revenue:</span>
              <span class="prediction-value" id="revenue-prediction">$0</span>
            </div>
            <div class="prediction-item">
              <span class="prediction-label">Peak Hours:</span>
              <span class="prediction-value" id="peak-prediction">12-2 PM</span>
            </div>
            <div class="prediction-item">
              <span class="prediction-label">Staff Needed:</span>
              <span class="prediction-value" id="staff-prediction">0</span>
            </div>
          </div>
        </div>
        
        <div class="analytics-card alerts-card">
          <div class="card-header">
            <span class="card-icon">⚠️</span>
            <span class="card-title">Smart Alerts</span>
          </div>
          <div class="card-content">
            <div id="alerts-list">
              <div class="alert-item alert-info">System monitoring active</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="analytics-footer">
        <div class="data-freshness">
          Last updated: <span id="last-updated">Never</span>
        </div>
        <div class="analytics-stats">
          Data points: <span id="data-points-count">0</span> | 
          Insights generated: <span id="insights-count">0</span>
        </div>
      </div>
    `;

    analyticsHub.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0);
      width: 90vw;
      max-width: 1200px;
      height: 80vh;
      background: linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(26,26,26,0.95) 100%);
      border: 2px solid #0066ff;
      border-radius: 20px;
      padding: 20px;
      color: white;
      z-index: 10050;
      backdrop-filter: blur(20px);
      box-shadow: 0 25px 80px rgba(0,0,0,0.5);
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      overflow-y: auto;
      display: none;
    `;

    document.body.appendChild(analyticsHub);
    this.setupAnalyticsInteractions();
  }

  updateAnalyticsDashboard() {
    if (!this.realTimeData) return;

    // Update revenue
    document.getElementById('current-revenue')?.textContent = 
      this.realTimeData.revenue?.toLocaleString();
    
    // Update orders
    document.getElementById('current-orders')?.textContent = 
      this.realTimeData.orders;
    
    // Update efficiency
    document.getElementById('efficiency-score')?.textContent = 
      Math.round(this.realTimeData.efficiency);
    
    document.getElementById('kitchen-efficiency')?.textContent = 
      Math.round(this.realTimeData.efficiency * 0.9);
    
    document.getElementById('delivery-efficiency')?.textContent = 
      Math.round(this.realTimeData.efficiency * 1.1);
    
    document.getElementById('staff-efficiency')?.textContent = 
      Math.round(this.realTimeData.staffProductivity);

    // Update last updated timestamp
    document.getElementById('last-updated')?.textContent = 
      new Date().toLocaleTimeString();
    
    // Update data points count
    document.getElementById('data-points-count')?.textContent = 
      this.dataPoints.size;
  }

  initializePredictiveAnalytics() {
    this.setupDemandPrediction();
    this.setupRevenueForecasting();
    this.setupStaffOptimization();
    this.setupInventoryPrediction();
  }

  setupDemandPrediction() {
    // Analyze historical patterns
    setInterval(() => {
      const prediction = this.predictDemand();
      this.updatePredictionDisplay('revenue-prediction', `$${prediction.revenue.toLocaleString()}`);
      this.updatePredictionDisplay('peak-prediction', prediction.peakHours);
      this.updatePredictionDisplay('staff-prediction', prediction.staffNeeded);
    }, 10000);
  }

  predictDemand() {
    const currentHour = new Date().getHours();
    const dayOfWeek = new Date().getDay();
    
    // Simulate sophisticated prediction algorithm
    const baseRevenue = 2000;
    const hourMultiplier = this.getHourMultiplier(currentHour);
    const dayMultiplier = this.getDayMultiplier(dayOfWeek);
    const weatherMultiplier = this.realTimeData.weatherImpact || 1;
    
    return {
      revenue: Math.round(baseRevenue * hourMultiplier * dayMultiplier * weatherMultiplier),
      peakHours: this.predictPeakHours(),
      staffNeeded: this.calculateStaffNeeds()
    };
  }

  generateInsights() {
    const insights = [];
    
    // Revenue insights
    if (this.realTimeData.revenue > 3000) {
      insights.push({
        type: 'success',
        message: '🎉 Revenue 20% above average today!',
        action: 'Consider expanding today\'s menu'
      });
    }
    
    // Efficiency insights
    if (this.realTimeData.efficiency < 80) {
      insights.push({
        type: 'warning',
        message: '⚠️ Efficiency below optimal level',
        action: 'Review kitchen workflow'
      });
    }
    
    // Staff insights
    if (this.realTimeData.staffProductivity > 95) {
      insights.push({
        type: 'info',
        message: '👥 Team performing exceptionally well',
        action: 'Consider staff recognition program'
      });
    }
    
    // Market insights
    if (this.realTimeData.marketTrends > 1.1) {
      insights.push({
        type: 'opportunity',
        message: '📈 Market trending up - great time for promotion',
        action: 'Launch targeted marketing campaign'
      });
    }
    
    this.insights = insights;
    this.updateInsightsDisplay();
  }

  updateInsightsDisplay() {
    const insightsList = document.getElementById('insights-list');
    if (!insightsList) return;
    
    insightsList.innerHTML = this.insights.map(insight => `
      <div class="insight-item insight-${insight.type}">
        <div class="insight-message">${insight.message}</div>
        <div class="insight-action">${insight.action}</div>
      </div>
    `).join('') || '<div class="insight-item">No insights available</div>';
    
    // Update insights count
    document.getElementById('insights-count')?.textContent = this.insights.length;
  }

  setupBusinessIntelligence() {
    // Advanced business metrics
    this.createCompetitiveAnalysis();
    this.setupCustomerAnalytics();
    this.createProfitabilityAnalysis();
  }

  createCompetitiveAnalysis() {
    const competitorData = {
      pricing: this.analyzeCompetitorPricing(),
      marketShare: this.analyzeMarketShare(),
      customerSentiment: this.analyzeCustomerSentiment()
    };
    
    this.addBusinessAlert('competitive', 
      `Competitor analysis: Your pricing is ${competitorData.pricing}% competitive`);
  }

  addBusinessAlert(type, message) {
    const alertsList = document.getElementById('alerts-list');
    if (!alertsList) return;
    
    const alertElement = document.createElement('div');
    alertElement.className = `alert-item alert-${type}`;
    alertElement.textContent = message;
    alertsList.appendChild(alertElement);
    
    // Remove old alerts (keep only last 5)
    while (alertsList.children.length > 5) {
      alertsList.removeChild(alertsList.firstChild);
    }
  }

  setupDataVisualization() {
    // Create real-time mini charts
    this.createMiniChart('revenue-chart-mini', 'revenue');
    this.createMiniChart('orders-chart-mini', 'orders');
  }

  createMiniChart(elementId, dataType) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Simple ASCII-style chart
    const data = this.getRecentData(dataType, 10);
    const sparkline = this.generateSparkline(data);
    element.innerHTML = sparkline;
  }

  generateSparkline(data) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    return data.map(value => {
      const height = Math.round(((value - min) / range) * 8) + 1;
      return `<span style="height: ${height * 2}px; background: #00ff41; width: 3px; display: inline-block; margin: 0 1px;"></span>`;
    }).join('');
  }

  // Simulation methods for realistic data
  simulateRevenue() {
    const base = 2500;
    const timeVariation = Math.sin(Date.now() / 1000000) * 500;
    const randomVariation = (Math.random() - 0.5) * 200;
    return Math.max(0, base + timeVariation + randomVariation);
  }

  simulateOrders() {
    const base = 25;
    const timeVariation = Math.sin(Date.now() / 800000) * 10;
    const randomVariation = (Math.random() - 0.5) * 5;
    return Math.max(0, Math.round(base + timeVariation + randomVariation));
  }

  simulateEfficiency() {
    const base = 85;
    const variation = (Math.random() - 0.5) * 20;
    return Math.max(40, Math.min(100, base + variation));
  }

  simulateCustomerSatisfaction() {
    return 85 + (Math.random() - 0.5) * 20;
  }

  simulateStaffProductivity() {
    return 88 + (Math.random() - 0.5) * 15;
  }

  simulateInventoryLevels() {
    return {
      meat: 75 + (Math.random() - 0.5) * 30,
      vegetables: 80 + (Math.random() - 0.5) * 25,
      supplies: 90 + (Math.random() - 0.5) * 20
    };
  }

  simulateWeatherImpact() {
    // Simulate weather affecting business
    const weather = ['sunny', 'cloudy', 'rainy', 'stormy'][Math.floor(Math.random() * 4)];
    const impacts = { sunny: 1.2, cloudy: 1.0, rainy: 0.8, stormy: 0.6 };
    return impacts[weather];
  }

  simulateMarketTrends() {
    return 0.9 + (Math.random() * 0.3); // 0.9 to 1.2 multiplier
  }

  // Utility methods
  getHourMultiplier(hour) {
    const hourMultipliers = {
      11: 1.3, 12: 1.5, 13: 1.4, // Lunch rush
      18: 1.2, 19: 1.4, 20: 1.3  // Dinner rush
    };
    return hourMultipliers[hour] || 0.8;
  }

  getDayMultiplier(day) {
    const dayMultipliers = [0.9, 1.0, 1.0, 1.0, 1.2, 1.4, 1.3]; // Sun-Sat
    return dayMultipliers[day];
  }

  showAnalytics() {
    const hub = document.getElementById('analytics-hub');
    if (hub) {
      hub.style.display = 'block';
      setTimeout(() => {
        hub.style.transform = 'translate(-50%, -50%) scale(1)';
      }, 10);
    }
  }

  hideAnalytics() {
    const hub = document.getElementById('analytics-hub');
    if (hub) {
      hub.style.transform = 'translate(-50%, -50%) scale(0)';
      setTimeout(() => {
        hub.style.display = 'none';
      }, 500);
    }
  }

  exportReport() {
    const report = this.generateReport();
    this.downloadReport(report);
    this.showNotification('Report Exported', '📋 Analytics report downloaded successfully!');
  }

  generateReport() {
    return {
      timestamp: new Date().toISOString(),
      summary: this.realTimeData,
      insights: this.insights,
      predictions: this.predictions,
      dataPoints: Array.from(this.dataPoints.values()).slice(-100) // Last 100 points
    };
  }

  downloadReport(report) {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  showNotification(title, message) {
    if (window.helpSystem) {
      return window.helpSystem.showNotification(title, message);
    }
  }
}

// Enhanced CSS for analytics
const analyticsStyles = document.createElement('style');
analyticsStyles.textContent = `
  .analytics-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #0066ff;
  }
  
  .analytics-controls {
    display: flex;
    gap: 10px;
  }
  
  .analytics-controls button {
    padding: 8px 12px;
    background: linear-gradient(135deg, #0066ff, #0052cc);
    border: none;
    color: white;
    border-radius: 6px;
    cursor: pointer;
    font-size: 12px;
    transition: all 0.2s ease;
  }
  
  .analytics-controls button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,102,255,0.3);
  }
  
  .analytics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px;
    margin-bottom: 20px;
  }
  
  .analytics-card {
    background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 16px;
    transition: all 0.3s ease;
  }
  
  .analytics-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0,102,255,0.2);
    border-color: #0066ff;
  }
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    font-weight: bold;
  }
  
  .card-icon {
    font-size: 20px;
  }
  
  .primary-metric {
    font-size: 28px;
    font-weight: bold;
    color: #00ff41;
    margin-bottom: 4px;
  }
  
  .metric-trend {
    font-size: 14px;
    color: #00ff41;
    margin-bottom: 12px;
  }
  
  .mini-chart {
    height: 20px;
    display: flex;
    align-items: end;
    gap: 1px;
  }
  
  .efficiency-breakdown {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
  }
  
  .efficiency-item {
    display: flex;
    justify-content: space-between;
  }
  
  .insight-item {
    margin: 8px 0;
    padding: 8px;
    border-radius: 6px;
    font-size: 12px;
  }
  
  .insight-success {
    background: rgba(0,255,65,0.1);
    border-left: 3px solid #00ff41;
  }
  
  .insight-warning {
    background: rgba(255,170,0,0.1);
    border-left: 3px solid #ffaa00;
  }
  
  .insight-info {
    background: rgba(0,102,255,0.1);
    border-left: 3px solid #0066ff;
  }
  
  .insight-opportunity {
    background: rgba(124,58,237,0.1);
    border-left: 3px solid #7c3aed;
  }
  
  .insight-message {
    font-weight: bold;
    margin-bottom: 4px;
  }
  
  .insight-action {
    font-size: 11px;
    opacity: 0.8;
  }
  
  .prediction-item {
    display: flex;
    justify-content: space-between;
    margin: 6px 0;
    font-size: 12px;
  }
  
  .prediction-value {
    color: #00ff41;
    font-weight: bold;
  }
  
  .alert-item {
    margin: 4px 0;
    padding: 6px;
    border-radius: 4px;
    font-size: 11px;
  }
  
  .alert-competitive {
    background: rgba(255,69,0,0.1);
    border-left: 2px solid #ff4500;
  }
  
  .alert-info {
    background: rgba(0,102,255,0.1);
    border-left: 2px solid #0066ff;
  }
  
  .analytics-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 10px;
    border-top: 1px solid rgba(255,255,255,0.1);
    font-size: 12px;
    opacity: 0.7;
  }
`;

document.head.appendChild(analyticsStyles);

// Initialize analytics system
const analytics = new AdvancedAnalytics();

// Export globally
window.analytics = analytics;