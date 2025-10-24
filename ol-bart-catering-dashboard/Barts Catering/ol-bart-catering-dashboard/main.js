// Workflow Progress Dashboard
function renderWorkflowProgress() {
  const workflowDashboard = document.getElementById('workflow-dashboard');
  if (!workflowDashboard) return;

  const currentJobs = [
    {
      id: 'job-001',
      name: 'Johnson Wedding Reception',
      date: '2025-10-20',
      guests: 150,
      status: 'prep',
      progress: 35,
      stages: [
        { name: 'Planning', completed: true, time: '2 days ago' },
        { name: 'Shopping', completed: true, time: '1 day ago' },
        { name: 'Prep Work', completed: false, time: 'In Progress', current: true },
        { name: 'Cooking', completed: false, time: 'Tomorrow 6 AM' },
        { name: 'Service', completed: false, time: 'Tomorrow 2 PM' },
        { name: 'Cleanup', completed: false, time: 'Tomorrow 8 PM' }
      ]
    },
    {
      id: 'job-002', 
      name: 'Corporate BBQ Lunch',
      date: '2025-10-21',
      guests: 75,
      status: 'planning',
      progress: 15,
      stages: [
        { name: 'Planning', completed: false, time: 'In Progress', current: true },
        { name: 'Shopping', completed: false, time: 'Tomorrow' },
        { name: 'Prep Work', completed: false, time: 'Day after' },
        { name: 'Cooking', completed: false, time: 'Event day 8 AM' },
        { name: 'Service', completed: false, time: 'Event day 12 PM' },
        { name: 'Cleanup', completed: false, time: 'Event day 3 PM' }
      ]
    }
  ];

  const jobCards = currentJobs.map(job => `
    <div class="workflow-card ${job.status}">
      <div class="workflow-header">
        <h3>${job.name}</h3>
        <div class="job-meta">
          <span class="job-date">📅 ${job.date}</span>
          <span class="job-guests">👥 ${job.guests} guests</span>
        </div>
      </div>
      <div class="progress-section">
        <div class="progress-label">Overall Progress: ${job.progress}%</div>
        <div class="progress-bar-container">
          <div class="progress-bar-fill" style="width: ${job.progress}%"></div>
        </div>
      </div>
      <div class="workflow-stages">
        ${job.stages.map(stage => `
          <div class="stage ${stage.completed ? 'completed' : ''} ${stage.current ? 'current' : ''}">
            <div class="stage-icon">${stage.completed ? '✅' : stage.current ? '🔄' : '⏳'}</div>
            <div class="stage-info">
              <div class="stage-name">${stage.name}</div>
              <div class="stage-time">${stage.time}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="workflow-actions">
        <button class="btn-primary" onclick="updateJobStatus('${job.id}')">Update Status</button>
        <button class="btn-secondary" onclick="viewJobDetails('${job.id}')">View Details</button>
      </div>
    </div>
  `).join('');

  workflowDashboard.innerHTML = `
    <div class="workflow-overview">
      <div class="overview-stats">
        <div class="stat-card active">
          <div class="stat-number">2</div>
          <div class="stat-label">Active Jobs</div>
        </div>
        <div class="stat-card pending">
          <div class="stat-number">1</div>
          <div class="stat-label">In Prep</div>
        </div>
        <div class="stat-card completed">
          <div class="stat-number">5</div>
          <div class="stat-label">This Month</div>
        </div>
      </div>
    </div>
    <div class="workflow-jobs">
      ${jobCards}
    </div>
  `;
}

// Food Prep Management Dashboard
function renderFoodPrepDashboard() {
  const foodPrepDashboard = document.getElementById('food-prep-dashboard');
  if (!foodPrepDashboard) return;

  const prepItems = [
    {
      item: 'Brisket',
      event: 'Johnson Wedding',
      quantity: '25 lbs',
      prepTime: '2 hours',
      cookTime: '12 hours',
      cookTemp: '225°F',
      startTime: '6:00 AM',
      finishTime: '6:00 PM',
      status: 'prep',
      priority: 'high'
    },
    {
      item: 'Pulled Pork',
      event: 'Johnson Wedding', 
      quantity: '15 lbs',
      prepTime: '1 hour',
      cookTime: '8 hours',
      cookTemp: '250°F',
      startTime: '10:00 AM',
      finishTime: '6:00 PM',
      status: 'ready',
      priority: 'medium'
    },
    {
      item: 'Coleslaw',
      event: 'Johnson Wedding',
      quantity: '5 lbs',
      prepTime: '30 mins',
      cookTime: 'N/A',
      cookTemp: 'Cold',
      startTime: '1:00 PM',
      finishTime: '1:30 PM',
      status: 'pending',
      priority: 'low'
    },
    {
      item: 'BBQ Beans',
      event: 'Corporate Lunch',
      quantity: '3 lbs',
      prepTime: '45 mins',
      cookTime: '2 hours',
      cookTemp: '350°F',
      startTime: '9:00 AM',
      finishTime: '12:00 PM',
      status: 'pending',
      priority: 'medium'
    }
  ];

  const prepTable = `
    <div class="prep-controls">
      <button class="btn-primary" onclick="addPrepItem()">+ Add Item</button>
      <select id="prep-filter" onchange="filterPrepItems(this.value)">
        <option value="all">All Items</option>
        <option value="pending">Pending</option>
        <option value="prep">In Prep</option>
        <option value="cooking">Cooking</option>
        <option value="ready">Ready</option>
      </select>
      <input type="text" id="prep-search" placeholder="Search items..." onkeyup="searchPrepItems(this.value)">
    </div>
    <div class="prep-table-container">
      <table class="prep-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Event</th>
            <th>Quantity</th>
            <th>Prep Time</th>
            <th>Cook Time</th>
            <th>Cook Temp</th>
            <th>Start Time</th>
            <th>Finish Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${prepItems.map((item, index) => `
            <tr class="prep-row ${item.status} priority-${item.priority}">
              <td class="item-name">
                <span class="priority-indicator priority-${item.priority}"></span>
                ${item.item}
              </td>
              <td>${item.event}</td>
              <td class="quantity">${item.quantity}</td>
              <td>${item.prepTime}</td>
              <td>${item.cookTime}</td>
              <td class="temperature">${item.cookTemp}</td>
              <td>${item.startTime}</td>
              <td>${item.finishTime}</td>
              <td>
                <span class="status-badge ${item.status}">${item.status.toUpperCase()}</span>
              </td>
              <td class="actions">
                <button class="btn-sm btn-primary" onclick="updatePrepStatus(${index})">Update</button>
                <button class="btn-sm btn-secondary" onclick="editPrepItem(${index})">Edit</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  foodPrepDashboard.innerHTML = prepTable;
}

// Cook Monitoring Dashboard
function renderCookMonitoringDashboard() {
  const cookDashboard = document.getElementById('cook-monitoring-dashboard');
  if (!cookDashboard) return;

  const cookLogs = [
    {
      item: 'Brisket #1',
      smoker: 'Big Green Egg #1',
      startTime: '6:00 AM',
      currentTime: '2:30 PM', 
      targetTemp: 225,
      currentTemp: 228,
      internalTemp: 165,
      targetInternal: 195,
      timeRemaining: '3.5 hours',
      status: 'cooking',
      lastCheck: '10 mins ago'
    },
    {
      item: 'Pulled Pork',
      smoker: 'Weber Kettle #2',
      startTime: '10:00 AM',
      currentTime: '2:30 PM',
      targetTemp: 250,
      currentTemp: 255,
      internalTemp: 145,
      targetInternal: 195,
      timeRemaining: '4 hours',
      status: 'cooking',
      lastCheck: '5 mins ago'
    }
  ];

  const monitoringCards = cookLogs.map((log, index) => `
    <div class="cook-monitor-card ${log.status}">
      <div class="monitor-header">
        <h3>${log.item}</h3>
        <div class="smoker-info">${log.smoker}</div>
        <div class="cook-time">Started: ${log.startTime}</div>
      </div>
      <div class="temperature-gauges">
        <div class="gauge-container">
          <div class="gauge smoker-temp">
            <div class="gauge-value ${log.currentTemp > log.targetTemp + 10 ? 'high' : log.currentTemp < log.targetTemp - 10 ? 'low' : 'good'}">
              ${log.currentTemp}°F
            </div>
            <div class="gauge-label">Smoker Temp</div>
            <div class="gauge-target">Target: ${log.targetTemp}°F</div>
          </div>
          <div class="gauge internal-temp">
            <div class="gauge-value ${log.internalTemp >= log.targetInternal ? 'ready' : 'cooking'}">
              ${log.internalTemp}°F
            </div>
            <div class="gauge-label">Internal Temp</div>
            <div class="gauge-target">Target: ${log.targetInternal}°F</div>
          </div>
        </div>
        <div class="progress-indicator">
          <div class="time-remaining">
            <strong>${log.timeRemaining}</strong> remaining
          </div>
          <div class="last-check">Last check: ${log.lastCheck}</div>
        </div>
      </div>
      <div class="monitor-actions">
        <button class="btn-sm btn-primary" onclick="logTemperature(${index})">Log Temp</button>
        <button class="btn-sm btn-secondary" onclick="adjustSettings(${index})">Adjust</button>
        <button class="btn-sm btn-success" onclick="markReady(${index})">Mark Ready</button>
      </div>
    </div>
  `).join('');

  const tempLogHistory = `
    <div class="temp-log-section">
      <h3>Temperature Log History</h3>
      <div class="temp-log-table">
        <table class="log-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Item</th>
              <th>Smoker Temp</th>
              <th>Internal Temp</th>
              <th>Notes</th>
              <th>Staff</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>2:25 PM</td><td>Brisket #1</td><td>228°F</td><td>165°F</td><td>Looking good</td><td>Bart</td></tr>
            <tr><td>2:20 PM</td><td>Pulled Pork</td><td>255°F</td><td>145°F</td><td>Adjusted airflow</td><td>Lilly</td></tr>
            <tr><td>2:00 PM</td><td>Brisket #1</td><td>225°F</td><td>160°F</td><td>Perfect bark forming</td><td>Bart</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  cookDashboard.innerHTML = `
    <div class="cook-monitoring-grid">
      ${monitoringCards}
    </div>
    ${tempLogHistory}
    <div class="quick-log-section">
      <h3>Quick Temperature Log</h3>
      <form class="temp-log-form">
        <select name="item" required>
          <option value="">Select Item</option>
          <option value="brisket1">Brisket #1</option>
          <option value="pulledpork">Pulled Pork</option>
        </select>
        <input type="number" name="smokerTemp" placeholder="Smoker Temp °F" required>
        <input type="number" name="internalTemp" placeholder="Internal Temp °F" required>
        <input type="text" name="notes" placeholder="Notes (optional)">
        <button type="submit" class="btn-primary">Log Temperature</button>
      </form>
    </div>
  `;
}
  const checklistDiv = document.getElementById('checklist');
  if (!checklistDiv) return;
  
  // Example checklist data
  let checklists = {
    prep: [
      { task: 'Setup grills and smokers', done: false },
      { task: 'Prep vegetables', done: true },
      { task: 'Season meats', done: false },
      { task: 'Prepare sides', done: false }
    ],
    service: [
      { task: 'Set up buffet tables', done: false },
      { task: 'Heat serving trays', done: false },
      { task: 'Arrange serving utensils', done: false }
    ],
    cleanup: [
      { task: 'Clean grills', done: false },
      { task: 'Pack equipment', done: false },
      { task: 'Dispose of waste', done: false }
    ]
  };

  function renderChecklistContent() {
    const categories = Object.keys(checklists);
    const checklistHTML = categories.map(category => {
      const items = checklists[category].map((item, idx) => 
        `<div class="checklist-item" draggable="true" data-list="${category}" data-idx="${idx}">
          <input type="checkbox" ${item.done ? 'checked' : ''} data-list="${category}" data-idx="${idx}" id="check-${category}-${idx}">
          <label for="check-${category}-${idx}" class="${item.done ? 'done' : ''}">${item.task}</label>
        </div>`
      ).join('');
      
      return `<div class="checklist-category">
        <h4>${category.charAt(0).toUpperCase() + category.slice(1)}</h4>
        <div class="checklist-items" data-list="${category}">${items}</div>
      </div>`;
    }).join('');
    
    checklistDiv.innerHTML = checklistHTML;
  }

  // Initial render
  renderChecklistContent();

  // Add event listeners after rendering
  setTimeout(() => {
    // Checkbox interactivity
    checklistDiv.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', function() {
        const list = this.getAttribute('data-list');
        const idx = parseInt(this.getAttribute('data-idx'));
        checklists[list][idx].done = this.checked;
        renderChecklistContent();
      });
    });

    // Drag-and-drop interactivity
    let draggedItem = null;
    checklistDiv.querySelectorAll('.checklist-item').forEach(item => {
      item.addEventListener('dragstart', function(e) {
        draggedItem = this;
        e.dataTransfer.effectAllowed = 'move';
      });
      item.addEventListener('dragover', function(e) {
        e.preventDefault();
      });
      item.addEventListener('drop', function(e) {
        e.preventDefault();
        if (draggedItem && draggedItem !== this) {
          const list = this.getAttribute('data-list');
          const fromIdx = parseInt(draggedItem.getAttribute('data-idx'));
          const toIdx = parseInt(this.getAttribute('data-idx'));
          const moved = checklists[list].splice(fromIdx, 1)[0];
          checklists[list].splice(toIdx, 0, moved);
          renderChecklistContent();
        }
        draggedItem = null;
      });
    });
  }, 100);
}
// Real-Time Event Tracking Module
function renderEventTracking() {
  const eventProgress = document.getElementById('event-progress');
  if (!eventProgress) return;
  // Example event stats
  const stats = {
    guests: 250,
    checkedIn: 120,
    tasksTotal: 18,
    tasksDone: 7
  };
  const percentCheckedIn = Math.round((stats.checkedIn / stats.guests) * 100);
  const percentTasks = Math.round((stats.tasksDone / stats.tasksTotal) * 100);
  eventProgress.innerHTML =
    '<div class="event-cards">' +
    '  <div class="event-card">' +
    '    <h3>Guests</h3>' +
    '    <div class="event-stat">' + stats.guests + '</div>' +
    '    <div class="progress-bar"><div class="progress" style="width:' + percentCheckedIn + '%"></div></div>' +
    '    <small>' + stats.checkedIn + ' checked in (' + percentCheckedIn + '%)</small>' +
    '  </div>' +
    '  <div class="event-card">' +
    '    <h3>Tasks</h3>' +
    '    <div class="event-stat">' + stats.tasksTotal + '</div>' +
    '    <div class="progress-bar"><div class="progress" style="width:' + percentTasks + '%"></div></div>' +
    '    <small>' + stats.tasksDone + ' done (' + percentTasks + '%)</small>' +
    '  </div>' +
    '  <div class="event-card">' +
    '    <h3>Date</h3>' +
    '    <div class="event-stat">' + new Date().toLocaleDateString() + '</div>' +
    '  </div>' +
    '</div>';
}

// Workflow Progress Dashboard
function renderWorkflowProgress() {
  const workflowDashboard = document.getElementById('workflow-dashboard');
  if (!workflowDashboard) return;

  const currentJobs = [
    {
      id: 'job-001',
      name: 'Johnson Wedding Reception',
      date: '2025-10-20',
      guests: 150,
      status: 'prep',
      progress: 35,
      stages: [
        { name: 'Planning', completed: true, time: '2 days ago' },
        { name: 'Shopping', completed: true, time: '1 day ago' },
        { name: 'Prep Work', completed: false, time: 'In Progress', current: true },
        { name: 'Cooking', completed: false, time: 'Tomorrow 6 AM' },
        { name: 'Service', completed: false, time: 'Tomorrow 2 PM' },
        { name: 'Cleanup', completed: false, time: 'Tomorrow 8 PM' }
      ]
    },
    {
      id: 'job-002', 
      name: 'Corporate BBQ Lunch',
      date: '2025-10-21',
      guests: 75,
      status: 'planning',
      progress: 15,
      stages: [
        { name: 'Planning', completed: false, time: 'In Progress', current: true },
        { name: 'Shopping', completed: false, time: 'Tomorrow' },
        { name: 'Prep Work', completed: false, time: 'Day after' },
        { name: 'Cooking', completed: false, time: 'Event day 8 AM' },
        { name: 'Service', completed: false, time: 'Event day 12 PM' },
        { name: 'Cleanup', completed: false, time: 'Event day 3 PM' }
      ]
    }
  ];

  const jobCards = currentJobs.map(job => `
    <div class="workflow-card ${job.status}">
      <div class="workflow-header">
        <h3>${job.name}</h3>
        <div class="job-meta">
          <span class="job-date">📅 ${job.date}</span>
          <span class="job-guests">👥 ${job.guests} guests</span>
        </div>
      </div>
      <div class="progress-section">
        <div class="progress-label">Overall Progress: ${job.progress}%</div>
        <div class="progress-bar-container">
          <div class="progress-bar-fill" style="width: ${job.progress}%"></div>
        </div>
      </div>
      <div class="workflow-stages">
        ${job.stages.map(stage => `
          <div class="stage ${stage.completed ? 'completed' : ''} ${stage.current ? 'current' : ''}">
            <div class="stage-icon">${stage.completed ? '✅' : stage.current ? '🔄' : '⏳'}</div>
            <div class="stage-info">
              <div class="stage-name">${stage.name}</div>
              <div class="stage-time">${stage.time}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="workflow-actions">
        <button class="btn-primary" onclick="updateJobStatus('${job.id}')">Update Status</button>
        <button class="btn-secondary" onclick="viewJobDetails('${job.id}')">View Details</button>
      </div>
    </div>
  `).join('');

  workflowDashboard.innerHTML = `
    <div class="workflow-overview">
      <div class="overview-stats">
        <div class="stat-card active">
          <div class="stat-number">2</div>
          <div class="stat-label">Active Jobs</div>
        </div>
        <div class="stat-card pending">
          <div class="stat-number">1</div>
          <div class="stat-label">In Prep</div>
        </div>
        <div class="stat-card completed">
          <div class="stat-number">5</div>
          <div class="stat-label">This Month</div>
        </div>
      </div>
    </div>
    <div class="workflow-jobs">
      ${jobCards}
    </div>
  `;
}

// Food Prep Management Dashboard
function renderFoodPrepDashboard() {
  const foodPrepDashboard = document.getElementById('food-prep-dashboard');
  if (!foodPrepDashboard) return;

  const prepItems = [
    {
      item: 'Brisket',
      event: 'Johnson Wedding',
      quantity: '25 lbs',
      prepTime: '2 hours',
      cookTime: '12 hours',
      cookTemp: '225°F',
      startTime: '6:00 AM',
      finishTime: '6:00 PM',
      status: 'prep',
      priority: 'high'
    },
    {
      item: 'Pulled Pork',
      event: 'Johnson Wedding', 
      quantity: '15 lbs',
      prepTime: '1 hour',
      cookTime: '8 hours',
      cookTemp: '250°F',
      startTime: '10:00 AM',
      finishTime: '6:00 PM',
      status: 'ready',
      priority: 'medium'
    },
    {
      item: 'Coleslaw',
      event: 'Johnson Wedding',
      quantity: '5 lbs',
      prepTime: '30 mins',
      cookTime: 'N/A',
      cookTemp: 'Cold',
      startTime: '1:00 PM',
      finishTime: '1:30 PM',
      status: 'pending',
      priority: 'low'
    }
  ];

  const prepTable = `
    <div class="prep-controls">
      <button class="btn-primary" onclick="addPrepItem()">+ Add Item</button>
      <select id="prep-filter" onchange="filterPrepItems(this.value)">
        <option value="all">All Items</option>
        <option value="pending">Pending</option>
        <option value="prep">In Prep</option>
        <option value="cooking">Cooking</option>
        <option value="ready">Ready</option>
      </select>
      <input type="text" id="prep-search" placeholder="Search items..." onkeyup="searchPrepItems(this.value)">
    </div>
    <div class="prep-table-container">
      <table class="prep-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Event</th>
            <th>Quantity</th>
            <th>Prep Time</th>
            <th>Cook Time</th>
            <th>Cook Temp</th>
            <th>Start Time</th>
            <th>Finish Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${prepItems.map((item, index) => `
            <tr class="prep-row ${item.status} priority-${item.priority}">
              <td class="item-name">
                <span class="priority-indicator priority-${item.priority}"></span>
                ${item.item}
              </td>
              <td>${item.event}</td>
              <td class="quantity">${item.quantity}</td>
              <td>${item.prepTime}</td>
              <td>${item.cookTime}</td>
              <td class="temperature">${item.cookTemp}</td>
              <td>${item.startTime}</td>
              <td>${item.finishTime}</td>
              <td>
                <span class="status-badge ${item.status}">${item.status.toUpperCase()}</span>
              </td>
              <td class="actions">
                <button class="btn-sm btn-primary" onclick="updatePrepStatus(${index})">Update</button>
                <button class="btn-sm btn-secondary" onclick="editPrepItem(${index})">Edit</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  foodPrepDashboard.innerHTML = prepTable;
}

// Cook Monitoring Dashboard
function renderCookMonitoringDashboard() {
  const cookDashboard = document.getElementById('cook-monitoring-dashboard');
  if (!cookDashboard) return;

  const cookLogs = [
    {
      item: 'Brisket #1',
      smoker: 'Big Green Egg #1',
      startTime: '6:00 AM',
      currentTime: '2:30 PM', 
      targetTemp: 225,
      currentTemp: 228,
      internalTemp: 165,
      targetInternal: 195,
      timeRemaining: '3.5 hours',
      status: 'cooking',
      lastCheck: '10 mins ago'
    },
    {
      item: 'Pulled Pork',
      smoker: 'Weber Kettle #2',
      startTime: '10:00 AM',
      currentTime: '2:30 PM',
      targetTemp: 250,
      currentTemp: 255,
      internalTemp: 145,
      targetInternal: 195,
      timeRemaining: '4 hours',
      status: 'cooking',
      lastCheck: '5 mins ago'
    }
  ];

  const monitoringCards = cookLogs.map((log, index) => `
    <div class="cook-monitor-card ${log.status}">
      <div class="monitor-header">
        <h3>${log.item}</h3>
        <div class="smoker-info">${log.smoker}</div>
        <div class="cook-time">Started: ${log.startTime}</div>
      </div>
      <div class="temperature-gauges">
        <div class="gauge-container">
          <div class="gauge smoker-temp">
            <div class="gauge-value ${log.currentTemp > log.targetTemp + 10 ? 'high' : log.currentTemp < log.targetTemp - 10 ? 'low' : 'good'}">
              ${log.currentTemp}°F
            </div>
            <div class="gauge-label">Smoker Temp</div>
            <div class="gauge-target">Target: ${log.targetTemp}°F</div>
          </div>
          <div class="gauge internal-temp">
            <div class="gauge-value ${log.internalTemp >= log.targetInternal ? 'ready' : 'cooking'}">
              ${log.internalTemp}°F
            </div>
            <div class="gauge-label">Internal Temp</div>
            <div class="gauge-target">Target: ${log.targetInternal}°F</div>
          </div>
        </div>
        <div class="progress-indicator">
          <div class="time-remaining">
            <strong>${log.timeRemaining}</strong> remaining
          </div>
          <div class="last-check">Last check: ${log.lastCheck}</div>
        </div>
      </div>
      <div class="monitor-actions">
        <button class="btn-sm btn-primary" onclick="logTemperature(${index})">Log Temp</button>
        <button class="btn-sm btn-secondary" onclick="adjustSettings(${index})">Adjust</button>
        <button class="btn-sm btn-success" onclick="markReady(${index})">Mark Ready</button>
      </div>
    </div>
  `).join('');

  cookDashboard.innerHTML = `
    <div class="cook-monitoring-grid">
      ${monitoringCards}
    </div>
    <div class="temp-log-section">
      <h3>Temperature Log History</h3>
      <div class="temp-log-table">
        <table class="log-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Item</th>
              <th>Smoker Temp</th>
              <th>Internal Temp</th>
              <th>Notes</th>
              <th>Staff</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>2:25 PM</td><td>Brisket #1</td><td>228°F</td><td>165°F</td><td>Looking good</td><td>Bart</td></tr>
            <tr><td>2:20 PM</td><td>Pulled Pork</td><td>255°F</td><td>145°F</td><td>Adjusted airflow</td><td>Lilly</td></tr>
            <tr><td>2:00 PM</td><td>Brisket #1</td><td>225°F</td><td>160°F</td><td>Perfect bark forming</td><td>Bart</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Equipment Management Dashboard
function renderEquipmentDashboard() {
  const equipmentDashboard = document.getElementById('equipment-dashboard');
  if (!equipmentDashboard) return;

  const equipment = [
    {
      name: 'Big Green Egg #1',
      type: 'Smoker',
      status: 'active',
      lastMaintenance: '2025-10-01',
      nextMaintenance: '2025-11-01',
      condition: 'excellent',
      location: 'Main Pit Area',
      notes: 'New gasket installed'
    },
    {
      name: 'Weber Kettle #2',
      type: 'Grill',
      status: 'active',
      lastMaintenance: '2025-09-15',
      nextMaintenance: '2025-10-25',
      condition: 'good',
      location: 'Secondary Area',
      notes: 'Needs cleaning'
    },
    {
      name: 'Transport Cooler #1',
      type: 'Storage',
      status: 'needs-repair',
      lastMaintenance: '2025-08-20',
      nextMaintenance: '2025-10-20',
      condition: 'poor',
      location: 'Storage Room',
      notes: 'Broken handle'
    }
  ];

  const equipmentTable = `
    <div class="equipment-controls">
      <button class="btn-primary" onclick="addEquipment()">+ Add Equipment</button>
      <button class="btn-secondary" onclick="scheduleMainteance()">Schedule Maintenance</button>
    </div>
    <div class="equipment-grid">
      ${equipment.map((item, index) => `
        <div class="equipment-card ${item.status} condition-${item.condition}">
          <div class="equipment-header">
            <h3>${item.name}</h3>
            <span class="equipment-type">${item.type}</span>
            <span class="status-indicator ${item.status}">${item.status.replace('-', ' ').toUpperCase()}</span>
          </div>
          <div class="equipment-details">
            <div class="detail-row">
              <span class="label">Location:</span>
              <span class="value">${item.location}</span>
            </div>
            <div class="detail-row">
              <span class="label">Condition:</span>
              <span class="value condition-${item.condition}">${item.condition.toUpperCase()}</span>
            </div>
            <div class="detail-row">
              <span class="label">Next Maintenance:</span>
              <span class="value ${new Date(item.nextMaintenance) < new Date() ? 'overdue' : ''}">${item.nextMaintenance}</span>
            </div>
          </div>
          <div class="equipment-actions">
            <button class="btn-sm btn-primary" onclick="useEquipment(${index})">Use</button>
            <button class="btn-sm btn-secondary" onclick="maintainEquipment(${index})">Maintain</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  equipmentDashboard.innerHTML = equipmentTable;
}

// Enhanced Supplies Dashboard
function renderSuppliesDashboard() {
  const suppliesDashboard = document.getElementById('supplies-dashboard');
  if (!suppliesDashboard) return;

  const supplies = [
    {
      item: 'Hickory Wood Chips',
      category: 'Fuel',
      currentStock: 5,
      unit: 'bags',
      reorderLevel: 10,
      maxStock: 50,
      cost: 12.99,
      supplier: 'BBQ Supply Co'
    },
    {
      item: 'BBQ Rub - House Blend',
      category: 'Seasonings',
      currentStock: 3,
      unit: 'lbs',
      reorderLevel: 5,
      maxStock: 25,
      cost: 15.99,
      supplier: 'Spice Masters'
    },
    {
      item: 'Aluminum Pans',
      category: 'Disposables',
      currentStock: 25,
      unit: 'packs',
      reorderLevel: 20,
      maxStock: 100,
      cost: 8.50,
      supplier: 'Restaurant Depot'
    }
  ];

  const suppliesTable = `
    <div class="supplies-controls">
      <button class="btn-primary" onclick="addSupplyItem()">+ Add Item</button>
      <button class="btn-secondary" onclick="createPurchaseOrder()">Create Purchase Order</button>
    </div>
    <div class="supplies-table-container">
      <table class="supplies-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Current Stock</th>
            <th>Stock Level</th>
            <th>Unit Cost</th>
            <th>Supplier</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${supplies.map((item, index) => {
            const stockPercentage = (item.currentStock / item.maxStock) * 100;
            const isLowStock = item.currentStock <= item.reorderLevel;
            return `
              <tr class="supply-row ${isLowStock ? 'low-stock' : ''}">
                <td class="item-name">
                  ${isLowStock ? '<span class="alert-icon">⚠️</span>' : ''}
                  ${item.item}
                </td>
                <td>${item.category}</td>
                <td class="stock-amount">${item.currentStock} ${item.unit}</td>
                <td>
                  <div class="stock-indicator">
                    <div class="stock-bar">
                      <div class="stock-fill ${isLowStock ? 'low' : 'medium'}" 
                           style="width: ${stockPercentage}%"></div>
                    </div>
                    <small>${stockPercentage.toFixed(0)}% of max</small>
                  </div>
                </td>
                <td>$${item.cost}</td>
                <td>${item.supplier}</td>
                <td class="actions">
                  <button class="btn-sm btn-primary" onclick="adjustStock(${index})">Adjust</button>
                  <button class="btn-sm btn-secondary" onclick="reorderItem(${index})">Reorder</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  suppliesDashboard.innerHTML = suppliesTable;
}

// Owner Portal Dashboard  
function renderOwnerPortalDashboard() {
  const ownerPortal = document.getElementById('owner-portal-dashboard');
  if (!ownerPortal) return;

  const legalDocs = [
    { name: 'Business License', status: 'current', expires: '2026-03-15' },
    { name: 'Food Service Permit', status: 'current', expires: '2025-12-31' },
    { name: 'General Liability Insurance', status: 'expiring', expires: '2025-11-05' }
  ];

  const ownerPortalContent = `
    <div class="owner-portal-warning">
      <p><strong>🔒 Secure Owner Area</strong> - This section contains sensitive business information.</p>
    </div>
    
    <div class="owner-tabs">
      <button class="tab-btn active" onclick="switchOwnerTab('legal')">Legal & Compliance</button>
      <button class="tab-btn" onclick="switchOwnerTab('financials')">Financial Overview</button>
      <button class="tab-btn" onclick="switchOwnerTab('collaboration')">Owner Notes</button>
    </div>

    <div id="owner-legal" class="owner-tab-content active">
      <h3>Legal Documents & Compliance</h3>
      <div class="legal-documents">
        ${legalDocs.map(doc => `
          <div class="document-item ${doc.status}">
            <div class="doc-info">
              <div class="doc-name">${doc.name}</div>
              <div class="doc-status">Status: ${doc.status.toUpperCase()}</div>
              <div class="doc-expires">Expires: ${doc.expires}</div>
            </div>
            <div class="doc-actions">
              <button class="btn-sm btn-secondary">View</button>
              <button class="btn-sm btn-primary">Renew</button>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="inspection-history">
        <h4>Recent Inspections</h4>
        <div class="inspection-list">
          <div class="inspection-item passed">
            <span class="inspection-date">2025-10-01</span>
            <span class="inspection-type">Health Inspection</span>
            <span class="inspection-result">PASSED (Score: 98/100)</span>
          </div>
          <div class="inspection-item passed">
            <span class="inspection-date">2025-09-15</span>
            <span class="inspection-type">Fire Safety</span>
            <span class="inspection-result">PASSED (Score: 95/100)</span>
          </div>
        </div>
      </div>
    </div>

    <div id="owner-financials" class="owner-tab-content">
      <h3>Financial Overview</h3>
      <div class="financial-summary">
        <div class="metric-card">
          <div class="metric-value">$28,500</div>
          <div class="metric-label">Monthly Revenue</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">$9,300</div>
          <div class="metric-label">Net Profit</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">4.8/5</div>
          <div class="metric-label">Customer Rating</div>
        </div>
      </div>
    </div>

    <div id="owner-collaboration" class="owner-tab-content">
      <h3>Owner Collaboration</h3>
      <div class="collaboration-section">
        <div class="owner-notes">
          <textarea placeholder="Add a note for other owners..." rows="3"></textarea>
          <button class="btn-primary">Add Note</button>
        </div>
        <div class="recent-notes">
          <div class="note-item">
            <div class="note-header">Baker Aldridge - Oct 17, 2025</div>
            <div class="note-content">Considering expanding to weekend markets. Need to discuss equipment needs.</div>
          </div>
        </div>
      </div>
    </div>
  `;

  ownerPortal.innerHTML = ownerPortalContent;
}

document.addEventListener('DOMContentLoaded', () => {
  renderFavorites();
  // Floating Action Button logic
  var fab = document.getElementById('fab');
  if (fab) {
    fab.addEventListener('click', function() {
      // Show quick add options (simple popup for now)
      var options = document.createElement('div');
      options.className = 'fab-popup';
      options.innerHTML = '<button class="fab-option" data-action="staff">Add Staff</button>' +
        '<button class="fab-option" data-action="event">Add Event</button>' +
        '<button class="fab-option" data-action="note">Add Note</button>';
      Object.assign(options.style, {
        position: 'fixed',
        bottom: '6.5rem',
        right: '2.2rem',
        background: '#fff8f0',
        borderRadius: '12px',
        boxShadow: '0 4px 16px rgba(58,44,26,0.18)',
        padding: '1rem',
        zIndex: 10011
      });
      document.body.appendChild(options);
      // Remove popup on click outside or option select
      function removePopup() {
        if (options.parentNode) options.parentNode.removeChild(options);
        document.removeEventListener('click', outsideClick);
      }
      function outsideClick(e) {
        if (!options.contains(e.target) && e.target !== fab) removePopup();
      }
      document.addEventListener('click', outsideClick);
      options.querySelectorAll('.fab-option').forEach(function(btn) {
        btn.addEventListener('click', function() {
          removePopup();
          if (btn.dataset.action === 'staff') {
            document.getElementById('staff-management').scrollIntoView({behavior:'smooth'});
          } else if (btn.dataset.action === 'event') {
            document.getElementById('event-tracking').scrollIntoView({behavior:'smooth'});
          } else if (btn.dataset.action === 'note') {
            document.getElementById('notes').scrollIntoView({behavior:'smooth'});
          }
        });
      });
    });
  }
// Live Timeline Workflow Dashboard
function renderTimelineWorkflow() {
  const timelineContainer = document.getElementById('timeline-workflow-dashboard');
  if (!timelineContainer) return;

  // Comprehensive BBQ Catering Workflow Stages
  const workflowStages = [
    {
      id: 'order-confirmation',
      title: '📝 Order Confirmation',
      description: 'Initial client contact, menu selection, and booking confirmation',
      estimatedTime: '30 mins',
      actualTime: 'Completed',
      startTime: '3 days ago',
      endTime: '3 days ago',
      status: 'completed',
      progress: 100,
      tasks: [
        'Client consultation ✓',
        'Menu customization ✓', 
        'Pricing confirmation ✓',
        'Contract signing ✓'
      ],
      nextAction: 'Procurement planning',
      responsible: 'Sales Team'
    },
    {
      id: 'procurement-planning',
      title: '🛒 Procurement & Shopping',
      description: 'Ingredient sourcing, vendor coordination, and supply procurement',
      estimatedTime: '2-3 hours',
      actualTime: 'Completed',
      startTime: '2 days ago',
      endTime: '2 days ago',
      status: 'completed',
      progress: 100,
      tasks: [
        'Meat ordering (25lbs brisket, 15lbs pork) ✓',
        'Vegetable procurement ✓',
        'Spice & seasoning inventory ✓',
        'Disposables & serving supplies ✓'
      ],
      nextAction: 'Food preparation',
      responsible: 'Chef Bart'
    },
    {
      id: 'food-preparation',
      title: '🥩 Food Preparation',
      description: 'Meat trimming, seasoning, marinades, and prep work',
      estimatedTime: '4-5 hours',
      actualTime: '3.5 hours',
      startTime: '6:00 AM Today',
      endTime: '10:00 AM Today',
      status: 'completed',
      progress: 100,
      tasks: [
        'Brisket trimming & seasoning ✓',
        'Pork shoulder prep ✓',
        'Dry rub application ✓',
        'Side dish prep (coleslaw, beans) ✓'
      ],
      nextAction: 'Equipment setup',
      responsible: 'Prep Team'
    },
    {
      id: 'equipment-setup',
      title: '⚙️ Equipment Setup & Transport',
      description: 'Smoker preparation, equipment loading, and transportation to venue',
      estimatedTime: '2 hours',
      actualTime: '1 hour 45 mins',
      startTime: '10:00 AM Today',
      endTime: '11:45 AM Today',
      status: 'completed',
      progress: 100,
      tasks: [
        'Smoker temperature stabilization ✓',
        'Equipment loading ✓',
        'Transportation to venue ✓',
        'Setup at event location ✓'
      ],
      nextAction: 'Cooking process',
      responsible: 'Transport Team'
    },
    {
      id: 'cooking-process',
      title: '🔥 Smoking & Cooking',
      description: 'Low and slow smoking, temperature monitoring, and cook management',
      estimatedTime: '8-12 hours',
      actualTime: 'In Progress - 6 hours',
      startTime: '12:00 PM Today',
      endTime: '6:00 PM Today (Estimated)',
      status: 'current',
      progress: 75,
      tasks: [
        'Brisket on smoker (6 hrs @ 225°F) ✓',
        'Pork shoulder smoking (4 hrs @ 250°F) ✓',
        'Temperature monitoring 🔄',
        'Bark development monitoring 🔄'
      ],
      nextAction: 'Final preparation',
      responsible: 'Pit Master'
    },
    {
      id: 'final-preparation',
      title: '🍽️ Final Preparation & Plating',
      description: 'Meat resting, slicing, sauce preparation, and final plating',
      estimatedTime: '1 hour',
      actualTime: 'Pending',
      startTime: '6:00 PM Today',
      endTime: '7:00 PM Today',
      status: 'pending',
      progress: 0,
      tasks: [
        'Meat resting period',
        'Brisket slicing',
        'Pork pulling',
        'Final sauce preparation'
      ],
      nextAction: 'Service setup',
      responsible: 'Chef Team'
    },
    {
      id: 'service-setup',
      title: '🎪 Service Setup',
      description: 'Buffet arrangement, serving equipment setup, and final preparations',
      estimatedTime: '45 mins',
      actualTime: 'Pending',
      startTime: '7:00 PM Today',
      endTime: '7:45 PM Today',
      status: 'pending',
      progress: 0,
      tasks: [
        'Buffet table setup',
        'Chafing dish arrangement',
        'Serving utensils placement',
        'Final temperature checks'
      ],
      nextAction: 'Active service',
      responsible: 'Service Team'
    },
    {
      id: 'active-service',
      title: '👥 Active Service',
      description: 'Guest service, food replenishment, and quality maintenance',
      estimatedTime: '3 hours',
      actualTime: 'Pending',
      startTime: '8:00 PM Today',
      endTime: '11:00 PM Today',
      status: 'pending',
      progress: 0,
      tasks: [
        'Guest service management',
        'Food temperature maintenance',
        'Buffet replenishment',
        'Quality control monitoring'
      ],
      nextAction: 'Cleanup',
      responsible: 'Full Team'
    },
    {
      id: 'cleanup-breakdown',
      title: '🧹 Cleanup & Breakdown',
      description: 'Equipment breakdown, cleaning, and venue restoration',
      estimatedTime: '2 hours',
      actualTime: 'Pending',
      startTime: '11:00 PM Today',
      endTime: '1:00 AM Tomorrow',
      status: 'pending',
      progress: 0,
      tasks: [
        'Equipment breakdown',
        'Venue cleanup',
        'Leftover packaging',
        'Equipment transport back'
      ],
      nextAction: 'Event completion',
      responsible: 'Cleanup Crew'
    }
  ];

  // Calculate overall progress
  const totalStages = workflowStages.length;
  const completedStages = workflowStages.filter(stage => stage.status === 'completed').length;
  const overallProgress = Math.round((completedStages / totalStages) * 100);

  // Current time
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  const timelineHTML = `
    <div class="timeline-workflow-container">
      <div class="timeline-header">
        <div>
          <h3>Johnson Wedding Reception - Live Workflow</h3>
          <p>150 Guests • October 20, 2025 • Current Time: ${timeString}</p>
        </div>
        <div class="timeline-controls">
          <select class="timeline-select">
            <option>Johnson Wedding</option>
            <option>Corporate Lunch</option>
            <option>Birthday Party</option>
          </select>
          <button class="btn-primary">Update Status</button>
        </div>
      </div>

      <div class="timeline-main">
        <div class="timeline-track">
          <div class="timeline-line"></div>
          ${workflowStages.map((stage, index) => `
            <div class="timeline-stage ${stage.status}" data-stage="${stage.id}">
              <div class="timeline-card">
                <div class="timeline-stage-header">
                  <h4 class="timeline-stage-title">${stage.title}</h4>
                  <span class="timeline-stage-time">${stage.startTime}</span>
                </div>
                <div class="timeline-stage-details">
                  <p><strong>Duration:</strong> ${stage.estimatedTime} | <strong>Actual:</strong> ${stage.actualTime}</p>
                  <p><strong>Responsible:</strong> ${stage.responsible}</p>
                  <p>${stage.description}</p>
                </div>
                <div class="timeline-stage-progress">
                  <div class="timeline-progress-bar">
                    <div class="timeline-progress-fill" style="width: ${stage.progress}%"></div>
                  </div>
                  <small>${stage.progress}% Complete</small>
                </div>
                <div class="timeline-stage-tasks">
                  ${stage.tasks.map(task => `<div style="font-size: 0.9rem; margin: 2px 0;">${task}</div>`).join('')}
                </div>
                <div class="timeline-stage-actions">
                  <button class="btn-sm btn-primary" onclick="updateStageStatus('${stage.id}')">Update</button>
                  <button class="btn-sm btn-secondary" onclick="viewStageDetails('${stage.id}')">Details</button>
                  ${stage.status === 'current' ? '<button class="btn-sm btn-success" onclick="completeStage(\'' + stage.id + '\')">Complete</button>' : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="timeline-sidebar">
          <div class="timeline-weather">
            <h4>🌤️ Weather Update</h4>
            <p>75°F, Partly Cloudy</p>
            <small>Perfect for outdoor service</small>
          </div>

          <div class="timeline-stats">
            <h4>Event Progress</h4>
            <div class="timeline-stat-card">
              <div class="timeline-stat-number">${overallProgress}%</div>
              <div class="timeline-stat-label">Overall Complete</div>
            </div>
            <div class="timeline-stat-card">
              <div class="timeline-stat-number">${completedStages}/${totalStages}</div>
              <div class="timeline-stat-label">Stages Done</div>
            </div>
            <div class="timeline-stat-card">
              <div class="timeline-stat-number">6 hrs</div>
              <div class="timeline-stat-label">Cook Time</div>
            </div>
            <div class="timeline-stat-card">
              <div class="timeline-stat-number">225°F</div>
              <div class="timeline-stat-label">Smoker Temp</div>
            </div>
          </div>

          <div class="timeline-notes">
            <h4>Live Updates</h4>
            <div class="timeline-note">
              <strong>6:15 PM:</strong> Brisket internal temp at 165°F - on track
            </div>
            <div class="timeline-note">
              <strong>5:45 PM:</strong> Pork shoulder looking perfect, bark developing well
            </div>
            <div class="timeline-note">
              <strong>5:30 PM:</strong> Weather conditions favorable for outdoor setup
            </div>
            <div class="timeline-note">
              <strong>5:00 PM:</strong> Client confirmed guest count at 150
            </div>
          </div>

          <div style="margin-top: var(--spacing-lg);">
            <button class="btn-primary" style="width: 100%; margin-bottom: var(--spacing-sm);">Send Update to Client</button>
            <button class="btn-secondary" style="width: 100%;">Export Timeline</button>
          </div>
        </div>
      </div>
    </div>
  `;

  timelineContainer.innerHTML = timelineHTML;
}

  alert(`Marking stage as complete: ${stageId}`);
  // In a real app, this would update the stage status and refresh the timeline
}

// Budget & Cost Analyzer Dashboard
function renderBudgetAnalyzer() {
  const budgetContainer = document.getElementById('budget-analyzer-dashboard');
  if (!budgetContainer) return;

  // Sample event data for Johnson Wedding
  const eventData = {
    eventName: 'Johnson Wedding Reception',
    guestCount: 150,
    quotedPrice: 4500,
    estimatedCosts: {
      food: {
        meats: 875,     // Brisket, pork, chicken
        sides: 225,     // Beans, coleslaw, bread
        beverages: 150, // Tea, lemonade
        desserts: 100,  // Peach cobbler
        supplies: 75    // Disposables, napkins
      },
      labor: {
        chef: 300,      // 6 hours @ $50/hr
        assistants: 240, // 2 people × 6 hours × $20/hr
        servers: 180,   // 3 people × 3 hours × $20/hr
        cleanup: 100    // 2 people × 2.5 hours × $20/hr
      },
      equipment: {
        smokerRental: 150,
        transportFuel: 45,
        additionalEquip: 85
      },
      overhead: {
        insurance: 75,
        licenses: 25,
        marketing: 50,
        utilities: 35
      }
    }
  };

  // Calculate totals
  const foodTotal = Object.values(eventData.estimatedCosts.food).reduce((a, b) => a + b, 0);
  const laborTotal = Object.values(eventData.estimatedCosts.labor).reduce((a, b) => a + b, 0);
  const equipmentTotal = Object.values(eventData.estimatedCosts.equipment).reduce((a, b) => a + b, 0);
  const overheadTotal = Object.values(eventData.estimatedCosts.overhead).reduce((a, b) => a + b, 0);
  
  const totalCosts = foodTotal + laborTotal + equipmentTotal + overheadTotal;
  const grossProfit = eventData.quotedPrice - totalCosts;
  const profitMargin = Math.round((grossProfit / eventData.quotedPrice) * 100);

  // Cost per guest
  const costPerGuest = Math.round((totalCosts / eventData.guestCount) * 100) / 100;
  const revenuePerGuest = Math.round((eventData.quotedPrice / eventData.guestCount) * 100) / 100;

  const budgetHTML = `
    <div class="content-box">
      <div class="sub-section-header">💰 Event Financial Analysis - ${eventData.eventName}</div>
      
      <div class="profit-metrics">
        <div class="profit-card revenue">
          <div class="profit-number">$${eventData.quotedPrice.toLocaleString()}</div>
          <div class="profit-label">Total Revenue</div>
        </div>
        <div class="profit-card expense">
          <div class="profit-number">$${totalCosts.toLocaleString()}</div>
          <div class="profit-label">Total Costs</div>
        </div>
        <div class="profit-card profit">
          <div class="profit-number">$${grossProfit.toLocaleString()}</div>
          <div class="profit-label">Gross Profit (${profitMargin}%)</div>
        </div>
        <div class="profit-card">
          <div class="profit-number">$${revenuePerGuest}</div>
          <div class="profit-label">Revenue/Guest</div>
        </div>
        <div class="profit-card">
          <div class="profit-number">$${costPerGuest}</div>
          <div class="profit-label">Cost/Guest</div>
        </div>
      </div>

      <div class="budget-tools">
        <button class="btn-primary" onclick="exportBudgetReport()">📊 Export Report</button>
        <button class="btn-secondary" onclick="adjustPricing()">💲 Adjust Pricing</button>
        <button class="btn-secondary" onclick="optimizeCosts()">🔧 Optimize Costs</button>
        <button class="btn-secondary" onclick="compareEvents()">📈 Compare Events</button>
      </div>

      <div class="budget-container">
        <div class="budget-summary">
          <h4>💳 Detailed Cost Breakdown</h4>
          <div class="cost-breakdown">
            <div class="cost-item">
              <span class="cost-category">🥩 Food & Ingredients</span>
              <span class="cost-amount">$${foodTotal}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Meats (Brisket, Pork)</span>
              <span class="cost-amount">$${eventData.estimatedCosts.food.meats}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Sides & Vegetables</span>
              <span class="cost-amount">$${eventData.estimatedCosts.food.sides}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Beverages</span>
              <span class="cost-amount">$${eventData.estimatedCosts.food.beverages}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Desserts</span>
              <span class="cost-amount">$${eventData.estimatedCosts.food.desserts}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Supplies & Disposables</span>
              <span class="cost-amount">$${eventData.estimatedCosts.food.supplies}</span>
            </div>
          </div>

          <div class="cost-breakdown">
            <div class="cost-item">
              <span class="cost-category">👥 Labor Costs</span>
              <span class="cost-amount">$${laborTotal}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Head Chef (6 hrs)</span>
              <span class="cost-amount">$${eventData.estimatedCosts.labor.chef}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Prep Assistants (2×6 hrs)</span>
              <span class="cost-amount">$${eventData.estimatedCosts.labor.assistants}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Servers (3×3 hrs)</span>
              <span class="cost-amount">$${eventData.estimatedCosts.labor.servers}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Cleanup Crew (2×2.5 hrs)</span>
              <span class="cost-amount">$${eventData.estimatedCosts.labor.cleanup}</span>
            </div>
          </div>
        </div>

        <div class="budget-chart-container">
          <h4>📊 Cost Distribution</h4>
          <div style="margin-bottom: var(--spacing-lg);">
            <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
              <span>Food (${Math.round((foodTotal/totalCosts)*100)}%)</span>
              <span>$${foodTotal}</span>
            </div>
            <div style="background: #e9ecef; height: 12px; border-radius: 6px; overflow: hidden;">
              <div style="background: #28a745; height: 100%; width: ${(foodTotal/totalCosts)*100}%; border-radius: 6px;"></div>
            </div>
          </div>
          
          <div style="margin-bottom: var(--spacing-lg);">
            <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
              <span>Labor (${Math.round((laborTotal/totalCosts)*100)}%)</span>
              <span>$${laborTotal}</span>
            </div>
            <div style="background: #e9ecef; height: 12px; border-radius: 6px; overflow: hidden;">
              <div style="background: #17a2b8; height: 100%; width: ${(laborTotal/totalCosts)*100}%; border-radius: 6px;"></div>
            </div>
          </div>

          <div style="margin-bottom: var(--spacing-lg);">
            <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
              <span>Equipment (${Math.round((equipmentTotal/totalCosts)*100)}%)</span>
              <span>$${equipmentTotal}</span>
            </div>
            <div style="background: #e9ecef; height: 12px; border-radius: 6px; overflow: hidden;">
              <div style="background: #ffc107; height: 100%; width: ${(equipmentTotal/totalCosts)*100}%; border-radius: 6px;"></div>
            </div>
          </div>

          <div style="margin-bottom: var(--spacing-lg);">
            <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
              <span>Overhead (${Math.round((overheadTotal/totalCosts)*100)}%)</span>
              <span>$${overheadTotal}</span>
            </div>
            <div style="background: #e9ecef; height: 12px; border-radius: 6px; overflow: hidden;">
              <div style="background: #dc3545; height: 100%; width: ${(overheadTotal/totalCosts)*100}%; border-radius: 6px;"></div>
            </div>
          </div>

          <div class="cost-breakdown">
            <div class="cost-item">
              <span class="cost-category">Equipment & Transport</span>
              <span class="cost-amount">$${equipmentTotal}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category">Business Overhead</span>
              <span class="cost-amount">$${overheadTotal}</span>
            </div>
            <div class="cost-item">
              <span class="cost-category"><strong>TOTAL COSTS</strong></span>
              <span class="cost-amount"><strong>$${totalCosts}</strong></span>
            </div>
          </div>
        </div>
      </div>

      <div style="background: ${grossProfit > 0 ? '#d4edda' : '#f8d7da'}; border-radius: var(--border-radius); padding: var(--spacing-lg); text-align: center; border: 2px solid ${grossProfit > 0 ? '#28a745' : '#dc3545'};">
        <h3 style="margin: 0; color: ${grossProfit > 0 ? '#155724' : '#721c24'};">
          ${grossProfit > 0 ? '✅ Profitable Event' : '⚠️ Loss Event'} - Net: $${grossProfit.toLocaleString()} (${profitMargin}% margin)
        </h3>
        <p style="margin: var(--spacing-sm) 0 0 0; color: ${grossProfit > 0 ? '#155724' : '#721c24'};">
          ${grossProfit > 0 ? 
            'This event meets profit targets. Consider this pricing model for similar events.' : 
            'This event will lose money. Review costs and consider price adjustment.'}
        </p>
      </div>
    </div>
  `;

  budgetContainer.innerHTML = budgetHTML;
}

// Enhanced Staff Management Dashboard
function renderEnhancedStaffManagement() {
  const staffContainer = document.getElementById('staff-management-dashboard');
  if (!staffContainer) return;

  const staffMembers = [
    {
      id: 1,
      name: 'Chef Bart',
      role: 'Head Chef & Pit Master',
      status: 'busy',
      avatar: 'CB',
      currentTask: 'Monitoring brisket cook',
      phone: '(555) 123-4567',
      shift: '6:00 AM - 11:00 PM',
      skills: ['Smoking', 'Grilling', 'Seasoning', 'Leadership'],
      rating: 5.0,
      completedTasks: 247
    },
    {
      id: 2,
      name: 'Lilly Mae',
      role: 'Assistant Chef',
      status: 'available',
      avatar: 'LM',
      currentTask: 'Food prep completed',
      phone: '(555) 234-5678',
      shift: '8:00 AM - 6:00 PM',
      skills: ['Prep Work', 'Side Dishes', 'Organization'],
      rating: 4.8,
      completedTasks: 189
    },
    {
      id: 3,
      name: 'Jake Wilson',
      role: 'Server & Setup',
      status: 'available',
      avatar: 'JW',
      currentTask: 'Equipment transport',
      phone: '(555) 345-6789',
      shift: '2:00 PM - 10:00 PM',
      skills: ['Customer Service', 'Setup', 'Transport'],
      rating: 4.6,
      completedTasks: 156
    },
    {
      id: 4,
      name: 'Maria Santos',
      role: 'Event Coordinator',
      status: 'busy',
      avatar: 'MS',
      currentTask: 'Client communication',
      phone: '(555) 456-7890',
      shift: '9:00 AM - 7:00 PM',
      skills: ['Event Planning', 'Client Relations', 'Logistics'],
      rating: 4.9,
      completedTasks: 203
    }
  ];

  const messageTemplates = [
    "Event update: We're on schedule ✅",
    "Need assistance with current task 🙋‍♂️",
    "Running 15 minutes behind ⏰",
    "Task completed successfully ✅",
    "Equipment issue - need backup 🔧",
    "Client request received 📞"
  ];

  const staffHTML = `
    <div class="content-box">
      <div class="sub-section-header">👥 Staff Management & Communication Hub</div>
      
      <div class="staff-dashboard">
        <div class="staff-main">
          <div class="staff-header">
            <h3>Team Status - Johnson Wedding</h3>
            <div class="budget-tools">
              <button class="btn-primary" onclick="addStaffMember()">➕ Add Staff</button>
              <button class="btn-secondary" onclick="broadcastMessage()">📢 Broadcast</button>
              <button class="btn-secondary" onclick="viewSchedule()">📅 Schedule</button>
            </div>
          </div>

          <div class="staff-tabs">
            <div class="staff-tab active" onclick="filterStaff('all')">All Team</div>
            <div class="staff-tab" onclick="filterStaff('available')">Available</div>
            <div class="staff-tab" onclick="filterStaff('busy')">Busy</div>
            <div class="staff-tab" onclick="filterStaff('off')">Off Duty</div>
          </div>

          <div class="staff-grid">
            ${staffMembers.map(staff => `
              <div class="staff-card" data-status="${staff.status}">
                <div style="display: flex; align-items: center; margin-bottom: var(--spacing-md);">
                  <div class="staff-avatar">${staff.avatar}</div>
                  <div style="margin-left: var(--spacing-md); flex: 1;">
                    <div class="staff-name">${staff.name}</div>
                    <div class="staff-role">${staff.role}</div>
                    <span class="staff-status ${staff.status}">${staff.status.toUpperCase()}</span>
                  </div>
                </div>
                
                <div style="margin-bottom: var(--spacing-md);">
                  <div style="font-size: 0.9rem; margin-bottom: var(--spacing-sm);">
                    <strong>Current:</strong> ${staff.currentTask}
                  </div>
                  <div style="font-size: 0.9rem; margin-bottom: var(--spacing-sm);">
                    <strong>Shift:</strong> ${staff.shift}
                  </div>
                  <div style="font-size: 0.9rem; margin-bottom: var(--spacing-sm);">
                    <strong>Rating:</strong> ${'⭐'.repeat(Math.floor(staff.rating))} ${staff.rating}
                  </div>
                  <div style="font-size: 0.9rem;">
                    <strong>Tasks Done:</strong> ${staff.completedTasks}
                  </div>
                </div>

                <div style="margin-bottom: var(--spacing-md);">
                  <strong>Skills:</strong>
                  <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px;">
                    ${staff.skills.map(skill => 
                      `<span style="background: #e3f2fd; color: #1976d2; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem;">${skill}</span>`
                    ).join('')}
                  </div>
                </div>

                <div class="staff-actions">
                  <button class="btn-sm btn-primary" onclick="callStaff('${staff.phone}')">📞 Call</button>
                  <button class="btn-sm btn-secondary" onclick="messageStaff(${staff.id})">💬 Message</button>
                  <button class="btn-sm btn-secondary" onclick="assignTask(${staff.id})">📋 Assign</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="staff-sidebar">
          <div class="quick-message">
            <h4>📱 Quick Messages</h4>
            <div class="message-templates">
              ${messageTemplates.map((template, index) => `
                <div class="message-template" onclick="sendQuickMessage('${template}')">
                  ${template}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="staff-schedule">
            <h4>📅 Today's Schedule</h4>
            <div class="schedule-grid">
              <div class="schedule-day header">6AM</div>
              <div class="schedule-day header">9AM</div>
              <div class="schedule-day header">12PM</div>
              <div class="schedule-day header">3PM</div>
              <div class="schedule-day header">6PM</div>
              <div class="schedule-day header">9PM</div>
              <div class="schedule-day header">12AM</div>
              
              <div class="schedule-day assigned">Bart</div>
              <div class="schedule-day assigned">Bart</div>
              <div class="schedule-day assigned">Bart</div>
              <div class="schedule-day assigned">Bart</div>
              <div class="schedule-day assigned">Bart</div>
              <div class="schedule-day assigned">Bart</div>
              <div class="schedule-day assigned">Bart</div>
              
              <div class="schedule-day"></div>
              <div class="schedule-day assigned">Lilly</div>
              <div class="schedule-day assigned">Lilly</div>
              <div class="schedule-day assigned">Lilly</div>
              <div class="schedule-day assigned">Lilly</div>
              <div class="schedule-day assigned">Lilly</div>
              <div class="schedule-day"></div>
              
              <div class="schedule-day"></div>
              <div class="schedule-day"></div>
              <div class="schedule-day assigned">Jake</div>
              <div class="schedule-day assigned">Jake</div>
              <div class="schedule-day assigned">Jake</div>
              <div class="schedule-day assigned">Jake</div>
              <div class="schedule-day assigned">Jake</div>
              
              <div class="schedule-day"></div>
              <div class="schedule-day assigned">Maria</div>
              <div class="schedule-day assigned">Maria</div>
              <div class="schedule-day assigned">Maria</div>
              <div class="schedule-day assigned">Maria</div>
              <div class="schedule-day assigned">Maria</div>
              <div class="schedule-day"></div>
            </div>
          </div>

          <div style="background: #f8f9fa; border-radius: var(--border-radius); padding: var(--spacing-md);">
            <h4>⚡ Quick Actions</h4>
            <button class="btn-sm btn-primary" style="width: 100%; margin-bottom: var(--spacing-sm);" onclick="emergencyAlert()">🚨 Emergency Alert</button>
            <button class="btn-sm btn-secondary" style="width: 100%; margin-bottom: var(--spacing-sm);" onclick="teamMeeting()">📣 Team Meeting</button>
            <button class="btn-sm btn-secondary" style="width: 100%;" onclick="timeClockManagement()">⏰ Time Clock</button>
          </div>
        </div>
      </div>
    </div>
  `;

  staffContainer.innerHTML = staffHTML;
}

// Staff interaction functions
function callStaff(phone) {
  window.open(`tel:${phone}`);
}

function messageStaff(staffId) {
  alert(`Opening message interface for staff ID: ${staffId}`);
}

function assignTask(staffId) {
  alert(`Opening task assignment for staff ID: ${staffId}`);
}

function sendQuickMessage(message) {
  alert(`Broadcasting message: "${message}"`);
}

function filterStaff(status) {
  // Update tab appearance
  document.querySelectorAll('.staff-tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
  
  // Filter staff cards
  const cards = document.querySelectorAll('.staff-card');
  cards.forEach(card => {
    if (status === 'all' || card.dataset.status === status) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Budget interaction functions
function exportBudgetReport() {
  alert('Exporting detailed budget report to PDF...');
}

function adjustPricing() {
  alert('Opening pricing adjustment tool...');
}

function optimizeCosts() {
  alert('Opening cost optimization recommendations...');
}

function compareEvents() {
  alert('Opening event comparison analytics...');
}

function emergencyAlert() {
  alert('Sending emergency alert to all staff members!');
}

function teamMeeting() {
  alert('Scheduling team meeting notification...');
}

function timeClockManagement() {
  alert('Opening time clock management system...');
}

// Page Navigation System
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll('.dashboard-page');
  pages.forEach(page => page.classList.remove('active'));
  
  // Show selected page
  const targetPage = document.getElementById(pageId + '-page');
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update navigation active state
  const navLinks = document.querySelectorAll('.dashboard-nav a');
  navLinks.forEach(link => link.classList.remove('active'));
  event.target.classList.add('active');
  
  // Store current page in localStorage
  localStorage.setItem('currentPage', pageId);
  
  // Update page title
  document.title = `Ol' Bart Catering - ${pageId.charAt(0).toUpperCase() + pageId.slice(1)} Dashboard`;
}

// Emergency Information Dashboard
function renderEmergencyInfo() {
  const emergencyContainer = document.getElementById('emergency-info');
  if (!emergencyContainer) return;

  const emergencyHTML = `
    <div class="content-box">
      <div class="sub-section-header">🚨 Emergency Contacts</div>
      <div class="emergency-contacts-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-lg);">
        <div class="emergency-card" style="background: #f8d7da; border: 2px solid #dc3545; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #721c24; margin: 0 0 var(--spacing-md) 0;">🚑 Medical Emergency</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #721c24;">911</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #721c24;">Fire, Police, Ambulance</p>
        </div>
        
        <div class="emergency-card" style="background: #fff3cd; border: 2px solid #ffc107; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #856404; margin: 0 0 var(--spacing-md) 0;">🔥 Fire Department</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #856404;">(555) 911-FIRE</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #856404;">Non-emergency fire line</p>
        </div>
        
        <div class="emergency-card" style="background: #d1ecf1; border: 2px solid #17a2b8; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #0c5460; margin: 0 0 var(--spacing-md) 0;">🏥 Poison Control</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #0c5460;">1-800-222-1222</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #0c5460;">24/7 poison help</p>
        </div>
        
        <div class="emergency-card" style="background: #d4edda; border: 2px solid #28a745; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #155724; margin: 0 0 var(--spacing-md) 0;">👮 Police (Non-Emergency)</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #155724;">(555) 311-HELP</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #155724;">Non-urgent police matters</p>
        </div>
      </div>
    </div>

    <div class="content-box">
      <div class="sub-section-header">📞 Key Personnel</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-md);">
        <div style="background: white; border: 1px solid #dee2e6; border-radius: var(--border-radius); padding: var(--spacing-md);">
          <h5 style="margin: 0 0 var(--spacing-sm) 0;">Chef Bart (Owner)</h5>
          <div style="font-weight: 700;">(555) 123-4567</div>
          <small>Primary contact for all emergencies</small>
        </div>
        <div style="background: white; border: 1px solid #dee2e6; border-radius: var(--border-radius); padding: var(--spacing-md);">
          <h5 style="margin: 0 0 var(--spacing-sm) 0;">Assistant Manager</h5>
          <div style="font-weight: 700;">(555) 234-5678</div>
          <small>Backup emergency contact</small>
        </div>
        <div style="background: white; border: 1px solid #dee2e6; border-radius: var(--border-radius); padding: var(--spacing-md);">
          <h5 style="margin: 0 0 var(--spacing-sm) 0;">Insurance Agent</h5>
          <div style="font-weight: 700;">(555) 345-6789</div>
          <small>Business insurance claims</small>
        </div>
      </div>
    </div>
  `;

  emergencyContainer.innerHTML = emergencyHTML;
}

// Safety Protocols Dashboard
function renderSafetyProtocols() {
  const safetyContainer = document.getElementById('safety-protocols-info');
  if (!safetyContainer) return;

  const safetyHTML = `
    <div class="content-box">
      <div class="sub-section-header">🛡️ Food Safety Protocols</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg);">
        <div style="background: white; border: 2px solid #28a745; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #28a745; margin: 0 0 var(--spacing-md) 0;">🌡️ Temperature Safety</h4>
          <ul style="margin: 0; padding-left: var(--spacing-lg);">
            <li>Cook meats to 165°F internal temp</li>
            <li>Hold hot foods above 140°F</li>
            <li>Cool foods to 40°F within 4 hours</li>
            <li>Check temps every 2 hours during service</li>
          </ul>
        </div>
        
        <div style="background: white; border: 2px solid #17a2b8; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #17a2b8; margin: 0 0 var(--spacing-md) 0;">🧼 Hygiene Standards</h4>
          <ul style="margin: 0; padding-left: var(--spacing-lg);">
            <li>Wash hands for 20 seconds minimum</li>
            <li>Change gloves between tasks</li>
            <li>Sanitize surfaces every 4 hours</li>
            <li>No bare hand contact with ready-to-eat foods</li>
          </ul>
        </div>
        
        <div style="background: white; border: 2px solid #ffc107; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #e0a800; margin: 0 0 var(--spacing-md) 0;">🔥 Fire Safety</h4>
          <ul style="margin: 0; padding-left: var(--spacing-lg);">
            <li>Keep fire extinguisher within 30 feet</li>
            <li>Never leave grills unattended</li>
            <li>Clear 10-foot radius around equipment</li>
            <li>Know evacuation routes at all venues</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  safetyContainer.innerHTML = safetyHTML;
}

// Timeline interaction functions
function updateStageStatus(stageId) {
  alert(`Updating status for stage: ${stageId}`);
  // In a real app, this would open a modal or form to update the stage
}

function viewStageDetails(stageId) {
  alert(`Viewing details for stage: ${stageId}`);
  // In a real app, this would show detailed information about the stage
}

function completeStage(stageId) {
  alert(`Marking stage as complete: ${stageId}`);
  // In a real app, this would update the stage status and refresh the timeline
}

// Favorites Panel
function renderFavorites() {
  const favoritesPanel = document.getElementById('favorites-panel');
  if (!favoritesPanel) return;
  
  // Updated favorite modules with all dashboard sections
  const modules = [
    { id: 'workflow-progress', name: 'Workflow Progress', icon: '📈' },
    { id: 'food-prep', name: 'Food Prep Dashboard', icon: '🍖' },
    { id: 'cook-monitoring', name: 'Cook Monitoring', icon: '🌡️' },
    { id: 'equipment', name: 'Equipment Management', icon: '�' },
    { id: 'supplies', name: 'Supplies Inventory', icon: '📦' },
    { id: 'owner-portal', name: 'Owner Portal', icon: '👑' },
    { id: 'event-tracking', name: 'Event Tracking', icon: '�' },
    { id: 'staff-management', name: 'Staff Management', icon: '👥' },
    { id: 'calendar', name: 'Calendar', icon: '📅' }
  ];
  
  const favBtns = modules.map(m => 
    `<button class="favorite-btn" data-target="${m.id}">${m.icon} ${m.name}</button>`
  ).join('');
  
  favoritesPanel.innerHTML = `
    <div class="favorites-list active">
      ${favBtns}
    </div>
    <small>Click a favorite to jump to that module.</small>
  `;
  
  // Add click handlers
  favoritesPanel.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const target = document.getElementById(this.getAttribute('data-target'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Add highlight effect
        target.style.transform = 'scale(1.02)';
        setTimeout(() => {
          target.style.transform = '';
        }, 300);
      }
    });
  });
}
  // Mobile navigation drawer logic
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const dashboardNavUl = document.querySelector('.dashboard-nav ul');
  if (mobileNavToggle && dashboardNavUl) {
    mobileNavToggle.addEventListener('click', () => {
      dashboardNavUl.classList.toggle('active');
      if (dashboardNavUl.classList.contains('active')) {
        mobileNavToggle.setAttribute('aria-label', 'Close navigation');
        mobileNavToggle.textContent = '✕';
      } else {
        mobileNavToggle.setAttribute('aria-label', 'Open navigation');
        mobileNavToggle.textContent = '☰';
      }
    });
    // Close nav when a link is clicked (mobile)
    dashboardNavUl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        dashboardNavUl.classList.remove('active');
        mobileNavToggle.setAttribute('aria-label', 'Open navigation');
        mobileNavToggle.textContent = '☰';
      });
    });
  }
  // Mobile nav: close drawer on outside click or ESC
  const mobileNavToggleBtn = document.getElementById('mobile-nav-toggle');
  const dashboardNavMenu = document.querySelector('.dashboard-nav ul');
  function closeMobileNav() {
    if (dashboardNavMenu) {
      dashboardNavMenu.classList.remove('active');
    }
    if (mobileNavToggleBtn) {
      mobileNavToggleBtn.setAttribute('aria-label', 'Open navigation');
      mobileNavToggleBtn.textContent = '☰';
    }
  }
  if (mobileNavToggleBtn && dashboardNavMenu) {
    document.addEventListener('click', function(e) {
      if (dashboardNavMenu.classList.contains('active') && !dashboardNavMenu.contains(e.target) && e.target !== mobileNavToggleBtn) {
        closeMobileNav();
      }
    });
    document.addEventListener('keydown', function(e) {
      if (dashboardNavMenu.classList.contains('active') && e.key === 'Escape') {
        closeMobileNav();
      }
    });
  }
  renderWorkflowProgress();
  renderFoodPrepDashboard();
  renderCookMonitoringDashboard();
  renderEquipmentDashboard();
  renderSuppliesDashboard();
  renderOwnerPortalDashboard();
  renderTimelineWorkflow();
  renderBudgetAnalyzer();
  renderEnhancedStaffManagement();
  renderEventTracking();
  renderStaffManagement();
  renderChecklists();
  renderAlerts();
  renderReports();
  renderEmergencyInfo();
  renderCalendar();
  renderVendors();
  renderBudget();
  renderDocuments();
  renderGuests();
  renderNotes();
  renderInventory();
  renderAI();
  renderTimeline();

  // Guided onboarding popup
  const onboardingPopup = document.getElementById('onboarding-popup');
  const onboardingNext = document.getElementById('onboarding-next');
  const onboardingClose = document.getElementById('onboarding-close');
  let onboardingStep = 0;
  const steps = [
    {
      title: "Welcome to Ol' Bart Southern Eats Dashboard!",
      text: "This dashboard helps you manage events, staff, inventory, and more. Click 'Next' to see a quick tour."
    },
    {
      title: "Event Tracking",
      text: "See live progress, guest counts, and task status for your events."
    },
    {
      title: "Staff Management",
      text: "Add, edit, and view staff schedules and contact info easily."
    },
    {
      title: "Checklists & Calendar",
      text: "Track prep, service, and cleanup tasks. Schedule events with drag-and-drop."
    },
    {
      title: "Inventory & Vendors",
      text: "Monitor supplies and manage vendor contacts/contracts."
    },
    {
      title: "AI Assistant & Help",
      text: "Get quick help, menu ideas, and troubleshooting from the AI panel."
    },
    {
      title: "You're Ready!",
      text: "Explore the dashboard. Click 'Close' to begin using it!"
    }
  ];
  
  function showOnboarding(step) {
    if (!onboardingPopup) return;
    onboardingPopup.style.display = 'flex';
    onboardingPopup.classList.add('active');
    onboardingPopup.querySelector('h2').textContent = steps[step].title;
    onboardingPopup.querySelector('p').textContent = steps[step].text;
    if (onboardingNext) {
      onboardingNext.style.display = step < steps.length - 1 ? 'inline-block' : 'none';
    }
  }
  
  if (onboardingPopup && onboardingNext && onboardingClose) {
    // Show onboarding only for first-time users (simple localStorage check)
    if (!localStorage.getItem('onboarded')) {
      setTimeout(() => showOnboarding(onboardingStep), 1000);
    }
    
    onboardingNext.addEventListener('click', () => {
      onboardingStep++;
      showOnboarding(onboardingStep);
    });
    
    onboardingClose.addEventListener('click', () => {
      onboardingPopup.style.display = 'none';
      onboardingPopup.classList.remove('active');
      localStorage.setItem('onboarded', 'true');
    });
  }


// Simple notification system
function showNotification(message, type = 'info') {
  const notif = document.createElement('div');
  notif.className = `notification ${type}`;
  notif.textContent = message;
  document.body.appendChild(notif);
  
  setTimeout(() => {
    notif.classList.add('show');
    setTimeout(() => {
      notif.classList.remove('show');
      setTimeout(() => {
        if (notif.parentNode) {
          notif.remove();
        }
      }, 400);
    }, 3000);
  }, 10);
}

// Enhanced theme toggle logic
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.querySelector('.theme-label');

function updateThemeButton() {
  if (!themeToggle || !themeIcon || !themeLabel) return;
  
  if (document.body.classList.contains('dark-theme')) {
    themeToggle.classList.add('active');
    themeIcon.textContent = '🌙';
    themeLabel.textContent = 'Dark Mode';
  } else {
    themeToggle.classList.remove('active');
    themeIcon.textContent = '🌞';
    themeLabel.textContent = 'Light Mode';
  }
}

if (themeToggle) {
  themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    updateThemeButton();
    showNotification('Theme switched!', 'success');
  });
}
updateThemeButton();

// High-contrast mode toggle logic
const contrastToggle = document.getElementById('contrast-toggle');
const contrastLabel = document.querySelector('.contrast-label');

function updateContrastButton() {
  if (!contrastToggle || !contrastLabel) return;
  
  if (document.body.classList.contains('high-contrast')) {
    contrastToggle.classList.add('active');
    contrastLabel.textContent = 'Contrast On';
  } else {
    contrastToggle.classList.remove('active');
    contrastLabel.textContent = 'High Contrast';
  }
}

if (contrastToggle) {
  contrastToggle.addEventListener('click', function() {
    document.body.classList.toggle('high-contrast');
    updateContrastButton();
    showNotification('Contrast mode toggled!', 'success');
  });
}
updateContrastButton();

// AI Assistant Panel
function renderAI() {
  const aiPanel = document.getElementById('ai-panel');
  if (!aiPanel) return;
  
  aiPanel.innerHTML = `
    <form id="ai-form" class="ai-form">
      <input type="text" name="query" placeholder="Ask the AI..." required>
      <button type="submit">Send</button>
    </form>
    <div class="ai-response"></div>
    <small>Get menu ideas, troubleshooting, and quick help. Full AI integration coming soon.</small>
  `;
  
  const form = document.getElementById('ai-form');
  const responseDiv = aiPanel.querySelector('.ai-response');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const query = form.query.value.trim();
    if (query) {
      responseDiv.innerHTML = `<em>AI response to: "${query}" (feature coming soon)</em>`;
      responseDiv.classList.add('show');
      form.reset();
      showNotification('AI query submitted!', 'info');
    }
  });
}

// Global quick search bar logic
const globalSearch = document.getElementById('global-search');
if (globalSearch) {
  globalSearch.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    // Filter modules by heading and content
    document.querySelectorAll('main section').forEach(section => {
      const heading = section.querySelector('h2');
      const text = section.textContent.toLowerCase();
      if (heading && (heading.textContent.toLowerCase().includes(query) || text.includes(query))) {
        section.style.display = '';
      } else {
        section.style.display = query ? 'none' : '';
      }
    });
    
    if (query) {
      showNotification(`Searching for: ${query}`, 'info');
    }
  });
}

// Keyboard navigation: focus nav links with arrow keys
const navLinks = document.querySelectorAll('.dashboard-nav a');
navLinks.forEach((link, idx) => {
  link.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight') {
      navLinks[(idx+1)%navLinks.length].focus();
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      navLinks[(idx-1+navLinks.length)%navLinks.length].focus();
      e.preventDefault();
    }
  });
});

// Page Navigation System
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll('.dashboard-page');
  pages.forEach(page => page.classList.remove('active'));
  
  // Show selected page
  const targetPage = document.getElementById(pageId + '-page');
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update navigation active state
  const navLinks = document.querySelectorAll('.dashboard-nav a');
  navLinks.forEach(link => link.classList.remove('active'));
  if (event && event.target) {
    event.target.classList.add('active');
  }
  
  // Store current page in localStorage
  localStorage.setItem('currentPage', pageId);
  
  // Update page title
  document.title = `Ol' Bart Catering - ${pageId.charAt(0).toUpperCase() + pageId.slice(1)} Dashboard`;
  
  showNotification(`Switched to ${pageId} page`, 'info');
}

// Initialize page on load
document.addEventListener('DOMContentLoaded', function() {
  // Load last viewed page or default to operations
  const currentPage = localStorage.getItem('currentPage') || 'operations';
  showPage(currentPage);
  
  // Set up navigation event listeners
  const navLinks = document.querySelectorAll('.dashboard-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const pageId = this.getAttribute('href').replace('#', '');
      showPage(pageId);
    });
  });
});

// Inventory Management Panel
function renderInventory() {
  const inventoryPanel = document.getElementById('inventory-panel');
  if (!inventoryPanel) return;
  let inventory = [
    { item: 'Brisket', qty: 20, unit: 'lbs', reorder: 10 },
    { item: 'Plates', qty: 200, unit: 'pcs', reorder: 50 },
    { item: 'BBQ Sauce', qty: 5, unit: 'bottles', reorder: 2 }
  ];
  var inventoryRows = inventory.map(function(i) {
    return '<tr><td>' + i.item + '</td><td>' + i.qty + '</td><td>' + i.unit + '</td><td>' + i.reorder + '</td><td>' + (i.qty <= i.reorder ? '<span class="reorder-alert">Reorder!</span>' : 'OK') + '</td></tr>';
  }).join('');
  inventoryPanel.innerHTML =
    '<table class="inventory-table">' +
    '  <thead><tr><th>Item</th><th>Qty</th><th>Unit</th><th>Reorder At</th><th>Status</th></tr></thead>' +
    '  <tbody>' + inventoryRows + '  </tbody>' +
    '</table>' +
    '<small>Add, edit, and alert features coming soon.</small>';
}

// Quick Notes Panel
function renderNotes() {
  const notesPanel = document.getElementById('notes-panel');
  if (!notesPanel) return;
  let notes = [];
  var notesRows = notes.map(function(n) {
    return '<li>' + n + '</li>';
  }).join('');
  notesPanel.innerHTML =
    '<form id="notes-form" class="notes-form">' +
    '  <input type="text" name="note" placeholder="Type a note..." required>' +
    '  <button type="submit">Add Note</button>' +
    '</form>' +
    '<ul class="notes-list">' + notesRows + '</ul>';
  const form = document.getElementById('notes-form');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const note = form.note.value.trim();
    if (note) {
      notes.push(note);
  var notesRows = notes.map(function(n){ return '<li>' + n + '</li>'; }).join('');
  notesPanel.querySelector('.notes-list').innerHTML = notesRows;
      form.reset();
    }
  });
}

// Guest RSVP & Dietary Tracking Module
function renderGuests() {
  const guestList = document.getElementById('guest-list');
  if (!guestList) return;
  // Example guest data
  let guests = [
    { name: 'John Doe', rsvp: 'Yes', dietary: 'Vegetarian' },
    { name: 'Jane Smith', rsvp: 'No', dietary: 'None' },
    { name: 'Bart Southern', rsvp: 'Yes', dietary: 'Gluten-Free' }
  ];
  var guestRows = guests.map(function(g){ return '<tr><td>' + g.name + '</td><td>' + g.rsvp + '</td><td>' + g.dietary + '</td></tr>'; }).join('');
    guestList.innerHTML =
      '<table class="guest-table">' +
      '  <thead><tr><th>Name</th><th>RSVP</th><th>Dietary</th></tr></thead>' +
      '  <tbody>' + guestRows + '</tbody>' +
      '</table>' +
      '<button class="export-btn" id="export-guests">Export CSV</button>' +
      '<small>Import/export guest lists and dietary needs. Full CSV support coming soon.</small>';
    // Export CSV interactivity
    document.getElementById('export-guests').addEventListener('click', function() {
      var csv = 'Name,RSVP,Dietary\n';
      for (var i = 0; i < guests.length; i++) {
        csv += guests[i].name + ',' + guests[i].rsvp + ',' + guests[i].dietary + '\n';
      }
      var blob = new Blob([csv], { type: 'text/csv' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'guests.csv';
      a.click();
    });
}

// Document Upload/Storage Module
function renderDocuments() {
  const documentUpload = document.getElementById('document-upload');
  if (!documentUpload) return;
  // Example document data
  let documents = [
    { name: 'Menu.pdf', type: 'Menu', status: 'Uploaded' },
    { name: 'Permit.pdf', type: 'Permit', status: 'Uploaded' },
    { name: 'Contract.pdf', type: 'Contract', status: 'Pending' }
  ];
  var documentRows = documents.map(function(d){ return '<tr><td>' + d.name + '</td><td>' + d.type + '</td><td>' + d.status + '</td></tr>'; }).join('');
  documentUpload.innerHTML =
    '<form id="upload-form" class="upload-form">' +
    '  <input type="file" name="file" accept=".pdf,.doc,.docx,.jpg,.png">' +
    '  <button type="submit">Upload Document</button>' +
    '</form>' +
    '<table class="document-table">' +
    '  <thead><tr><th>Name</th><th>Type</th><th>Status</th></tr></thead>' +
    '  <tbody>' + documentRows + '</tbody>' +
    '</table>' +
    '<small>Upload, view, and manage documents. Full file handling coming soon.</small>';
}

// Budget Dashboard Module
function renderBudget() {
  const budgetSummary = document.getElementById('budget-summary');
  if (!budgetSummary) return;
  // Example budget data
  let expenses = [
    { item: 'Food', amount: 1200 },
    { item: 'Staff', amount: 800 },
    { item: 'Rentals', amount: 400 }
  ];
  let payments = [
    { source: 'Client Deposit', amount: 1000 },
    { source: 'Final Payment', amount: 1800 }
  ];
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);
  const profit = totalPayments - totalExpenses;
  var expenseRows = expenses.map(function(e){ return '<tr><td>' + e.item + '</td><td>$' + e.amount + '</td></tr>'; }).join('');
  var paymentRows = payments.map(function(p){ return '<tr><td>' + p.source + '</td><td>$' + p.amount + '</td></tr>'; }).join('');
    budgetSummary.innerHTML =
      '<div class="budget-tables">' +
      '  <div>' +
      '    <h4>Expenses</h4>' +
      '    <table class="budget-table">' +
      '      <thead><tr><th>Item</th><th>Amount</th></tr></thead>' +
      '      <tbody>' + expenseRows + '</tbody>' +
      '    </table>' +
      '  </div>' +
      '  <div>' +
      '    <h4>Payments</h4>' +
      '    <table class="budget-table">' +
      '      <thead><tr><th>Source</th><th>Amount</th></tr></thead>' +
      '      <tbody>' + paymentRows + '</tbody>' +
      '    </table>' +
      '  </div>' +
      '</div>' +
      '<div class="budget-profit"><strong>Profit:</strong> $' + profit + '</div>' +
      '<button class="export-btn" id="export-budget">Export CSV</button>' +
      '<small>Add, edit, and export budget data coming soon.</small>';
    document.getElementById('export-budget').addEventListener('click', function() {
      var csv = 'Type,Item/Source,Amount\n';
      for (var i = 0; i < expenses.length; i++) {
        csv += 'Expense,' + expenses[i].item + ',' + expenses[i].amount + '\n';
      }
      for (var j = 0; j < payments.length; j++) {
        csv += 'Payment,' + payments[j].source + ',' + payments[j].amount + '\n';
      }
      var blob = new Blob([csv], { type: 'text/csv' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'budget.csv';
      a.click();
    });
}

// Vendor & Supplier Management Module
function renderVendors() {
  const vendorList = document.getElementById('vendor-list');
  if (!vendorList) return;
  // Example vendor data
  let vendors = [
    { name: 'Memphis Meats', contact: 'memphis@meats.com', contract: 'Signed', rating: 5 },
    { name: 'Bart’s BBQ Supplies', contact: 'bartbbq@supply.com', contract: 'Pending', rating: 4 },
    { name: 'Chene Gear Rentals', contact: 'chene@gear.com', contract: 'Signed', rating: 5 }
  ];
  var vendorRows = vendors.map(function(v){ return '<tr><td>' + v.name + '</td><td>' + v.contact + '</td><td>' + v.contract + '</td><td>' + Array(v.rating+1).join('★') + '</td></tr>'; }).join('');
  vendorList.innerHTML =
    '<table class="vendor-table">' +
    '  <thead><tr><th>Name</th><th>Contact</th><th>Contract</th><th>Rating</th></tr></thead>' +
    '  <tbody>' + vendorRows + '</tbody>' +
    '</table>' +
    '<small>Add, edit, and rate vendors coming soon.</small>';
}

// Event Calendar Module
function renderCalendar() {
  const calendarView = document.getElementById('calendar-view');
  if (!calendarView) return;
  // Example events
  let events = [
    { time: '8:00 AM', name: 'Setup Begins' },
    { time: '10:00 AM', name: 'Food Prep' },
    { time: '12:00 PM', name: 'Buffet Opens' },
    { time: '3:00 PM', name: 'Cleanup' }
  ];
  var eventRows = events.map(function(e, idx){ return '<tr draggable="true" data-idx="' + idx + '"><td>' + e.time + '</td><td>' + e.name + '</td></tr>'; }).join('');
  calendarView.innerHTML =
    '<table class="calendar-table">' +
    '  <thead><tr><th>Time</th><th>Event</th></tr></thead>' +
    '  <tbody>' + eventRows + '</tbody>' +
    '</table>' +
    '<small>Drag to reorder events. Add scheduling features coming soon.</small>';

  // Drag-and-drop interactivity
  let draggedRow = null;
  calendarView.querySelectorAll('tr[draggable="true"]').forEach(row => {
    row.addEventListener('dragstart', function(e) {
      draggedRow = this;
      e.dataTransfer.effectAllowed = 'move';
    });
    row.addEventListener('dragover', function(e) {
      e.preventDefault();
    });
    row.addEventListener('drop', function(e) {
      e.preventDefault();
      if (draggedRow && draggedRow !== this) {
        const fromIdx = parseInt(draggedRow.getAttribute('data-idx'));
        const toIdx = parseInt(this.getAttribute('data-idx'));
        const moved = events.splice(fromIdx, 1)[0];
        events.splice(toIdx, 0, moved);
        renderCalendar();
      }
      draggedRow = null;
    });
  });
}

// Emergency Info Panel
function renderEmergencyInfo() {
  const emergencyInfo = document.getElementById('emergency-info');
  if (!emergencyInfo) return;
  emergencyInfo.innerHTML =
    '<div class="emergency-panel">' +
    '  <h3>Emergency Contacts</h3>' +
    '  <ul>' +
    '    <li><strong>Event Manager:</strong> Baker Aldridge – <a href="tel:555-123-4567">555-123-4567</a></li>' +
    '    <li><strong>Security:</strong> Chene Gear – <a href="tel:555-987-6543">555-987-6543</a></li>' +
    '    <li><strong>Medical:</strong> Onsite EMT – <a href="tel:555-555-1212">555-555-1212</a></li>' +
    '  </ul>' +
    '  <h4>Instructions</h4>' +
    '  <ol>' +
    '    <li>Stay calm and alert event staff.</li>' +
    '    <li>Call emergency contacts as needed.</li>' +
    '    <li>Follow venue safety protocols.</li>' +
    '  </ol>' +
    '</div>';
}

// Post-Event Reporting Module
function renderReports() {
  const reportSummary = document.getElementById('report-summary');
  if (!reportSummary) return;
  // Example feedback data
  let feedback = [
    { name: 'Lilly', rating: 5, comment: 'Food was amazing!' },
    { name: 'Bart', rating: 4, comment: 'Great teamwork.' }
  ];
  var feedbackRows = feedback.map(function(f){ return '<tr><td>' + f.name + '</td><td>' + f.rating + '</td><td>' + f.comment + '</td></tr>'; }).join('');
    reportSummary.innerHTML =
      '<div class="report-table">' +
      '  <h4>Event Feedback & Analytics</h4>' +
      '  <table>' +
      '    <thead><tr><th>Event</th><th>Rating</th><th>Notes</th></tr></thead>' +
      '    <tbody>' + feedbackRows + '</tbody>' +
      '  </table>' +
      '<button class="export-btn" id="export-reports">Export CSV</button>' +
      '</div>' +
      '<small>Export, print, and analytics features coming soon.</small>';
    document.getElementById('export-reports').addEventListener('click', function() {
      alert('CSV export for reports coming soon!');
    });

  // Feedback form interactivity
  const form = document.getElementById('feedback-form');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const newFeedback = {
      name: formData.get('name'),
      rating: formData.get('rating'),
      comment: formData.get('comment')
    };
    feedback.push(newFeedback);
    // Re-render table
  var feedbackRows = feedback.map(function(f){ return '<tr><td>' + f.name + '</td><td>' + f.rating + '</td><td>' + f.comment + '</td></tr>'; }).join('');
  reportSummary.querySelector('tbody').innerHTML = feedbackRows;
    form.reset();
  });
}

// Alerts & Reminders Module
function renderAlerts() {
  const alertsList = document.getElementById('alerts-list');
  if (!alertsList) return;
  // Example alerts
  const alerts = [
    { message: 'Buffet opens in 30 minutes!', type: 'warning' },
    { message: 'Bart’s shift starts now.', type: 'info' },
    { message: 'Cleanup crew needed in tent 2.', type: 'urgent' }
  ];
  var alertRows = alerts.map(function(a){ return '<div class="alert-banner ' + a.type + '">' + a.message + '</div>'; }).join('');
  alertsList.innerHTML =
    '<div class="alerts">' + alertRows + '</div>' +
    '<small>SMS, email, and push notifications coming soon.</small>';
}

// Staff Management Module
function renderStaffManagement() {
  const staffList = document.getElementById('staff-list');
  if (!staffList) return;
  // Example staff data
  let staff = [
    { name: 'Lilly', role: 'Lead Chef', shift: 'Morning', contact: 'lilly@email.com' },
    { name: 'Bart', role: 'Pitmaster', shift: 'All Day', contact: 'bart@email.com' },
    { name: 'Chene', role: 'Server', shift: 'Afternoon', contact: 'chene@email.com' }
  ];

  // Render table
  function getAvatar(name) {
    if (!name) return '';
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
  return '<span class="staff-avatar" title="' + name + '">' + initials + '</span>';
  }
  var staffRows = staff.map(function(s){
    return '<tr>' +
      '<td>' + getAvatar(s.name) + '</td>' +
      '<td>' + s.name + '</td>' +
      '<td>' + s.role + '</td>' +
      '<td>' + s.shift + '</td>' +
      '<td>' + s.contact + '</td>' +
      '</tr>';
  }).join('');
  staffList.innerHTML =
    '<form id="add-staff-form" class="add-staff-form">' +
    '  <input type="text" name="name" placeholder="Name" required>' +
    '  <input type="text" name="role" placeholder="Role" required>' +
    '  <input type="text" name="shift" placeholder="Shift" required>' +
    '  <input type="email" name="contact" placeholder="Contact Email" required>' +
    '  <button type="submit">Add Staff</button>' +
    '</form>' +
    '<table class="staff-table">' +
    '  <thead><tr><th>Avatar</th><th>Name</th><th>Role</th><th>Shift</th><th>Contact</th></tr></thead>' +
    '  <tbody>' + staffRows + '</tbody>' +
    '</table>';

  // Add staff interactivity
  const form = document.getElementById('add-staff-form');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const newStaff = {
      name: formData.get('name'),
      role: formData.get('role'),
      shift: formData.get('shift'),
      contact: formData.get('contact')
    };
    staff.push(newStaff);
    // Re-render table
  var staffRows = staff.map(function(s){
    return '<tr>' +
      '<td>' + getAvatar(s.name) + '</td>' +
      '<td>' + s.name + '</td>' +
      '<td>' + s.role + '</td>' +
      '<td>' + s.shift + '</td>' +
      '<td>' + s.contact + '</td>' +
      '</tr>';
  }).join('');
  staffList.querySelector('tbody').innerHTML = staffRows;
    form.reset();
  });
}

// Simple authentication (demo only)
function showLogin() {
  var loginDiv = document.createElement('div');
  loginDiv.className = 'login-popup';
  loginDiv.innerHTML = '<form id="login-form" class="login-form">' +
    '<h2>Staff Login</h2>' +
    '<input type="text" name="username" placeholder="Username" required>' +
    '<input type="password" name="password" placeholder="Password" required>' +
    '<button type="submit">Login</button>' +
    '</form>';
  document.body.appendChild(loginDiv);
  document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    loginDiv.remove();
    showNotification('Welcome, ' + this.username.value + '!', 'success');
  });
}
if (!localStorage.getItem('loggedIn')) {
  showLogin();
}

// Role-based permissions (demo)
const userRole = 'admin'; // or 'staff', 'guest'
function canEdit() { return userRole === 'admin' || userRole === 'staff'; }
function canViewReports() { return userRole === 'admin'; }

// Offline support (service worker)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js').then(function(reg) {
    console.log('Service Worker registered!', reg);
  });
}

// Calendar sync (Google/Outlook demo)
function syncCalendar() {
  showNotification('Calendar sync feature coming soon!', 'info');
}

// Drag-and-drop file upload (documents)
const documentUpload = document.getElementById('document-upload');
documentUpload && documentUpload.addEventListener('dragover', function(e) {
  e.preventDefault();
  documentUpload.classList.add('dragover');
});
documentUpload && documentUpload.addEventListener('dragleave', function(e) {
  documentUpload.classList.remove('dragover');
});
documentUpload && documentUpload.addEventListener('drop', function(e) {
  e.preventDefault();
  documentUpload.classList.remove('dragover');
  showNotification('File uploaded: ' + e.dataTransfer.files[0].name, 'success');
});

// Push notifications (demo)
function sendPushNotification(msg) {
  showNotification('Push: ' + msg, 'info');
}

// Cloud backup/export (demo)
function backupToCloud() {
  showNotification('Backup to cloud feature coming soon!', 'info');
}

// Help/tutorial overlay
function showHelpOverlay() {
  var helpDiv = document.createElement('div');
  helpDiv.className = 'help-overlay';
  helpDiv.innerHTML = '<div class="help-content"><h2>Dashboard Help</h2><ul>' +
    '<li>Use the search bar to filter modules.</li>' +
    '<li>Click export buttons to download data.</li>' +
    '<li>Toggle theme and contrast for accessibility.</li>' +
    '<li>Use keyboard shortcuts for quick access.</li>' +
    '</ul><button id="close-help">Close</button></div>';
  document.body.appendChild(helpDiv);
  document.getElementById('close-help').addEventListener('click', function() {
    helpDiv.remove();
  });
}

// Audit log (demo)
function logAudit(action) {
  console.log('Audit:', action, new Date().toISOString());
}

// Performance optimization (large lists)
function optimizePerformance() {
  // Example: virtualize guest list rendering
  showNotification('Performance optimization active!', 'success');
}

// Animated feedback for alerts
function showAlertBanner(type, message) {
  var banner = document.createElement('div');
  banner.className = 'alert-banner ' + type;
  banner.textContent = message;
  banner.classList.add('show');
  document.getElementById('alerts-list').appendChild(banner);
  setTimeout(function() {
    banner.classList.remove('show');
    setTimeout(function() {
      banner.remove();
    }, 400);
  }, 3000);
}

// Animated checklist item removal
function removeChecklistItem(itemElem) {
  itemElem.classList.add('removing');
  setTimeout(function() {
    itemElem.remove();
  }, 400);
}

// Animated AI response
function showAIResponse(responseElem, text) {
  responseElem.textContent = text;
  responseElem.classList.add('show');
  setTimeout(function() {
    responseElem.classList.remove('show');
  }, 2500);
}

// Simple notification system
function showNotification(message, type) {
  var notif = document.createElement('div');
  notif.className = 'notification ' + (type || 'info');
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(function() {
    notif.classList.add('show');
    setTimeout(function() {
      notif.classList.remove('show');
      setTimeout(function() {
        notif.remove();
      }, 400);
    }, 3000);
  }, 10);
}
// Example usage: showNotification('Event updated!', 'success');

// Timeline panel (basic)
function renderTimeline() {
  const timelinePanel = document.getElementById('timeline-panel');
  if (!timelinePanel) return;
  let timeline = [
    { time: '8:00 AM', event: 'Staff Arrive' },
    { time: '9:00 AM', event: 'Prep Begins' },
    { time: '11:00 AM', event: 'Buffet Opens' },
    { time: '2:00 PM', event: 'Cleanup' }
  ];
  var timelineRows = timeline.map(function(t){ return '<li><strong>' + t.time + '</strong>: ' + t.event + '</li>'; }).join('');
  timelinePanel.innerHTML = '<ul class="timeline-list">' + timelineRows + '</ul>';
}

// Keyboard shortcut: open search bar with Ctrl+K
window.addEventListener('keydown', function(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    var searchInput = document.getElementById('global-search');
    if (searchInput) {
      searchInput.focus();
      e.preventDefault();
    }
  }
});

// Interactive Functions for New Dashboard Features

// Workflow Management Functions
function updateJobStatus(jobId) {
  showNotification(`Updating status for job ${jobId}`, 'info');
  // In a real implementation, this would update the database
}

function viewJobDetails(jobId) {
  showNotification(`Viewing details for job ${jobId}`, 'info');
  // In a real implementation, this would open a detailed view
}

// Food Prep Management Functions
function addPrepItem() {
  showNotification('Opening add prep item form...', 'info');
  // In a real implementation, this would open a form modal
}

function filterPrepItems(filter) {
  showNotification(`Filtering prep items by: ${filter}`, 'info');
  // In a real implementation, this would filter the table
}

function searchPrepItems(query) {
  if (query.length > 2) {
    showNotification(`Searching for: ${query}`, 'info');
  }
  // In a real implementation, this would search the table
}

function updatePrepStatus(index) {
  showNotification(`Updating prep item status`, 'success');
  // In a real implementation, this would update the item status
}

function editPrepItem(index) {
  showNotification(`Opening edit form for prep item`, 'info');
  // In a real implementation, this would open an edit form
}

// Cook Monitoring Functions
function logTemperature(index) {
  showNotification('Temperature logged successfully!', 'success');
  // In a real implementation, this would log the temperature
}

function adjustSettings(index) {
  showNotification('Opening adjustment controls...', 'info');
  // In a real implementation, this would open controls
}

function markReady(index) {
  showNotification('Item marked as ready!', 'success');
  // In a real implementation, this would update the status
}

// Equipment Management Functions
function addEquipment() {
  showNotification('Opening add equipment form...', 'info');
}

function scheduleMainteance() {
  showNotification('Opening maintenance scheduler...', 'info');
}

function useEquipment(index) {
  showNotification('Equipment checked out for use', 'success');
}

function maintainEquipment(index) {
  showNotification('Opening maintenance log...', 'info');
}

function reportIssue(index) {
  showNotification('Opening issue report form...', 'warning');
}

// Supplies Management Functions
function addSupplyItem() {
  showNotification('Opening add supply item form...', 'info');
}

function createPurchaseOrder() {
  showNotification('Creating purchase order...', 'info');
}

function adjustStock(index) {
  showNotification('Opening stock adjustment form...', 'info');
}

function reorderItem(index) {
  showNotification('Creating reorder request...', 'success');
}

function quickReorder(itemName) {
  showNotification(`Quick reorder created for ${itemName}`, 'success');
}

// Owner Portal Functions
function switchOwnerTab(tabName) {
  // Hide all tab content
  document.querySelectorAll('.owner-tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Remove active class from all tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected tab content
  const selectedTab = document.getElementById(`owner-${tabName}`);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
  
  // Add active class to clicked tab
  event.target.classList.add('active');
  
  showNotification(`Switched to ${tabName} section`, 'info');
}

function requestOwnerAccess() {
  showNotification('Access request sent to owners', 'info');
}

// Enhanced Temperature Logging
document.addEventListener('DOMContentLoaded', function() {
  const tempLogForm = document.querySelector('.temp-log-form');
  if (tempLogForm) {
    tempLogForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(this);
      const item = formData.get('item');
      const smokerTemp = formData.get('smokerTemp');
      const internalTemp = formData.get('internalTemp');
      const notes = formData.get('notes') || 'No notes';
      
      if (item && smokerTemp && internalTemp) {
        showNotification(`Temperature logged: ${item} - Smoker: ${smokerTemp}°F, Internal: ${internalTemp}°F`, 'success');
        this.reset();
        
        // In a real implementation, this would add to the temperature log table
        const logTable = document.querySelector('.log-table tbody');
        if (logTable) {
          const currentTime = new Date().toLocaleTimeString();
          const newRow = document.createElement('tr');
          newRow.innerHTML = `
            <td>${currentTime}</td>
            <td>${item}</td>
            <td>${smokerTemp}°F</td>
            <td>${internalTemp}°F</td>
            <td>${notes}</td>
            <td>Current User</td>
          `;
          logTable.insertBefore(newRow, logTable.firstChild);
        }
      }
    });
  }
});

// Emergency Information Dashboard
function renderEmergencyInfo() {
  const emergencyContainer = document.getElementById('emergency-info');
  if (!emergencyContainer) return;

  const emergencyHTML = `
    <div class="content-box">
      <div class="sub-section-header">🚨 Emergency Contacts</div>
      <div class="emergency-contacts-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-lg);">
        <div class="emergency-card" style="background: #f8d7da; border: 2px solid #dc3545; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #721c24; margin: 0 0 var(--spacing-md) 0;">🚑 Medical Emergency</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #721c24;">911</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #721c24;">Fire, Police, Ambulance</p>
        </div>
        
        <div class="emergency-card" style="background: #fff3cd; border: 2px solid #ffc107; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #856404; margin: 0 0 var(--spacing-md) 0;">🔥 Fire Department</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #856404;">(555) 911-FIRE</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #856404;">Non-emergency fire line</p>
        </div>
        
        <div class="emergency-card" style="background: #d1ecf1; border: 2px solid #17a2b8; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #0c5460; margin: 0 0 var(--spacing-md) 0;">🏥 Poison Control</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #0c5460;">1-800-222-1222</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #0c5460;">24/7 poison help</p>
        </div>
        
        <div class="emergency-card" style="background: #d4edda; border: 2px solid #28a745; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #155724; margin: 0 0 var(--spacing-md) 0;">👮 Police (Non-Emergency)</h4>
          <div style="font-size: 1.5rem; font-weight: 700; color: #155724;">(555) 311-HELP</div>
          <p style="margin: var(--spacing-sm) 0 0 0; color: #155724;">Non-urgent police matters</p>
        </div>
      </div>
    </div>

    <div class="content-box">
      <div class="sub-section-header">📞 Key Personnel</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-md);">
        <div style="background: white; border: 1px solid #dee2e6; border-radius: var(--border-radius); padding: var(--spacing-md);">
          <h5 style="margin: 0 0 var(--spacing-sm) 0;">Chef Bart (Owner)</h5>
          <div style="font-weight: 700;">(555) 123-4567</div>
          <small>Primary contact for all emergencies</small>
        </div>
        <div style="background: white; border: 1px solid #dee2e6; border-radius: var(--border-radius); padding: var(--spacing-md);">
          <h5 style="margin: 0 0 var(--spacing-sm) 0;">Assistant Manager</h5>
          <div style="font-weight: 700;">(555) 234-5678</div>
          <small>Backup emergency contact</small>
        </div>
        <div style="background: white; border: 1px solid #dee2e6; border-radius: var(--border-radius); padding: var(--spacing-md);">
          <h5 style="margin: 0 0 var(--spacing-sm) 0;">Insurance Agent</h5>
          <div style="font-weight: 700;">(555) 345-6789</div>
          <small>Business insurance claims</small>
        </div>
      </div>
    </div>
  `;

  emergencyContainer.innerHTML = emergencyHTML;
}

// Safety Protocols Dashboard
function renderSafetyProtocols() {
  const safetyContainer = document.getElementById('safety-protocols-info');
  if (!safetyContainer) return;

  const safetyHTML = `
    <div class="content-box">
      <div class="sub-section-header">🛡️ Food Safety Protocols</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg);">
        <div style="background: white; border: 2px solid #28a745; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #28a745; margin: 0 0 var(--spacing-md) 0;">🌡️ Temperature Safety</h4>
          <ul style="margin: 0; padding-left: var(--spacing-lg);">
            <li>Cook meats to 165°F internal temp</li>
            <li>Hold hot foods above 140°F</li>
            <li>Cool foods to 40°F within 4 hours</li>
            <li>Check temps every 2 hours during service</li>
          </ul>
        </div>
        
        <div style="background: white; border: 2px solid #17a2b8; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #17a2b8; margin: 0 0 var(--spacing-md) 0;">🧼 Hygiene Standards</h4>
          <ul style="margin: 0; padding-left: var(--spacing-lg);">
            <li>Wash hands for 20 seconds minimum</li>
            <li>Change gloves between tasks</li>
            <li>Sanitize surfaces every 4 hours</li>
            <li>No bare hand contact with ready-to-eat foods</li>
          </ul>
        </div>
        
        <div style="background: white; border: 2px solid #ffc107; border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #e0a800; margin: 0 0 var(--spacing-md) 0;">🔥 Fire Safety</h4>
          <ul style="margin: 0; padding-left: var(--spacing-lg);">
            <li>Keep fire extinguisher within 30 feet</li>
            <li>Never leave grills unattended</li>
            <li>Clear 10-foot radius around equipment</li>
            <li>Know evacuation routes at all venues</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  safetyContainer.innerHTML = safetyHTML;
}

// Initialize dashboard on load
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all dashboard content
  renderWorkflowProgress();
  renderFoodPrepManagement();
  renderCookingMonitoring();
  renderEquipmentDashboard();
  renderSuppliesDashboard();
  renderBudgetAnalyzer();
  renderEnhancedStaffManagement();
  renderEventCoordination();
  renderTimelineWorkflow();
  renderRevenueReporting();
  renderInventory();
  renderNotes();
  renderGuests();
  renderDocuments();
  renderBudget();
  renderVendors();
  renderCalendar();
  renderEmergencyInfo();
  renderSafetyProtocols();
  renderReports();
  renderAlerts();
  renderStaffManagement();
  renderTimeline();
  renderHomeRootsPricingCalculator();
  renderCustomMenuBuilder();
  
  // Revolutionary AI Features
  renderAIPitBoss();
  renderWeatherMonitor();
  renderTemperaturePrediction();
  renderMarketIntelligence();
  renderCustomerAnalytics();
  
  // Next-Level AI Working Agent & Automation
  renderAIWorkingAgent();
  renderDroneIntegration();
  renderARAssistant();
  renderCostOptimizer();
  renderSmartInventory();
  renderProfitMaximizer();
  renderSMSAlertSystem();
  renderSmartWorkflowManagement();
  
  // Load last viewed page or default to operations
  const currentPage = localStorage.getItem('currentPage') || 'operations';
  showPage(currentPage);
  
  // Set up navigation event listeners
  const navLinks = document.querySelectorAll('.dashboard-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const pageId = this.getAttribute('href').replace('#', '');
      showPage(pageId);
    });
  });
  
  showNotification('🚀 Revolutionary AI-Powered BBQ Dashboard loaded successfully!', 'success');
});

// 🧠 AI WORKING AGENT "CHEF BOT" - Revolutionary Management AI
function renderAIWorkingAgent() {
  const agentContainer = document.getElementById('ai-agent-dashboard');
  if (!agentContainer) return;

  const agentHTML = `
    <div class="ai-agent-console">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--spacing-lg);">
        <div style="display: flex; align-items: center;">
          <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #f59e0b, #fbbf24); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; margin-right: var(--spacing-md); animation: agentPulse 3s infinite;">🧠</div>
          <div>
            <h3 style="color: #ffffff; margin: 0;">Chef Bot - AI Working Agent</h3>
            <p style="color: #fbbf24; margin: 0; font-size: 0.9rem;">Actively Managing Operations</p>
            <div class="agent-status-indicator agent-active">🟢 ACTIVE & LEARNING</div>
          </div>
        </div>
        <div style="text-align: right; color: #ffffff;">
          <div>Decisions Made: <strong style="color: #fbbf24;">1,247</strong></div>
          <div>Success Rate: <strong style="color: #10b981;">98.3%</strong></div>
          <div>Active Tasks: <strong style="color: #3b82f6;">7</strong></div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #fbbf24; margin: 0 0 var(--spacing-md) 0;">🎯 Current AI Actions</h4>
          <div style="color: #ffffff; font-size: 0.9rem;">
            <div style="margin: var(--spacing-sm) 0; padding: var(--spacing-sm); background: rgba(16, 185, 129, 0.2); border-radius: 4px;">
              ✅ <strong>COMPLETED:</strong> Sent SMS alerts to 3 staff members about temperature spike
            </div>
            <div style="margin: var(--spacing-sm) 0; padding: var(--spacing-sm); background: rgba(245, 158, 11, 0.2); border-radius: 4px;">
              ⚡ <strong>IN PROGRESS:</strong> Optimizing workflow for Johnson Wedding (150 guests)
            </div>
            <div style="margin: var(--spacing-sm) 0; padding: var(--spacing-sm); background: rgba(59, 130, 246, 0.2); border-radius: 4px;">
              🤖 <strong>ANALYZING:</strong> Weather impact on afternoon cook schedule
            </div>
          </div>
        </div>

        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-lg);">
          <h4 style="color: #fbbf24; margin: 0 0 var(--spacing-md) 0;">🧠 AI Learning Insights</h4>
          <div style="color: #ffffff; font-size: 0.9rem;">
            <div style="margin: var(--spacing-sm) 0;">
              <strong>Pattern Detected:</strong> Staff respond 40% faster to SMS vs app notifications
            </div>
            <div style="margin: var(--spacing-sm) 0;">
              <strong>Optimization Found:</strong> Starting brisket 15 min earlier prevents 89% of delays
            </div>
            <div style="margin: var(--spacing-sm) 0;">
              <strong>Trend Analysis:</strong> Customer satisfaction increases 23% with proactive updates
            </div>
          </div>
        </div>
      </div>

      <div id="ai-suggestions-container">
        <!-- Real-time suggestions will appear here -->
      </div>

      <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-lg);">
        <button class="interactive-button" onclick="requestAIAnalysis()">🔍 Request Analysis</button>
        <button class="interactive-button" onclick="toggleAIAutonomy()">⚡ Toggle Autonomy</button>
        <button class="interactive-button" onclick="viewAIDecisionLog()">📋 Decision Log</button>
        <button class="interactive-button" onclick="trainAIModel()">🎓 Train Model</button>
      </div>
    </div>
  `;

  agentContainer.innerHTML = agentHTML;
  
  // Start AI suggestion engine
  startAISuggestionEngine();
}

// 📱 AUTOMATED SMS ALERT SYSTEM
function renderSMSAlertSystem() {
  const smsContainer = document.getElementById('sms-dashboard');
  if (!smsContainer) return;

  const smsHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
        <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">📊 SMS Alert Statistics</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); color: #ffffff;">
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: bold; color: #22c55e;">47</div>
            <div style="font-size: 0.9rem;">Alerts Sent Today</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: bold; color: #3b82f6;">98%</div>
            <div style="font-size: 0.9rem;">Delivery Rate</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: bold; color: #f59e0b;">23s</div>
            <div style="font-size: 0.9rem;">Avg Response Time</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 2rem; font-weight: bold; color: #8b5cf6;">12</div>
            <div style="font-size: 0.9rem;">Active Contacts</div>
          </div>
        </div>
      </div>

      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
        <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">⚙️ Alert Triggers</h3>
        <div style="color: #ffffff;">
          <label style="display: flex; align-items: center; margin: var(--spacing-sm) 0;">
            <input type="checkbox" checked style="margin-right: var(--spacing-sm);">
            <span>Temperature alerts (±10°F)</span>
          </label>
          <label style="display: flex; align-items: center; margin: var(--spacing-sm) 0;">
            <input type="checkbox" checked style="margin-right: var(--spacing-sm);">
            <span>Cook time delays (>30 min)</span>
          </label>
          <label style="display: flex; align-items: center; margin: var(--spacing-sm) 0;">
            <input type="checkbox" checked style="margin-right: var(--spacing-sm);">
            <span>Staff schedule changes</span>
          </label>
          <label style="display: flex; align-items: center; margin: var(--spacing-sm) 0;">
            <input type="checkbox" checked style="margin-right: var(--spacing-sm);">
            <span>Customer arrival notifications</span>
          </label>
          <label style="display: flex; align-items: center; margin: var(--spacing-sm) 0;">
            <input type="checkbox" style="margin-right: var(--spacing-sm);">
            <span>Weather impact warnings</span>
          </label>
        </div>
      </div>
    </div>

    <div class="sms-alert-queue">
      <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">📱 Live SMS Feed</h3>
      <div id="sms-feed" style="max-height: 400px; overflow-y: auto;">
        <!-- SMS messages will appear here -->
      </div>
      
      <div style="margin-top: var(--spacing-lg); display: flex; gap: var(--spacing-md);">
        <input type="text" id="manual-sms-message" placeholder="Send manual alert to all staff..." style="flex: 1; padding: var(--spacing-sm); border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: white; border-radius: var(--border-radius);">
        <button class="interactive-button" onclick="sendManualSMS()">📱 Send Alert</button>
        <button class="interactive-button" onclick="sendCustomerUpdate()">👥 Customer Update</button>
      </div>
    </div>

    <div style="margin-top: var(--spacing-lg); display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-md);">
      <div style="background: rgba(16, 185, 129, 0.2); border: 1px solid #10b981; border-radius: var(--border-radius); padding: var(--spacing-md); color: #ffffff;">
        <h4>👨‍🍳 Staff Alerts</h4>
        <div style="font-size: 0.9rem;">
          • Lilly: Brisket ready in 30 min<br>
          • Bart: Check smoker #2 temp<br>
          • Chene: Customer ETA 2:15 PM
        </div>
      </div>
      
      <div style="background: rgba(59, 130, 246, 0.2); border: 1px solid #3b82f6; border-radius: var(--border-radius); padding: var(--spacing-md); color: #ffffff;">
        <h4>👥 Customer Updates</h4>
        <div style="font-size: 0.9rem;">
          • Johnson Wedding: On schedule<br>
          • Miller Corp: 15 min early arrival<br>
          • Smith Party: Weather update sent
        </div>
      </div>
      
      <div style="background: rgba(245, 158, 11, 0.2); border: 1px solid #f59e0b; border-radius: var(--border-radius); padding: var(--spacing-md); color: #ffffff;">
        <h4>⚠️ System Alerts</h4>
        <div style="font-size: 0.9rem;">
          • High wind warning active<br>
          • Backup power system check<br>
          • Equipment maintenance due
        </div>
      </div>
    </div>
  `;

  smsContainer.innerHTML = smsHTML;
  
  // Initialize SMS feed
  initializeSMSFeed();
}

// ⚡ SMART WORKFLOW MANAGEMENT
function renderSmartWorkflowManagement() {
  const workflowContainer = document.getElementById('smart-workflow-dashboard');
  if (!workflowContainer) return;

  const workflowHTML = `
    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
        <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">🎯 Johnson Wedding - Live Workflow</h3>
        
        <div class="progress-timeline">
          <div class="timeline-dot completed"></div>
          <div class="timeline-line completed"></div>
          <div class="timeline-dot completed"></div>
          <div class="timeline-line completed"></div>
          <div class="timeline-dot active"></div>
          <div class="timeline-line"></div>
          <div class="timeline-dot"></div>
          <div class="timeline-line"></div>
          <div class="timeline-dot"></div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: var(--spacing-sm); margin-top: var(--spacing-md);">
          <div style="text-align: center; color: #10b981; font-size: 0.8rem;">
            <div>✅ Planning</div>
            <div>Completed</div>
          </div>
          <div style="text-align: center; color: #10b981; font-size: 0.8rem;">
            <div>✅ Shopping</div>
            <div>Completed</div>
          </div>
          <div style="text-align: center; color: #fbbf24; font-size: 0.8rem;">
            <div>⚡ Prep Work</div>
            <div>In Progress</div>
          </div>
          <div style="text-align: center; color: #6b7280; font-size: 0.8rem;">
            <div>⏳ Cooking</div>
            <div>Pending</div>
          </div>
          <div style="text-align: center; color: #6b7280; font-size: 0.8rem;">
            <div>⏳ Service</div>
            <div>Pending</div>
          </div>
        </div>
      </div>

      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
        <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">📊 Efficiency Metrics</h3>
        <div style="color: #ffffff;">
          <div style="margin: var(--spacing-sm) 0; display: flex; justify-content: space-between;">
            <span>On-Time Rate:</span><span style="color: #10b981; font-weight: bold;">94%</span>
          </div>
          <div style="margin: var(--spacing-sm) 0; display: flex; justify-content: space-between;">
            <span>Efficiency Score:</span><span style="color: #3b82f6; font-weight: bold;">87%</span>
          </div>
          <div style="margin: var(--spacing-sm) 0; display: flex; justify-content: space-between;">
            <span>Cost Variance:</span><span style="color: #f59e0b; font-weight: bold;">-3%</span>
          </div>
          <div style="margin: var(--spacing-sm) 0; display: flex; justify-content: space-between;">
            <span>Quality Score:</span><span style="color: #10b981; font-weight: bold;">96%</span>
          </div>
        </div>
      </div>
    </div>

    <div style="margin-bottom: var(--spacing-lg);">
      <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">🔄 Active Workflow Stages</h3>
      <div style="display: grid; gap: var(--spacing-md);">
        <div class="workflow-stage stage-active">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h4 style="margin: 0; color: #fbbf24;">🥩 Prep Work - Johnson Wedding</h4>
              <p style="margin: var(--spacing-xs) 0; color: #cbd5e1;">150 guests • Brisket, Pulled Pork, Wings</p>
            </div>
            <div style="text-align: right;">
              <div style="color: #fbbf24; font-weight: bold;">73% Complete</div>
              <div style="color: #cbd5e1; font-size: 0.9rem;">ETA: 2:30 PM</div>
            </div>
          </div>
          <div style="margin-top: var(--spacing-md);">
            <div style="background: rgba(255,255,255,0.1); height: 8px; border-radius: 4px; overflow: hidden;">
              <div style="width: 73%; height: 100%; background: linear-gradient(90deg, #fbbf24, #f59e0b); border-radius: 4px;"></div>
            </div>
          </div>
        </div>

        <div class="workflow-stage stage-completed">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h4 style="margin: 0; color: #10b981;">🛒 Shopping - Miller Corp Event</h4>
              <p style="margin: var(--spacing-xs) 0; color: #cbd5e1;">75 guests • Corporate lunch menu</p>
            </div>
            <div style="text-align: right;">
              <div style="color: #10b981; font-weight: bold;">✅ Completed</div>
              <div style="color: #cbd5e1; font-size: 0.9rem;">Finished early</div>
            </div>
          </div>
        </div>

        <div class="workflow-stage stage-delayed">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h4 style="margin: 0; color: #ef4444;">🔥 Cooking - Smith Anniversary</h4>
              <p style="margin: var(--spacing-xs) 0; color: #cbd5e1;">25 guests • Ribs and sides</p>
            </div>
            <div style="text-align: right;">
              <div style="color: #ef4444; font-weight: bold;">⚠️ 20 min delay</div>
              <div style="color: #cbd5e1; font-size: 0.9rem;">Weather impact</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="workflow-suggestions-container">
      <!-- Real-time workflow suggestions will appear here -->
    </div>

    <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-lg);">
      <button class="interactive-button" onclick="optimizeWorkflow()">⚡ Auto-Optimize</button>
      <button class="interactive-button" onclick="addWorkflowStage()">➕ Add Stage</button>
      <button class="interactive-button" onclick="viewWorkflowAnalytics()">📊 Analytics</button>
      <button class="interactive-button" onclick="exportWorkflowReport()">📋 Export Report</button>
    </div>
  `;

  workflowContainer.innerHTML = workflowHTML;
  
  // Start workflow monitoring
  startWorkflowMonitoring();
}

// 🤖 AI PIT BOSS ASSISTANT "SMOKEY" - Revolutionary Feature #1
function renderAIPitBoss() {
  const aiContainer = document.getElementById('ai-pit-boss-dashboard');
  if (!aiContainer) return;

  const aiHTML = `
    <div class="ai-chat-interface">
      <div style="display: flex; align-items: center; margin-bottom: var(--spacing-lg);">
        <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; margin-right: var(--spacing-md);">🤖</div>
        <div>
          <h3 style="color: #ffffff; margin: 0;">Smokey - Your AI Pit Boss</h3>
          <p style="color: #cbd5e1; margin: 0; font-size: 0.9rem;">Powered by BBQ Intelligence Engine v2.0</p>
        </div>
        <button class="voice-command-btn" onclick="toggleVoiceCommand()" title="Voice Commands">🎤</button>
      </div>

      <div class="ai-response" id="ai-current-advice">
        🔥 <strong>Current Advice:</strong> Based on today's humidity (78%) and wind patterns, increase smoker temp by 15°F and extend brisket cook time by 30 minutes for optimal tenderness.
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-md); margin-top: var(--spacing-lg);">
        <div class="smart-recommendation">
          <strong>🧠 Smart Recommendation</strong><br>
          Based on historical data, Johnson Wedding (150 guests) will need 85 lbs mixed meats. Suggest: 40 lbs brisket, 25 lbs pulled pork, 20 lbs chicken.
        </div>
        
        <div class="smart-recommendation">
          <strong>⚡ Real-Time Alert</strong><br>
          Smoker #2 temperature dropping. Wind shift detected. Recommend adjusting dampers and adding 2 logs within 10 minutes.
        </div>
        
        <div class="smart-recommendation">
          <strong>📊 Efficiency Tip</strong><br>
          Prep timeline optimization: Start chicken wings 45 min later than scheduled to prevent overcooking during service.
        </div>
      </div>

      <div style="margin-top: var(--spacing-lg);">
        <h4 style="color: #ffffff; margin-bottom: var(--spacing-md);">Ask Smokey Anything:</h4>
        <div style="display: flex; gap: var(--spacing-sm); flex-wrap: wrap;">
          <button class="interactive-button" onclick="askAI('weather-impact')">How's weather affecting my cook?</button>
          <button class="interactive-button" onclick="askAI('time-estimate')">When will brisket be ready?</button>
          <button class="interactive-button" onclick="askAI('troubleshoot')">Troubleshoot temperature issue</button>
          <button class="interactive-button" onclick="askAI('optimize')">Optimize my workflow</button>
        </div>
        
        <div style="margin-top: var(--spacing-md); display: flex; gap: var(--spacing-sm);">
          <input type="text" id="ai-chat-input" placeholder="Ask Smokey anything about BBQ..." style="flex: 1; padding: var(--spacing-sm); border: 1px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: white; border-radius: var(--border-radius);">
          <button class="interactive-button" onclick="sendAIMessage()">Send</button>
        </div>
      </div>
    </div>
  `;

  aiContainer.innerHTML = aiHTML;
}

// 🌤️ LIVE WEATHER IMPACT MONITOR - Revolutionary Feature #2
function renderWeatherMonitor() {
  const weatherContainer = document.getElementById('weather-impact-dashboard');
  if (!weatherContainer) return;

  const weatherHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg);">
      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
        <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">🌡️ Current Conditions</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); color: #ffffff;">
          <div>Temperature: <strong>72°F</strong></div>
          <div>Feels Like: <strong>78°F</strong></div>
          <div>Humidity: <strong>78%</strong></div>
          <div>Wind: <strong>12 mph SW</strong></div>
          <div>Pressure: <strong>29.92"</strong></div>
          <div>UV Index: <strong>6 (High)</strong></div>
        </div>
        
        <div class="weather-alert">
          <strong>⚠️ BBQ Impact Alert:</strong> High humidity detected! Increase smoker temperature by 15-20°F and expect 25% longer cook times.
        </div>
      </div>

      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
        <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">📈 3-Hour Forecast Impact</h3>
        <div style="color: #ffffff;">
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
            <span>12 PM</span><span>74°F, 15 mph wind</span><span style="color: #fbbf24;">⚠️ Adjust dampers</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
            <span>1 PM</span><span>76°F, 18 mph wind</span><span style="color: #ef4444;">🚨 High wind alert</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
            <span>2 PM</span><span>78°F, 8 mph wind</span><span style="color: #10b981;">✅ Optimal conditions</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0;">
            <span>3 PM</span><span>75°F, 5 mph wind</span><span style="color: #10b981;">✅ Perfect for service</span>
          </div>
        </div>
      </div>
    </div>

    <div style="margin-top: var(--spacing-lg); background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
      <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">🎯 Smart Weather Recommendations</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-md);">
        <div style="background: rgba(16, 185, 129, 0.2); border: 1px solid #10b981; border-radius: var(--border-radius); padding: var(--spacing-md); color: #ffffff;">
          <strong>🔥 Smoker Adjustments</strong><br>
          • Increase target temp to 240°F<br>
          • Add extra wood every 45 min<br>
          • Shield from wind on west side
        </div>
        <div style="background: rgba(249, 115, 22, 0.2); border: 1px solid #f97316; border-radius: var(--border-radius); padding: var(--spacing-md); color: #ffffff;">
          <strong>⏰ Timing Adjustments</strong><br>
          • Start brisket 45 min early<br>
          • Wrap ribs 30 min later<br>
          • Plan for 20% longer overall cook
        </div>
        <div style="background: rgba(139, 92, 246, 0.2); border: 1px solid #8b5cf6; border-radius: var(--border-radius); padding: var(--spacing-md); color: #ffffff;">
          <strong>🎪 Event Recommendations</strong><br>
          • Set up wind barriers at 2 PM<br>
          • Move guest seating eastward<br>
          • Prep shade coverage by 1 PM
        </div>
      </div>
    </div>
  `;

  weatherContainer.innerHTML = weatherHTML;
  
  // Simulate real-time weather updates
  setInterval(updateWeatherData, 300000); // Update every 5 minutes
}

// 🧠 SMART TEMPERATURE PREDICTION ENGINE - Revolutionary Feature #3
function renderTemperaturePrediction() {
  const predictionContainer = document.getElementById('temperature-prediction-dashboard');
  if (!predictionContainer) return;

  const predictionHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: var(--spacing-lg);">
      <div class="prediction-card">
        <h3 style="margin: 0 0 var(--spacing-md) 0;">🥩 Brisket #1 - 14 lb Prime</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-md);">
          <div>Started: <strong>6:00 AM</strong></div>
          <div>Current Temp: <strong>162°F</strong></div>
          <div>Target: <strong>203°F</strong></div>
          <div>Estimated Done: <strong>3:45 PM</strong></div>
        </div>
        
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-md); margin: var(--spacing-md) 0;">
          <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
            <span>AI Confidence:</span><span><strong>94%</strong></span>
          </div>
          <div class="accuracy-meter">
            <div class="accuracy-fill" style="width: 94%;"></div>
          </div>
        </div>
        
        <div style="color: #34d399; font-weight: 600;">
          🎯 <strong>Smart Tip:</strong> Based on temperature curve analysis, wrap in butcher paper at 175°F (estimated 2:15 PM) for optimal bark retention.
        </div>
      </div>

      <div class="prediction-card">
        <h3 style="margin: 0 0 var(--spacing-md) 0;">🍗 Chicken Wings - 8 lbs</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-md);">
          <div>Start Time: <strong>1:30 PM</strong></div>
          <div>Cook Method: <strong>Direct Heat</strong></div>
          <div>Target Temp: <strong>165°F</strong></div>
          <div>Ready Time: <strong>2:45 PM</strong></div>
        </div>
        
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-md); margin: var(--spacing-md) 0;">
          <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
            <span>AI Confidence:</span><span><strong>98%</strong></span>
          </div>
          <div class="accuracy-meter">
            <div class="accuracy-fill" style="width: 98%;"></div>
          </div>
        </div>
        
        <div style="color: #34d399; font-weight: 600;">
          ⚡ <strong>Optimization:</strong> Flip wings every 20 minutes. Sauce application at 2:30 PM for perfect caramelization.
        </div>
      </div>

      <div class="prediction-card">
        <h3 style="margin: 0 0 var(--spacing-md) 0;">🐷 Pork Shoulder - 12 lb</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-md);">
          <div>Started: <strong>4:00 AM</strong></div>
          <div>Current Temp: <strong>189°F</strong></div>
          <div>Target: <strong>205°F</strong></div>
          <div>Ready Time: <strong>2:30 PM</strong></div>
        </div>
        
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-md); margin: var(--spacing-md) 0;">
          <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-sm);">
            <span>AI Confidence:</span><span><strong>91%</strong></span>
          </div>
          <div class="accuracy-meter">
            <div class="accuracy-fill" style="width: 91%;"></div>
          </div>
        </div>
        
        <div style="color: #fbbf24; font-weight: 600;">
          ⏰ <strong>Stall Alert:</strong> Entering stall phase. Wrap in foil now or expect 2-hour delay. Current trajectory on schedule.
        </div>
      </div>
    </div>

    <div style="margin-top: var(--spacing-lg); background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg);">
      <h3 style="color: #ffffff; margin: 0 0 var(--spacing-md) 0;">📊 AI Learning Dashboard</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-md); color: #ffffff;">
        <div style="text-align: center;">
          <div style="font-size: 2rem; font-weight: bold; color: #34d399;">847</div>
          <div>Successful Predictions</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2rem; font-weight: bold; color: #3b82f6;">96.2%</div>
          <div>Average Accuracy</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2rem; font-weight: bold; color: #f59e0b;">±8</div>
          <div>Minutes Avg Error</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2rem; font-weight: bold; color: #8b5cf6;">23</div>
          <div>Learning Patterns</div>
        </div>
      </div>
    </div>
  `;

  predictionContainer.innerHTML = predictionHTML;
}

// 📈 MARKET INTELLIGENCE ENGINE - Revolutionary Feature #4
function renderMarketIntelligence() {
  const marketContainer = document.getElementById('market-intelligence-dashboard');
  if (!marketContainer) return;

  const marketHTML = `
    <div class="market-trend-chart">
      <h3 style="color: #ffffff; margin: 0 0 var(--spacing-lg) 0;">🎯 Local Catering Market Analysis</h3>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-lg); color: #ffffff;">
          <h4>📊 Market Trends</h4>
          <div class="trend-indicator trend-up">BBQ Catering: +23% ↗️</div>
          <div class="trend-indicator trend-up">Corporate Events: +18% ↗️</div>
          <div class="trend-indicator trend-down">Wedding Market: -8% ↘️</div>
          <div class="trend-indicator trend-up">Private Parties: +31% ↗️</div>
        </div>
        
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-lg); color: #ffffff;">
          <h4>💰 Competitor Analysis</h4>
          <div style="margin: var(--spacing-sm) 0;">
            <strong>Your Position:</strong> #2 in market<br>
            <strong>Avg. Competitor Price:</strong> $18.50/guest<br>
            <strong>Your Avg. Price:</strong> $16.75/guest<br>
            <strong>Opportunity:</strong> +$1.25 pricing headroom
          </div>
        </div>
        
        <div style="background: rgba(255,255,255,0.1); border-radius: var(--border-radius); padding: var(--spacing-lg); color: #ffffff;">
          <h4>📈 Demand Forecast</h4>
          <div style="margin: var(--spacing-sm) 0;">
            <strong>Next 30 Days:</strong><br>
            High demand: Nov 2-10 (Graduation season)<br>
            Low demand: Nov 15-20<br>
            <strong>Recommended Action:</strong> Raise prices 15% for Nov 2-10
          </div>
        </div>
      </div>
      
      <div class="smart-recommendation">
        <strong>🧠 AI Market Recommendation:</strong> Based on local event patterns and competitor pricing, increase your premium package pricing by $2.50/guest. Market research shows 78% customer retention at this price point with 24% profit increase.
      </div>
    </div>

    <div style="margin-top: var(--spacing-lg); display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg);">
      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg); color: #ffffff;">
        <h4>🎯 Optimal Pricing Strategy</h4>
        <div style="margin: var(--spacing-sm) 0;">
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-xs) 0;">
            <span>Corporate Events:</span><span><strong>$19.50/guest</strong></span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-xs) 0;">
            <span>Weddings:</span><span><strong>$22.00/guest</strong></span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-xs) 0;">
            <span>Private Parties:</span><span><strong>$17.25/guest</strong></span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: var(--spacing-xs) 0;">
            <span>Last-Minute Orders:</span><span><strong>$25.00/guest</strong></span>
          </div>
        </div>
      </div>
      
      <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg); color: #ffffff;">
        <h4>🚀 Growth Opportunities</h4>
        <div style="margin: var(--spacing-sm) 0;">
          <div style="color: #34d399; margin: var(--spacing-xs) 0;">
            ✅ <strong>Vegan BBQ Options:</strong> 34% market gap
          </div>
          <div style="color: #34d399; margin: var(--spacing-xs) 0;">
            ✅ <strong>Breakfast Catering:</strong> 67% untapped market
          </div>
          <div style="color: #fbbf24; margin: var(--spacing-xs) 0;">
            ⚠️ <strong>Late-Night Events:</strong> High demand, low supply
          </div>
          <div style="color: #34d399; margin: var(--spacing-xs) 0;">
            ✅ <strong>Corporate Partnerships:</strong> $45K potential
          </div>
        </div>
      </div>
    </div>
  `;

  marketContainer.innerHTML = marketHTML;
}

// 👥 CUSTOMER BEHAVIOR ANALYTICS - Revolutionary Feature #5
function renderCustomerAnalytics() {
  const customerContainer = document.getElementById('customer-analytics-dashboard');
  if (!customerContainer) return;

  const customerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg); margin-bottom: var(--spacing-lg);">
      <div class="customer-insight-card">
        <h4>📊 Customer Segmentation</h4>
        <div style="margin: var(--spacing-md) 0;">
          <div style="display: flex; justify-content: space-between; margin: var(--spacing-sm) 0;">
            <span>Corporate Clients:</span><span><strong>45% (High Value)</strong></span>
          </div>
          <div style="display: flex; justify-content: space-between; margin: var(--spacing-sm) 0;">
            <span>Private Parties:</span><span><strong>35% (Frequent)</strong></span>
          </div>
          <div style="display: flex; justify-content: space-between; margin: var(--spacing-sm) 0;">
            <span>Weddings:</span><span><strong>20% (Premium)</strong></span>
          </div>
        </div>
        
        <div style="background: rgba(52, 211, 153, 0.2); border-radius: var(--border-radius); padding: var(--spacing-sm); margin-top: var(--spacing-md);">
          <strong>💡 Insight:</strong> Corporate clients book 2.3x larger orders and tip 40% more than average.
        </div>
      </div>

      <div class="customer-insight-card">
        <h4>🔄 Repeat Business Tracker</h4>
        <div style="margin: var(--spacing-md) 0;">
          <div>Johnson Corp (12 orders)</div>
          <div class="loyalty-meter">
            <span>Loyalty:</span>
            <div class="loyalty-bar">
              <div class="loyalty-fill" style="width: 92%;"></div>
            </div>
            <span>92%</span>
          </div>
          
          <div>Smith Family (8 orders)</div>
          <div class="loyalty-meter">
            <span>Loyalty:</span>
            <div class="loyalty-bar">
              <div class="loyalty-fill" style="width: 78%;"></div>
            </div>
            <span>78%</span>
          </div>
          
          <div>Miller Wedding Co (5 orders)</div>
          <div class="loyalty-meter">
            <span>Loyalty:</span>
            <div class="loyalty-bar">
              <div class="loyalty-fill" style="width: 85%;"></div>
            </div>
            <span>85%</span>
          </div>
        </div>
      </div>

      <div class="customer-insight-card">
        <h4>🎯 Personalized Recommendations</h4>
        <div style="margin: var(--spacing-md) 0;">
          <div style="background: rgba(16, 185, 129, 0.2); border-radius: var(--border-radius); padding: var(--spacing-sm); margin: var(--spacing-xs) 0;">
            <strong>Johnson Corp:</strong> Always orders brisket + wings. Suggest premium brisket upgrade for 20% more profit.
          </div>
          <div style="background: rgba(249, 115, 22, 0.2); border-radius: var(--border-radius); padding: var(--spacing-sm); margin: var(--spacing-xs) 0;">
            <strong>Smith Family:</strong> Orders every 3 months. Send reminder email on Oct 25th with 10% loyalty discount.
          </div>
          <div style="background: rgba(139, 92, 246, 0.2); border-radius: var(--border-radius); padding: var(--spacing-sm); margin: var(--spacing-xs) 0;">
            <strong>Miller Wedding Co:</strong> Books 6 months ahead. Reach out now for spring 2026 bookings.
          </div>
        </div>
      </div>
    </div>

    <div style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: var(--border-radius); padding: var(--spacing-lg); color: #ffffff;">
      <h3>🏆 Customer Success Metrics</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--spacing-lg); margin-top: var(--spacing-lg);">
        <div style="text-align: center;">
          <div style="font-size: 2.5rem; font-weight: bold; color: #34d399;">94%</div>
          <div>Customer Satisfaction</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2.5rem; font-weight: bold; color: #3b82f6;">67%</div>
          <div>Repeat Customer Rate</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2.5rem; font-weight: bold; color: #f59e0b;">4.8</div>
          <div>Average Rating</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2.5rem; font-weight: bold; color: #8b5cf6;">$1,247</div>
          <div>Avg Order Value</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 2.5rem; font-weight: bold; color: #ef4444;">23</div>
          <div>Referrals This Month</div>
        </div>
      </div>
      
      <div class="smart-recommendation" style="margin-top: var(--spacing-lg);">
        <strong>🎯 AI Customer Strategy:</strong> Focus on corporate client acquisition - they generate 3.2x more revenue and have 85% higher lifetime value. Implement loyalty program for private party customers to increase repeat rate from 67% to projected 82%.
      </div>
    </div>
  `;

  customerContainer.innerHTML = customerHTML;
}

// Home Roots Catering Price Calculator Functions
function updatePortionRecommendations() {
  const guestCount = parseInt(document.getElementById('guest-count').value) || 0;
  const eventType = document.getElementById('event-type').value;
  const recommendationsDiv = document.getElementById('portion-recommendations');
  
  if (!recommendationsDiv) return;
  
  const portionSizes = {
    light: 0.3,
    standard: 0.5,
    heavy: 0.75
  };
  
  const meatNeeded = (guestCount * portionSizes[eventType]).toFixed(1);
  const sidesNeeded = Math.ceil(guestCount / 8); // Assuming 8 servings per 1/2 pint
  
  recommendationsDiv.innerHTML = `
    <strong>For ${guestCount} guests (${eventType} portions):</strong><br>
    🥩 Total meat needed: ${meatNeeded} lbs<br>
    🥗 Recommended sides: ${sidesNeeded} half-pints per side<br>
    💡 Popular combo: 60% Brisket/Pulled Pork, 40% Chicken/Sausage
  `;
  
  calculateTotals();
}

function calculateTotals() {
  if (!window.homeRootsMenuItems) return;
  
  let meatTotal = 0;
  let sidesTotal = 0;
  
  // Calculate meat totals
  window.homeRootsMenuItems.forEach((item, index) => {
    const qty = parseFloat(document.getElementById(`meat-qty-${index}`).value) || 0;
    const itemTotal = qty * item.price;
    meatTotal += itemTotal;
    
    // Update display
    document.getElementById(`meat-lbs-${index}`).textContent = `${qty} ${item.unit}`;
    document.getElementById(`meat-price-${index}`).textContent = itemTotal.toFixed(2);
  });
  
  // Calculate sides totals
  window.homeRootsSides.forEach((side, index) => {
    const qty = parseFloat(document.getElementById(`side-qty-${index}`).value) || 0;
    const itemTotal = qty * side.price;
    sidesTotal += itemTotal;
    
    // Update display  
    const servings = qty * 8; // 8 servings per 1/2 pint
    document.getElementById(`side-servings-${index}`).textContent = `${servings} servings`;
    document.getElementById(`side-price-${index}`).textContent = itemTotal.toFixed(2);
  });
  
  // Update totals
  document.getElementById('meat-total').textContent = meatTotal.toFixed(2);
  document.getElementById('sides-total').textContent = sidesTotal.toFixed(2);
  
  // Calculate package summary
  const foodCost = meatTotal + sidesTotal;
  const laborPercentage = parseFloat(document.getElementById('labor-percentage').value) || 0;
  const profitMargin = parseFloat(document.getElementById('profit-margin').value) || 0;
  
  const laborCost = foodCost * (laborPercentage / 100);
  const subtotal = foodCost + laborCost;
  const profitAmount = subtotal * (profitMargin / 100);
  const finalTotal = subtotal + profitAmount;
  
  const guestCount = parseInt(document.getElementById('guest-count').value) || 1;
  const perGuest = finalTotal / guestCount;
  
  // Update package summary
  document.getElementById('food-cost').textContent = foodCost.toFixed(2);
  document.getElementById('labor-cost').textContent = laborCost.toFixed(2);
  document.getElementById('subtotal').textContent = subtotal.toFixed(2);
  document.getElementById('profit-amount').textContent = profitAmount.toFixed(2);
  document.getElementById('final-total').textContent = finalTotal.toFixed(2);
  document.getElementById('per-guest').textContent = perGuest.toFixed(2);
}

function generateQuote() {
  const guestCount = document.getElementById('guest-count').value;
  const eventType = document.getElementById('event-type').value;
  const finalTotal = document.getElementById('final-total').textContent;
  const perGuest = document.getElementById('per-guest').textContent;
  
  const quote = `
=== OL' BART'S SOUTHERN EATS CATERING QUOTE ===

Event Details:
- Guests: ${guestCount}
- Service Level: ${eventType} portions
- Date: ${new Date().toLocaleDateString()}

Package Total: $${finalTotal}
Price per Guest: $${perGuest}

"A True Post-Oak Texas BBQ with a Memphis Twist"

Contact: Ol' Bart Southern Eats
Phone: [Your Phone Number]
Email: [Your Email]
Website: www.olbartsoutherneats.com

Thank you for choosing Ol' Bart's!
  `;
  
  // Create downloadable quote
  const blob = new Blob([quote], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Ol-Barts-Quote-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  
  showNotification('Quote generated and downloaded!', 'success');
}

// Custom Menu Builder Functions
function addCustomItem() {
  const name = document.getElementById('custom-item-name').value.trim();
  const price = parseFloat(document.getElementById('custom-item-price').value);
  const unit = document.getElementById('custom-item-unit').value;
  
  if (!name || !price || price < 0) {
    showNotification('Please fill in all fields with valid values', 'warning');
    return;
  }
  
  const newItem = { name, price, unit, id: Date.now() };
  window.customMenuItems.push(newItem);
  
  // Save to localStorage
  localStorage.setItem('customMenuItems', JSON.stringify(window.customMenuItems));
  
  // Clear form
  document.getElementById('custom-item-name').value = '';
  document.getElementById('custom-item-price').value = '';
  document.getElementById('custom-item-unit').value = 'lb';
  
  updateCustomItemsList();
  updateCustomCalculator();
  
  showNotification(`Added ${name} to custom menu`, 'success');
}

function removeCustomItem(id) {
  window.customMenuItems = window.customMenuItems.filter(item => item.id !== id);
  localStorage.setItem('customMenuItems', JSON.stringify(window.customMenuItems));
  updateCustomItemsList();
  updateCustomCalculator();
  showNotification('Item removed', 'info');
}

function updateCustomItemsList() {
  const listContainer = document.getElementById('custom-items-list');
  if (!listContainer) return;
  
  if (window.customMenuItems.length === 0) {
    listContainer.innerHTML = '<div style="padding: var(--spacing-md); text-align: center; color: #6b7280;">No custom items added yet</div>';
    return;
  }
  
  const itemsHTML = window.customMenuItems.map(item => `
    <div style="display: grid; grid-template-columns: 2fr 1fr 1fr auto; gap: var(--spacing-sm); padding: var(--spacing-sm); border-bottom: 1px solid #e5e7eb; align-items: center;">
      <span>${item.name}</span>
      <span>$${item.price}</span>
      <span>${item.unit}</span>
      <button onclick="removeCustomItem(${item.id})" style="background: #ef4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;">×</button>
    </div>
  `).join('');
  
  listContainer.innerHTML = itemsHTML;
}

function updateCustomCalculator() {
  const calculatorContainer = document.getElementById('custom-calculation-rows');
  if (!calculatorContainer) return;
  
  if (window.customMenuItems.length === 0) {
    calculatorContainer.innerHTML = '<div style="padding: var(--spacing-md); text-align: center; color: #6b7280;">Add custom items to start calculating</div>';
    return;
  }
  
  const rowsHTML = window.customMenuItems.map((item, index) => `
    <div style="display: grid; grid-template-columns: 2fr 1fr 100px 1fr; gap: var(--spacing-sm); padding: var(--spacing-sm); border-bottom: 1px solid #e5e7eb; align-items: center;">
      <span>${item.name}</span>
      <span>$${item.price}/${item.unit}</span>
      <input type="number" min="0" value="0" id="custom-item-qty-${index}" onchange="calculateCustomTotals()" style="padding: 4px; border: 1px solid #d1d5db; border-radius: 4px;">
      <span class="price-display">$<span id="custom-item-total-${index}">0.00</span></span>
    </div>
  `).join('');
  
  calculatorContainer.innerHTML = rowsHTML;
}

function calculateCustomTotals() {
  if (!window.customMenuItems) return;
  
  let foodTotal = 0;
  
  // Calculate individual item totals
  window.customMenuItems.forEach((item, index) => {
    const qtyElement = document.getElementById(`custom-item-qty-${index}`);
    const totalElement = document.getElementById(`custom-item-total-${index}`);
    
    if (qtyElement && totalElement) {
      const qty = parseFloat(qtyElement.value) || 0;
      const itemTotal = qty * item.price;
      foodTotal += itemTotal;
      totalElement.textContent = itemTotal.toFixed(2);
    }
  });
  
  // Get percentages
  const foodCostPercent = parseFloat(document.getElementById('custom-food-cost-percent').value) || 35;
  const laborPercent = parseFloat(document.getElementById('custom-labor-percent').value) || 25;
  const overheadPercent = parseFloat(document.getElementById('custom-overhead-percent').value) || 15;
  const profitPercent = parseFloat(document.getElementById('custom-profit-percent').value) || 25;
  
  // Calculate costs based on percentages
  const totalCostPercent = foodCostPercent + laborPercent + overheadPercent + profitPercent;
  const multiplier = 100 / foodCostPercent;
  
  const laborCost = foodTotal * (laborPercent / foodCostPercent);
  const overheadCost = foodTotal * (overheadPercent / foodCostPercent);
  const profitAmount = foodTotal * (profitPercent / foodCostPercent);
  const finalTotal = foodTotal + laborCost + overheadCost + profitAmount;
  
  const guestCount = parseInt(document.getElementById('custom-guest-count').value) || 1;
  const perGuest = finalTotal / guestCount;
  
  // Update display
  document.getElementById('custom-food-total').textContent = foodTotal.toFixed(2);
  document.getElementById('custom-labor-total').textContent = laborCost.toFixed(2);
  document.getElementById('custom-overhead-total').textContent = overheadCost.toFixed(2);
  document.getElementById('custom-profit-total').textContent = profitAmount.toFixed(2);
  document.getElementById('custom-final-total').textContent = finalTotal.toFixed(2);
  document.getElementById('custom-per-guest').textContent = perGuest.toFixed(2);
}

function saveCustomPackage() {
  const eventName = document.getElementById('custom-event-name').value || 'Custom Package';
  const packageData = {
    name: eventName,
    items: window.customMenuItems,
    guestCount: document.getElementById('custom-guest-count').value,
    totals: {
      food: document.getElementById('custom-food-total').textContent,
      labor: document.getElementById('custom-labor-total').textContent,
      overhead: document.getElementById('custom-overhead-total').textContent,
      profit: document.getElementById('custom-profit-total').textContent,
      final: document.getElementById('custom-final-total').textContent,
      perGuest: document.getElementById('custom-per-guest').textContent
    },
    date: new Date().toISOString()
  };
  
  const savedPackages = JSON.parse(localStorage.getItem('savedPackages')) || [];
  savedPackages.push(packageData);
  localStorage.setItem('savedPackages', JSON.stringify(savedPackages));
  
  showNotification(`Package "${eventName}" saved successfully!`, 'success');
}

function exportCustomQuote() {
  const eventName = document.getElementById('custom-event-name').value || 'Custom Event';
  const guestCount = document.getElementById('custom-guest-count').value;
  const finalTotal = document.getElementById('custom-final-total').textContent;
  const perGuest = document.getElementById('custom-per-guest').textContent;
  
  let itemsList = '';
  window.customMenuItems.forEach((item, index) => {
    const qtyElement = document.getElementById(`custom-item-qty-${index}`);
    if (qtyElement && parseFloat(qtyElement.value) > 0) {
      itemsList += `- ${item.name}: ${qtyElement.value} ${item.unit} @ $${item.price}/${item.unit}\n`;
    }
  });
  
  const quote = `
=== OL' BART'S SOUTHERN EATS CUSTOM CATERING QUOTE ===

Event: ${eventName}
Guests: ${guestCount}
Date: ${new Date().toLocaleDateString()}

CUSTOM MENU ITEMS:
${itemsList}

PRICING BREAKDOWN:
Food Cost: $${document.getElementById('custom-food-total').textContent}
Labor Cost: $${document.getElementById('custom-labor-total').textContent}
Overhead: $${document.getElementById('custom-overhead-total').textContent}
Profit: $${document.getElementById('custom-profit-total').textContent}

TOTAL: $${finalTotal}
Price per Guest: $${perGuest}

"A True Post-Oak Texas BBQ with a Memphis Twist"

Contact: Ol' Bart Southern Eats
Website: www.olbartsoutherneats.com

Thank you for choosing Ol' Bart's!
  `;
  
  const blob = new Blob([quote], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${eventName.replace(/\s+/g, '-')}-Quote-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  
  showNotification('Custom quote exported!', 'success');
}

function clearCustomBuilder() {
  if (confirm('Are you sure you want to clear all custom items and calculations?')) {
    window.customMenuItems = [];
    localStorage.removeItem('customMenuItems');
    updateCustomItemsList();
    updateCustomCalculator();
    
    // Reset all inputs
    document.getElementById('custom-event-name').value = '';
    document.getElementById('custom-guest-count').value = '25';
    document.getElementById('custom-food-cost-percent').value = '35';
    document.getElementById('custom-labor-percent').value = '25';
    document.getElementById('custom-overhead-percent').value = '15';
    document.getElementById('custom-profit-percent').value = '25';
    
    showNotification('Custom builder cleared', 'info');
  }
}

// 🚀 REVOLUTIONARY INTERACTIVE FUNCTIONS

// AI Assistant Functions
let isVoiceListening = false;

function toggleVoiceCommand() {
  const btn = document.querySelector('.voice-command-btn');
  
  if (!isVoiceListening) {
    isVoiceListening = true;
    btn.classList.add('listening');
    btn.innerHTML = '🔴';
    showNotification('🎤 Listening... Say "Smokey" followed by your question', 'info');
    
    // Simulate voice recognition (in real app, would use Web Speech API)
    setTimeout(() => {
      isVoiceListening = false;
      btn.classList.remove('listening');
      btn.innerHTML = '🎤';
      showNotification('Voice command: "Smokey, when will the brisket be ready?" - Processing...', 'success');
      
      setTimeout(() => {
        const aiResponse = document.getElementById('ai-current-advice');
        if (aiResponse) {
          aiResponse.innerHTML = '🎤 <strong>Voice Response:</strong> Based on current temperature (162°F) and cooking curve, your brisket will be ready at approximately 3:45 PM. I recommend wrapping it in butcher paper at 175°F to maintain the bark.';
        }
      }, 2000);
    }, 3000);
  }
}

function askAI(topic) {
  const responses = {
    'weather-impact': 'Current high humidity (78%) is slowing your cook. Increase smoker temp by 15°F and add extra airflow. Your brisket will take an extra 30 minutes.',
    'time-estimate': 'Based on temperature curve analysis, brisket will reach 203°F at 3:45 PM. Pork shoulder ready at 2:30 PM. Wings start at 1:30 PM for perfect timing.',
    'troubleshoot': 'Detected temperature drop in Smoker #2. Check firebox door seal and damper position. Wind is affecting west side - add windscreen.',
    'optimize': 'Optimal workflow: Start chicken 45 min later, wrap ribs at 2:15 PM instead of 2:00 PM, prep sides during brisket stall for maximum efficiency.'
  };
  
  const aiResponse = document.getElementById('ai-current-advice');
  if (aiResponse) {
    aiResponse.innerHTML = `🤖 <strong>Smokey says:</strong> ${responses[topic]}`;
  }
  
  showNotification('AI analysis complete!', 'success');
}

function sendAIMessage() {
  const input = document.getElementById('ai-chat-input');
  const message = input.value.trim();
  
  if (!message) return;
  
  // Simulate AI processing
  showNotification('Processing your question...', 'info');
  input.value = '';
  
  setTimeout(() => {
    const aiResponse = document.getElementById('ai-current-advice');
    if (aiResponse) {
      aiResponse.innerHTML = `💬 <strong>You asked:</strong> "${message}"<br>🤖 <strong>Smokey responds:</strong> Based on your question, I recommend monitoring temperature closely and adjusting as needed. Let me analyze your specific situation and get back to you with detailed guidance.`;
    }
    showNotification('AI response generated!', 'success');
  }, 2000);
}

// Weather Functions
function updateWeatherData() {
  // Simulate real-time weather updates
  const conditions = [
    { temp: 73, humidity: 76, wind: '10 mph SW', alert: 'Optimal BBQ conditions!' },
    { temp: 75, humidity: 82, wind: '15 mph W', alert: 'High humidity - adjust cook time +20%' },
    { temp: 71, humidity: 70, wind: '8 mph S', alert: 'Perfect weather for smoking!' }
  ];
  
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
  showNotification(`Weather Update: ${randomCondition.temp}°F, ${randomCondition.alert}`, 'info');
}

// Market Intelligence Functions
function generateMarketReport() {
  const report = `
=== OL' BART'S MARKET INTELLIGENCE REPORT ===
Generated: ${new Date().toLocaleDateString()}

MARKET POSITION:
- Rank: #2 in local BBQ catering
- Market Share: 23%
- Growth Rate: +18% YoY

PRICING RECOMMENDATIONS:
- Corporate Events: $19.50/guest (+$2.75)
- Weddings: $22.00/guest (+$3.25)
- Private Parties: $17.25/guest (+$1.50)

GROWTH OPPORTUNITIES:
1. Vegan BBQ Options (34% market gap)
2. Breakfast Catering (67% untapped)
3. Corporate Partnerships ($45K potential)

COMPETITIVE ADVANTAGES:
- Superior quality rating (4.8/5)
- Best temperature control in market
- Unique Post-Oak Texas/Memphis fusion

RECOMMENDATIONS:
- Increase premium pricing by 15%
- Target corporate client acquisition
- Implement loyalty program for 82% repeat rate

This AI-powered analysis gives you the edge!
  `;
  
  const blob = new Blob([report], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Market-Intelligence-Report-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  
  showNotification('📊 Market Intelligence Report downloaded!', 'success');
}

// Customer Analytics Functions
function generateCustomerInsights() {
  showNotification('Analyzing customer behavior patterns...', 'info');
  
  setTimeout(() => {
    const insights = [
      'Johnson Corp books every quarter - send reminder email 2 weeks before expected booking date',
      'Smith Family prefers brisket+wings combo - offer them premium brisket upgrade',
      'Wedding clients book 6 months ahead - start marketing spring 2026 packages now',
      'Corporate clients tip 40% more - prioritize these bookings during busy periods'
    ];
    
    const randomInsight = insights[Math.floor(Math.random() * insights.length)];
    showNotification(`💡 Customer Insight: ${randomInsight}`, 'success');
  }, 2000);
}

// Revolutionary Dashboard Enhancements
function initializeRevolutionaryFeatures() {
  // Add dynamic background effects
  const dashboard = document.querySelector('.dashboard');
  if (dashboard) {
    // Create floating particles effect
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: rgba(168, 124, 79, 0.3);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        animation: float ${5 + Math.random() * 10}s infinite linear;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
      `;
      document.body.appendChild(particle);
    }
  }
  
  // Add CSS for floating animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
  // Initialize real-time updates
  setInterval(() => {
    updatePredictionAccuracy();
    updateMarketTrends();
    updateCustomerMetrics();
  }, 30000); // Update every 30 seconds
}

function updatePredictionAccuracy() {
  const accuracyElements = document.querySelectorAll('.accuracy-fill');
  accuracyElements.forEach(element => {
    const currentWidth = parseFloat(element.style.width);
    const variation = (Math.random() - 0.5) * 4; // ±2% variation
    const newWidth = Math.max(85, Math.min(99, currentWidth + variation));
    element.style.width = `${newWidth}%`;
  });
}

function updateMarketTrends() {
  const trendElements = document.querySelectorAll('.trend-indicator');
  trendElements.forEach(element => {
    if (Math.random() < 0.3) { // 30% chance to update
      const isUp = Math.random() > 0.5;
      const percentage = Math.floor(Math.random() * 30) + 5;
      const symbol = isUp ? '↗️' : '↘️';
      const oldText = element.textContent;
      const newText = oldText.replace(/[+-]\d+%.*/, `${isUp ? '+' : '-'}${percentage}% ${symbol}`);
      element.textContent = newText;
      element.className = `trend-indicator ${isUp ? 'trend-up' : 'trend-down'}`;
    }
  });
}

function updateCustomerMetrics() {
  const loyaltyFills = document.querySelectorAll('.loyalty-fill');
  loyaltyFills.forEach(fill => {
    const currentWidth = parseFloat(fill.style.width);
    const variation = (Math.random() - 0.5) * 6; // ±3% variation
    const newWidth = Math.max(50, Math.min(100, currentWidth + variation));
    fill.style.width = `${newWidth}%`;
    
    // Update the text next to it
    const meter = fill.closest('.loyalty-meter');
    if (meter) {
      const span = meter.querySelector('span:last-child');
      if (span) span.textContent = `${Math.round(newWidth)}%`;
    }
  });
}

// Initialize revolutionary features when page loads
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(initializeRevolutionaryFeatures, 1000);
});

// 🚀 REVOLUTIONARY AI WORKING AGENT FUNCTIONS

let aiSuggestionCounter = 0;
let smsMessageCounter = 0;
let aiAutonomyEnabled = true;

// AI Suggestion Engine - Real-time suggestions
function startAISuggestionEngine() {
  setInterval(() => {
    if (aiAutonomyEnabled) {
      generateAISuggestion();
    }
  }, 15000); // New suggestion every 15 seconds
}

function generateAISuggestion() {
  const suggestions = [
    {
      type: 'optimization',
      title: '⚡ Workflow Optimization Detected',
      message: 'Start chicken wings 20 minutes later to prevent overcooking during service. This will improve quality and reduce waste by 15%.',
      actions: ['Accept', 'Modify', 'Dismiss'],
      priority: 'normal'
    },
    {
      type: 'alert',
      title: '🌡️ Temperature Alert',
      message: 'Smoker #2 temperature has dropped 15°F. AI recommends adding 2 oak logs and adjusting dampers to maintain optimal cooking temperature.',
      actions: ['Apply Fix', 'Send SMS Alert', 'Monitor'],
      priority: 'urgent'
    },
    {
      type: 'efficiency',
      title: '🎯 Staff Optimization',
      message: 'Lilly is 23% more efficient at prep work than service. Recommend reassigning her to prep for Johnson Wedding to improve overall timeline.',
      actions: ['Reassign', 'Notify Staff', 'Ignore'],
      priority: 'normal'
    },
    {
      type: 'customer',
      title: '👥 Customer Opportunity',
      message: 'Johnson Corp has booked 12 events with 95% satisfaction. AI suggests offering them a 10% loyalty discount for annual contract worth $47,000.',
      actions: ['Create Proposal', 'Schedule Call', 'Save for Later'],
      priority: 'high'
    },
    {
      type: 'weather',
      title: '🌤️ Weather Impact',
      message: 'Incoming rain in 2 hours will affect outdoor setup. Recommend moving buffet setup indoors and notifying customer of layout change.',
      actions: ['Auto-Notify', 'Call Customer', 'Monitor Weather'],
      priority: 'urgent'
    }
  ];

  const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
  displayAISuggestion(randomSuggestion);
}

function displayAISuggestion(suggestion) {
  const container = document.getElementById('ai-suggestions-container');
  if (!container) return;

  aiSuggestionCounter++;
  
  const suggestionEl = document.createElement('div');
  suggestionEl.className = `suggestion-card ${suggestion.priority === 'urgent' ? 'suggestion-urgent' : ''}`;
  suggestionEl.id = `suggestion-${aiSuggestionCounter}`;
  
  suggestionEl.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--spacing-md);">
      <div>
        <h4 style="margin: 0; color: #ffffff;">${suggestion.title}</h4>
        <p style="margin: var(--spacing-sm) 0 0 0; color: #cbd5e1;">${suggestion.message}</p>
      </div>
      <div style="background: rgba(245, 158, 11, 0.3); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; color: #fbbf24; font-weight: bold;">
        ${suggestion.priority.toUpperCase()}
      </div>
    </div>
    
    <div class="suggestion-actions">
      ${suggestion.actions.map((action, index) => 
        `<button class="suggestion-btn ${index === 0 ? 'accept' : index === suggestion.actions.length - 1 ? 'dismiss' : ''}" 
         onclick="handleSuggestionAction('${aiSuggestionCounter}', '${action}', '${suggestion.type}')">${action}</button>`
      ).join('')}
    </div>
    
    <div style="margin-top: var(--spacing-sm); font-size: 0.8rem; color: #6b7280;">
      Generated by AI at ${new Date().toLocaleTimeString()} • Confidence: ${85 + Math.floor(Math.random() * 15)}%
    </div>
  `;

  container.appendChild(suggestionEl);
  
  // Auto-remove old suggestions (keep max 3)
  const suggestions = container.children;
  if (suggestions.length > 3) {
    container.removeChild(suggestions[0]);
  }
  
  // Play notification sound (visual notification instead)
  suggestionEl.style.animation = 'suggestionSlide 0.5s ease-out';
  showNotification(`🤖 AI Suggestion: ${suggestion.title}`, suggestion.priority === 'urgent' ? 'warning' : 'info');
}

function handleSuggestionAction(suggestionId, action, type) {
  const suggestionEl = document.getElementById(`suggestion-${suggestionId}`);
  
  // Simulate AI taking action
  showNotification(`🤖 AI executing: ${action}`, 'success');
  
  // Different actions based on type
  switch (action) {
    case 'Accept':
    case 'Apply Fix':
      suggestionEl.style.borderColor = '#10b981';
      suggestionEl.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(52, 211, 153, 0.2) 100%)';
      
      // Auto-generate SMS alert for urgent items
      if (type === 'alert' || type === 'weather') {
        setTimeout(() => {
          addSMSMessage(`🤖 AUTO-ALERT: ${action} completed. Staff notified automatically.`, 'system', 'sent');
        }, 1000);
      }
      break;
      
    case 'Send SMS Alert':
      addSMSMessage('🌡️ TEMP ALERT: Smoker #2 needs attention. Add 2 oak logs and adjust dampers. - Chef Bot', 'staff', 'sending');
      break;
      
    case 'Auto-Notify':
      addSMSMessage('🌧️ WEATHER UPDATE: Moving buffet indoors due to incoming rain. New layout attached. - Ol\' Bart Catering', 'customer', 'sending');
      break;
      
    case 'Dismiss':
    case 'Ignore':
      suggestionEl.style.opacity = '0.5';
      suggestionEl.style.transform = 'scale(0.95)';
      break;
  }
  
  // Remove suggestion after action
  setTimeout(() => {
    if (suggestionEl && suggestionEl.parentNode) {
      suggestionEl.style.animation = 'fadeOut 0.5s ease-out';
      setTimeout(() => suggestionEl.remove(), 500);
    }
  }, 3000);
}

// AI Agent Control Functions
function requestAIAnalysis() {
  showNotification('🧠 AI analyzing current operations...', 'info');
  
  setTimeout(() => {
    const analyses = [
      'Current efficiency: 87%. Recommend starting prep 15 min earlier for 95% efficiency.',
      'Weather impact detected: 23% cook time increase expected. Adjust schedule accordingly.',
      'Staff optimization available: Reassign Chene from setup to prep for 18% time savings.',
      'Customer satisfaction prediction: 96% based on current quality metrics and timing.'
    ];
    
    const randomAnalysis = analyses[Math.floor(Math.random() * analyses.length)];
    showNotification(`🤖 AI Analysis: ${randomAnalysis}`, 'success');
  }, 3000);
}

function toggleAIAutonomy() {
  aiAutonomyEnabled = !aiAutonomyEnabled;
  const status = aiAutonomyEnabled ? 'ENABLED' : 'DISABLED';
  const color = aiAutonomyEnabled ? '#10b981' : '#ef4444';
  
  showNotification(`🤖 AI Autonomy ${status}`, aiAutonomyEnabled ? 'success' : 'warning');
  
  // Update status indicator
  const statusEl = document.querySelector('.agent-status-indicator');
  if (statusEl) {
    statusEl.textContent = aiAutonomyEnabled ? '🟢 ACTIVE & LEARNING' : '🔴 MANUAL MODE';
    statusEl.className = `agent-status-indicator ${aiAutonomyEnabled ? 'agent-active' : 'agent-alert'}`;
  }
}

function viewAIDecisionLog() {
  const decisions = [
    '14:23 - Recommended temperature adjustment for Smoker #2',
    '14:15 - Optimized staff assignments for Johnson Wedding',
    '14:08 - Sent proactive customer update for weather changes',
    '13:45 - Adjusted cook timeline based on humidity levels',
    '13:30 - Identified efficiency improvement in prep workflow'
  ];
  
  const logText = `AI DECISION LOG - ${new Date().toLocaleDateString()}\n\n${decisions.join('\n')}`;
  
  const blob = new Blob([logText], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AI-Decision-Log-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  
  showNotification('📋 AI Decision Log downloaded', 'success');
}

function trainAIModel() {
  showNotification('🎓 Training AI model with recent data...', 'info');
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 20;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      showNotification('🎓 AI model training complete! Accuracy improved by 2.3%', 'success');
    } else {
      showNotification(`🎓 Training progress: ${Math.round(progress)}%`, 'info');
    }
  }, 800);
}

// 📱 SMS ALERT SYSTEM FUNCTIONS

function initializeSMSFeed() {
  // Add some initial messages
  addSMSMessage('🔥 Brisket #1 ready for wrapping. Internal temp: 175°F - Chef Bot', 'staff', 'sent');
  addSMSMessage('👥 Johnson Wedding party ETA 15 minutes early. Adjust service timeline. - Event Manager', 'staff', 'sent');
  addSMSMessage('🌤️ Weather update: Clear skies confirmed for outdoor service - Ol\' Bart Catering', 'customer', 'sent');
  
  // Start automated SMS generation
  setInterval(generateAutomatedSMS, 25000); // Every 25 seconds
}

function addSMSMessage(message, type, status) {
  const feed = document.getElementById('sms-feed');
  if (!feed) return;

  smsMessageCounter++;
  
  const messageEl = document.createElement('div');
  messageEl.className = `sms-message sms-${status}`;
  messageEl.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
      <div style="flex: 1;">
        <div style="font-weight: 600; margin-bottom: 4px;">
          ${type === 'staff' ? '👨‍🍳 Staff Alert' : type === 'customer' ? '👥 Customer Update' : '🤖 System Alert'}
        </div>
        <div>${message}</div>
      </div>
      <div style="text-align: right; font-size: 0.8rem; color: #cbd5e1; margin-left: var(--spacing-md);">
        <div>${new Date().toLocaleTimeString()}</div>
        <div style="color: ${status === 'sent' ? '#10b981' : status === 'sending' ? '#f59e0b' : '#ef4444'};">
          ${status === 'sent' ? '✅ Delivered' : status === 'sending' ? '⏳ Sending' : '❌ Failed'}
        </div>
      </div>
    </div>
  `;

  feed.insertBefore(messageEl, feed.firstChild);
  
  // Simulate sending process
  if (status === 'sending') {
    setTimeout(() => {
      messageEl.className = 'sms-message sms-sent';
      const statusEl = messageEl.querySelector('[style*="color:"]');
      if (statusEl) {
        statusEl.style.color = '#10b981';
        statusEl.textContent = '✅ Delivered';
      }
    }, 2000 + Math.random() * 3000);
  }
  
  // Keep only last 15 messages
  while (feed.children.length > 15) {
    feed.removeChild(feed.lastChild);
  }
}

function generateAutomatedSMS() {
  const automatedMessages = [
    { msg: '🌡️ Temperature check reminder: Smoker #1 due for reading', type: 'staff', status: 'sending' },
    { msg: '⏰ Prep milestone: All vegetables chopped and ready', type: 'staff', status: 'sent' },
    { msg: '📱 Your BBQ order is progressing perfectly! ETA unchanged.', type: 'customer', status: 'sent' },
    { msg: '🔥 Fuel level low on Smoker #3. Refill recommended.', type: 'staff', status: 'sending' },
    { msg: '👥 VIP customer arriving in 30 minutes. Special setup ready.', type: 'staff', status: 'sent' }
  ];
  
  const randomMsg = automatedMessages[Math.floor(Math.random() * automatedMessages.length)];
  addSMSMessage(randomMsg.msg, randomMsg.type, randomMsg.status);
}

function sendManualSMS() {
  const input = document.getElementById('manual-sms-message');
  const message = input.value.trim();
  
  if (!message) {
    showNotification('Please enter a message', 'warning');
    return;
  }
  
  addSMSMessage(`📢 MANUAL ALERT: ${message}`, 'staff', 'sending');
  input.value = '';
  showNotification('Manual SMS alert sent to all staff', 'success');
}

function sendCustomerUpdate() {
  const updates = [
    'Your BBQ order is cooking perfectly! We\'ll send another update when ready for pickup.',
    'Great news! Your event is running ahead of schedule. Food will be ready 15 minutes early.',
    'Quality check complete - everything looks amazing! Service starts on time.',
    'Weather update: Perfect conditions for your outdoor event. All systems go!'
  ];
  
  const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
  addSMSMessage(randomUpdate, 'customer', 'sending');
  showNotification('Customer update sent', 'success');
}

// ⚡ SMART WORKFLOW MANAGEMENT FUNCTIONS

function startWorkflowMonitoring() {
  setInterval(() => {
    updateWorkflowProgress();
    checkForBottlenecks();
  }, 10000); // Update every 10 seconds
}

function updateWorkflowProgress() {
  // Simulate real-time workflow updates
  const progressBars = document.querySelectorAll('.workflow-stage .progress-bar div');
  progressBars.forEach(bar => {
    const currentWidth = parseFloat(bar.style.width) || 0;
    const increment = Math.random() * 5; // Random progress
    const newWidth = Math.min(100, currentWidth + increment);
    bar.style.width = `${newWidth}%`;
  });
}

function checkForBottlenecks() {
  // Simulate bottleneck detection
  if (Math.random() < 0.1) { // 10% chance
    const bottlenecks = [
      'Prep station backup detected - reassign staff to maintain timeline',
      'Cooking stage running 15 minutes behind - recommend temperature increase',
      'Service setup can start early - staff available for optimization'
    ];
    
    const randomBottleneck = bottlenecks[Math.floor(Math.random() * bottlenecks.length)];
    displayWorkflowSuggestion(randomBottleneck);
  }
}

function displayWorkflowSuggestion(suggestion) {
  const container = document.getElementById('workflow-suggestions-container');
  if (!container) return;
  
  const suggestionEl = document.createElement('div');
  suggestionEl.className = 'suggestion-card';
  suggestionEl.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h4 style="margin: 0; color: #ffffff;">⚡ Workflow Optimization</h4>
        <p style="margin: var(--spacing-sm) 0 0 0; color: #cbd5e1;">${suggestion}</p>
      </div>
      <div class="suggestion-actions">
        <button class="suggestion-btn accept" onclick="this.parentElement.parentElement.parentElement.remove(); showNotification('Workflow optimized!', 'success')">Apply</button>
        <button class="suggestion-btn dismiss" onclick="this.parentElement.parentElement.parentElement.remove()">Later</button>
      </div>
    </div>
  `;
  
  container.appendChild(suggestionEl);
  
  // Auto-remove after 30 seconds
  setTimeout(() => {
    if (suggestionEl.parentNode) suggestionEl.remove();
  }, 30000);
}

function optimizeWorkflow() {
  showNotification('⚡ AI optimizing workflow...', 'info');
  
  setTimeout(() => {
    const optimizations = [
      'Workflow optimized! Efficiency increased by 12%. New timeline generated.',
      'Staff reassignments completed. Projected time savings: 23 minutes.',
      'Task priorities reordered. Critical path optimized for on-time delivery.',
      'Resource allocation improved. Cost reduction: $47 per event.'
    ];
    
    const randomOptimization = optimizations[Math.floor(Math.random() * optimizations.length)];
    showNotification(`⚡ ${randomOptimization}`, 'success');
    
    // Visual feedback
    document.querySelectorAll('.workflow-stage').forEach(stage => {
      stage.style.animation = 'workflowOptimized 1s ease-out';
    });
  }, 2000);
}

function addWorkflowStage() {
  showNotification('➕ Adding new workflow stage...', 'info');
  // Implementation would add a new stage to the workflow
}

function viewWorkflowAnalytics() {
  const analytics = `
WORKFLOW ANALYTICS REPORT
Generated: ${new Date().toLocaleString()}

EFFICIENCY METRICS:
- Average completion time: 4.2 hours
- On-time delivery rate: 94%
- Resource utilization: 87%
- Cost efficiency: 23% above industry standard

BOTTLENECK ANALYSIS:
- Most common delay: Prep work (34% of delays)
- Peak efficiency time: 10 AM - 2 PM
- Recommended staffing adjustments: +1 prep cook during rush

OPTIMIZATION OPPORTUNITIES:
- Parallel task execution could save 18 minutes
- Equipment upgrades could improve efficiency by 15%
- Staff cross-training could reduce bottlenecks by 28%

AI RECOMMENDATIONS:
- Implement predictive scheduling for 12% efficiency gain
- Optimize ingredient prep timing for reduced waste
- Consider equipment automation for consistency
  `;
  
  const blob = new Blob([analytics], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Workflow-Analytics-${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  
  showNotification('📊 Workflow analytics downloaded', 'success');
}

function exportWorkflowReport() {
  showNotification('📋 Generating comprehensive workflow report...', 'info');
  
  setTimeout(() => {
    viewWorkflowAnalytics(); // Reuse the analytics function
    showNotification('📋 Workflow report exported successfully!', 'success');
  }, 1500);
}

// Add CSS for new animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
  @keyframes suggestionSlide {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes workflowOptimized {
    0% { transform: scale(1); }
    50% { transform: scale(1.02); box-shadow: 0 0 30px rgba(16, 185, 129, 0.5); }
    100% { transform: scale(1); }
  }
  
  @keyframes agentPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
`;
document.head.appendChild(additionalStyles);

// =====================================================
// 🚁 DRONE INTEGRATION & SMART KITCHEN SYSTEM
// =====================================================

let droneFleet = [
  { id: 'DRONE-001', status: 'READY', battery: 89, location: 'Base Station', delivery: null },
  { id: 'DRONE-002', status: 'IN_TRANSIT', battery: 67, location: 'Downtown', delivery: 'Order #1247' },
  { id: 'DRONE-003', status: 'CHARGING', battery: 23, location: 'Base Station', delivery: null }
];

let kitchenSensors = {
  temperature: { grill: 425, smoker: 225, prep: 72, storage: 38 },
  humidity: { kitchen: 45, storage: 60 },
  airQuality: { co2: 420, voc: 'Good' },
  equipment: { 
    grill: 'ACTIVE', 
    smoker: 'ACTIVE', 
    fryer: 'STANDBY', 
    dishwasher: 'RUNNING',
    ventilation: 'AUTO'
  }
};

function renderDroneIntegration() {
  const container = document.getElementById('drone-dashboard');
  
  container.innerHTML = `
    <div class="drone-control-grid">
      <div class="drone-status-card">
        <h4>🚁 Drone Fleet Status</h4>
        <div id="drone-fleet-status"></div>
        <button class="button" onclick="dispatchDrone()">Dispatch Drone</button>
      </div>
      
      <div class="drone-status-card">
        <h4>🏠 Smart Kitchen IoT</h4>
        <div id="kitchen-sensors-display"></div>
        <button class="button" onclick="optimizeKitchen()">Auto-Optimize</button>
      </div>
      
      <div class="drone-status-card">
        <h4>📡 Delivery Tracking</h4>
        <div id="delivery-map"></div>
        <button class="button" onclick="viewLiveTracking()">Live Map</button>
      </div>
      
      <div class="drone-status-card">
        <h4>⚡ Predictive Maintenance</h4>
        <div id="maintenance-alerts"></div>
        <button class="button" onclick="scheduleMaintenance()">Schedule Service</button>
      </div>
    </div>
    
    <div class="ai-insights" style="margin-top: 20px; background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px;">
      <h4>🧠 AI Drone Insights</h4>
      <div id="drone-ai-recommendations"></div>
    </div>
  `;
  
  updateDroneFleetDisplay();
  updateKitchenSensors();
  updateDeliveryTracking();
  updateMaintenanceAlerts();
  updateDroneAIRecommendations();
}

function updateDroneFleetDisplay() {
  const container = document.getElementById('drone-fleet-status');
  
  const fleetHTML = droneFleet.map(drone => `
    <div class="drone-unit" style="background: rgba(255,255,255,0.1); padding: 10px; margin: 5px 0; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <strong>${drone.id}</strong><br>
        <span style="color: ${drone.status === 'READY' ? '#10b981' : drone.status === 'IN_TRANSIT' ? '#f59e0b' : '#6b7280'}">${drone.status}</span>
      </div>
      <div style="text-align: right;">
        🔋 ${drone.battery}%<br>
        📍 ${drone.location}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = fleetHTML;
}

function updateKitchenSensors() {
  const container = document.getElementById('kitchen-sensors-display');
  
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.9em;">
      <div><strong>🔥 Grill:</strong> ${kitchenSensors.temperature.grill}°F</div>
      <div><strong>🥘 Smoker:</strong> ${kitchenSensors.temperature.smoker}°F</div>
      <div><strong>💨 Air Quality:</strong> ${kitchenSensors.airQuality.voc}</div>
      <div><strong>💧 Humidity:</strong> ${kitchenSensors.humidity.kitchen}%</div>
      <div><strong>🌬️ Ventilation:</strong> ${kitchenSensors.equipment.ventilation}</div>
      <div><strong>🍽️ Dishwasher:</strong> ${kitchenSensors.equipment.dishwasher}</div>
    </div>
  `;
}

function updateDeliveryTracking() {
  const container = document.getElementById('delivery-map');
  
  const activeDeliveries = droneFleet.filter(drone => drone.delivery);
  
  container.innerHTML = `
    <div style="font-size: 0.9em;">
      ${activeDeliveries.length > 0 ? 
        activeDeliveries.map(drone => `
          <div style="background: rgba(245, 158, 11, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
            <strong>${drone.delivery}</strong><br>
            📍 ${drone.location} - ETA: 12 min
          </div>
        `).join('') : 
        '<div style="color: #6b7280;">No active deliveries</div>'
      }
    </div>
  `;
}

function updateMaintenanceAlerts() {
  const container = document.getElementById('maintenance-alerts');
  
  container.innerHTML = `
    <div style="font-size: 0.9em;">
      <div style="background: rgba(34, 197, 94, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        ✅ DRONE-001: Service due in 25 hours
      </div>
      <div style="background: rgba(245, 158, 11, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        ⚠️ Kitchen Fan: Filter replacement needed
      </div>
      <div style="background: rgba(34, 197, 94, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        ✅ All systems operational
      </div>
    </div>
  `;
}

function updateDroneAIRecommendations() {
  const container = document.getElementById('drone-ai-recommendations');
  
  const recommendations = [
    "🎯 Optimal delivery window: 11:30 AM - 1:00 PM (87% faster routes)",
    "⚡ DRONE-002 should return for charging after current delivery",
    "📈 Weekend demand spike predicted - prep additional drone capacity",
    "🌦️ Weather alert: High winds expected 3-5 PM, ground deliveries recommended"
  ];
  
  container.innerHTML = recommendations.map(rec => 
    `<div style="margin: 5px 0; padding: 8px; background: rgba(102, 126, 234, 0.1); border-radius: 6px;">
      ${rec}
    </div>`
  ).join('');
}

function dispatchDrone() {
  const availableDrone = droneFleet.find(drone => drone.status === 'READY');
  if (availableDrone) {
    availableDrone.status = 'IN_TRANSIT';
    availableDrone.location = 'En Route';
    availableDrone.delivery = `Order #${Math.floor(Math.random() * 9000) + 1000}`;
    
    showNotification(`🚁 ${availableDrone.id} dispatched for delivery!`, 'success');
    updateDroneFleetDisplay();
    updateDeliveryTracking();
  } else {
    showNotification('⚠️ No drones available for dispatch', 'warning');
  }
}

function optimizeKitchen() {
  showNotification('🤖 AI optimizing kitchen systems...', 'info');
  
  setTimeout(() => {
    kitchenSensors.equipment.ventilation = 'OPTIMIZED';
    kitchenSensors.airQuality.voc = 'Excellent';
    kitchenSensors.humidity.kitchen = 42;
    
    updateKitchenSensors();
    showNotification('✅ Kitchen optimization complete! 15% efficiency increase detected.', 'success');
  }, 2000);
}

// =====================================================
// 🥽 AUGMENTED REALITY KITCHEN ASSISTANT
// =====================================================

let arTrainingModules = [
  { id: 'bbq-basics', name: 'BBQ Fundamentals', completion: 100, active: false },
  { id: 'smoke-master', name: 'Smoke Management', completion: 78, active: true },
  { id: 'food-safety', name: 'Food Safety Protocol', completion: 95, active: false },
  { id: 'plating-tech', name: 'Advanced Plating', completion: 45, active: false }
];

let arQualityChecks = [
  { item: 'Brisket Batch #3', score: 94, status: 'EXCELLENT', timestamp: '2:45 PM' },
  { item: 'Ribs Batch #7', score: 89, status: 'GOOD', timestamp: '2:30 PM' },
  { item: 'Pulled Pork #2', score: 97, status: 'PERFECT', timestamp: '2:15 PM' }
];

function renderARAssistant() {
  const container = document.getElementById('ar-dashboard');
  
  container.innerHTML = `
    <div class="ar-training-modules">
      <div class="ar-module-card">
        <h4>👨‍🎓 AR Training Center</h4>
        <div id="ar-training-list"></div>
        <button class="button" onclick="startARTraining()">Start Session</button>
      </div>
      
      <div class="ar-module-card">
        <h4>🔍 Visual Quality Control</h4>
        <div id="ar-quality-checks"></div>
        <button class="button" onclick="performQualityCheck()">Scan Item</button>
      </div>
      
      <div class="ar-module-card">
        <h4>📱 AR Recipe Overlay</h4>
        <div id="ar-recipe-display"></div>
        <button class="button" onclick="loadARRecipe()">Load Recipe</button>
      </div>
      
      <div class="ar-module-card">
        <h4>🎯 Performance Analytics</h4>
        <div id="ar-performance"></div>
        <button class="button" onclick="viewARAnalytics()">View Details</button>
      </div>
    </div>
    
    <div class="ar-active-session" id="ar-active-session" style="display: none; margin-top: 20px; background: rgba(118, 75, 162, 0.2); padding: 20px; border-radius: 10px; border: 2px solid rgba(255,255,255,0.3);">
      <h4>🥽 Active AR Session</h4>
      <div id="ar-session-content"></div>
    </div>
  `;
  
  updateARTrainingList();
  updateARQualityChecks();
  updateARRecipeDisplay();
  updateARPerformance();
}

function updateARTrainingList() {
  const container = document.getElementById('ar-training-list');
  
  const trainingHTML = arTrainingModules.map(module => `
    <div class="ar-training-item" style="background: rgba(255,255,255,0.1); padding: 10px; margin: 5px 0; border-radius: 8px; ${module.active ? 'border: 2px solid #10b981;' : ''}">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <strong>${module.name}</strong><br>
          <div style="background: rgba(255,255,255,0.2); border-radius: 10px; height: 6px; width: 100px; margin-top: 5px;">
            <div style="background: #10b981; height: 100%; width: ${module.completion}%; border-radius: 10px;"></div>
          </div>
        </div>
        <div style="text-align: right;">
          ${module.completion}%<br>
          ${module.active ? '<span style="color: #10b981;">●</span> ACTIVE' : ''}
        </div>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = trainingHTML;
}

function updateARQualityChecks() {
  const container = document.getElementById('ar-quality-checks');
  
  const checksHTML = arQualityChecks.map(check => `
    <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px; display: flex; justify-content: space-between;">
      <div>
        <strong>${check.item}</strong><br>
        <span style="color: ${check.status === 'PERFECT' ? '#10b981' : check.status === 'EXCELLENT' ? '#10b981' : '#f59e0b'}">${check.status}</span>
      </div>
      <div style="text-align: right; font-size: 0.9em;">
        Score: ${check.score}/100<br>
        ${check.timestamp}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = checksHTML;
}

function updateARRecipeDisplay() {
  const container = document.getElementById('ar-recipe-display');
  
  container.innerHTML = `
    <div style="font-size: 0.9em;">
      <div style="background: rgba(16, 185, 129, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        <strong>🥩 Active Recipe:</strong> Championship Brisket<br>
        <span style="color: #10b981;">Step 4/12:</span> Apply second rub layer
      </div>
      <div style="background: rgba(245, 158, 11, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        <strong>⏱️ Timer:</strong> 2:34 remaining<br>
        <strong>🌡️ Target:</strong> Internal temp 203°F
      </div>
    </div>
  `;
}

function updateARPerformance() {
  const container = document.getElementById('ar-performance');
  
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.9em;">
      <div><strong>Today's Accuracy:</strong> 96.8%</div>
      <div><strong>Training Hours:</strong> 23.5h</div>
      <div><strong>Recipes Mastered:</strong> 12/15</div>
      <div><strong>Quality Score:</strong> 94.2/100</div>
    </div>
  `;
}

function startARTraining() {
  const sessionContainer = document.getElementById('ar-active-session');
  const contentContainer = document.getElementById('ar-session-content');
  
  sessionContainer.style.display = 'block';
  
  contentContainer.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 2em; margin: 10px 0;">🥽</div>
      <p><strong>AR Training Session: Smoke Management</strong></p>
      <p>Put on your AR headset to begin guided training...</p>
      <div style="margin: 15px 0;">
        <div style="background: rgba(255,255,255,0.2); border-radius: 10px; height: 8px; width: 100%; margin: 10px 0;">
          <div style="background: #10b981; height: 100%; width: 78%; border-radius: 10px; animation: pulse 2s infinite;"></div>
        </div>
        <p style="font-size: 0.9em;">Session Progress: 78% Complete</p>
      </div>
      <button class="button" onclick="endARSession()">End Session</button>
    </div>
  `;
  
  showNotification('🥽 AR Training session started! Follow the holographic guidance.', 'success');
}

function endARSession() {
  const sessionContainer = document.getElementById('ar-active-session');
  sessionContainer.style.display = 'none';
  
  // Update training progress
  const activeModule = arTrainingModules.find(m => m.active);
  if (activeModule && activeModule.completion < 100) {
    activeModule.completion = Math.min(100, activeModule.completion + 5);
    updateARTrainingList();
  }
  
  showNotification('✅ AR Training session completed! Progress saved.', 'success');
}

function performQualityCheck() {
  showNotification('🔍 AR Quality scan in progress...', 'info');
  
  setTimeout(() => {
    const newCheck = {
      item: `Brisket Batch #${Math.floor(Math.random() * 20) + 1}`,
      score: Math.floor(Math.random() * 20) + 80,
      status: Math.random() > 0.3 ? 'EXCELLENT' : 'PERFECT',
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    arQualityChecks.unshift(newCheck);
    if (arQualityChecks.length > 5) arQualityChecks.pop();
    
    updateARQualityChecks();
    showNotification(`✅ Quality check complete! Score: ${newCheck.score}/100`, 'success');
  }, 1500);
}

function loadARRecipe() {
  const recipes = ['Championship Brisket', 'Competition Ribs', 'Smoked Wings', 'Burnt Ends'];
  const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
  
  showNotification(`📱 AR Recipe loaded: ${randomRecipe}`, 'success');
  updateARRecipeDisplay();
}

// =====================================================
// 🎤 VOICE COMMAND & BLOCKCHAIN INTEGRATION
// =====================================================

let voiceRecognition = null;
let isListening = false;
let blockchainLedger = [];

function initializeVoiceCommands() {
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    voiceRecognition = new SpeechRecognition();
    
    voiceRecognition.continuous = true;
    voiceRecognition.interimResults = false;
    voiceRecognition.lang = 'en-US';
    
    voiceRecognition.onresult = function(event) {
      const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
      processVoiceCommand(command);
    };
    
    voiceRecognition.onerror = function(event) {
      console.error('Voice recognition error:', event.error);
      isListening = false;
      updateVoiceStatus();
    };
    
    voiceRecognition.onend = function() {
      if (isListening) {
        voiceRecognition.start(); // Restart if should be listening
      }
    };
  }
  
  // Add voice control UI
  addVoiceControlUI();
}

function addVoiceControlUI() {
  const voiceUI = document.createElement('div');
  voiceUI.id = 'voice-control-ui';
  voiceUI.innerHTML = `
    <div style="position: fixed; bottom: 20px; right: 20px; z-index: 1000; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px; border-radius: 50px; box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4); cursor: pointer; transition: all 0.3s ease;" onclick="toggleVoiceCommand()">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span id="voice-icon" style="font-size: 24px;">🎤</span>
        <span id="voice-status" style="font-size: 14px; font-weight: bold;">Click to Activate</span>
      </div>
    </div>
    
    <div id="blockchain-status" style="position: fixed; bottom: 20px; left: 20px; z-index: 1000; background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); color: white; padding: 10px 15px; border-radius: 25px; box-shadow: 0 8px 25px rgba(17, 153, 142, 0.4); font-size: 12px;">
      🔗 Blockchain: <span id="block-count">0</span> blocks | Last: <span id="last-transaction">None</span>
    </div>
  `;
  
  document.body.appendChild(voiceUI);
}

function toggleVoiceCommand() {
  if (!voiceRecognition) {
    showNotification('❌ Voice recognition not supported in this browser', 'error');
    return;
  }
  
  if (isListening) {
    stopVoiceCommand();
  } else {
    startVoiceCommand();
  }
}

function startVoiceCommand() {
  if (voiceRecognition) {
    isListening = true;
    voiceRecognition.start();
    updateVoiceStatus();
    showNotification('🎤 Voice commands activated! Try saying "show orders" or "check kitchen status"', 'success');
  }
}

function stopVoiceCommand() {
  if (voiceRecognition) {
    isListening = false;
    voiceRecognition.stop();
    updateVoiceStatus();
    showNotification('🔇 Voice commands deactivated', 'info');
  }
}

function updateVoiceStatus() {
  const icon = document.getElementById('voice-icon');
  const status = document.getElementById('voice-status');
  
  if (icon && status) {
    if (isListening) {
      icon.textContent = '🔴';
      status.textContent = 'Listening...';
      status.style.animation = 'pulse 1s infinite';
    } else {
      icon.textContent = '🎤';
      status.textContent = 'Click to Activate';
      status.style.animation = 'none';
    }
  }
}

function processVoiceCommand(command) {
  console.log('Voice command:', command);
  
  // Add to blockchain
  addToBlockchain('VOICE_COMMAND', { command, timestamp: new Date().toISOString() });
  
  if (command.includes('show orders') || command.includes('display orders')) {
    showPage('operations');
    showNotification('📋 Displaying orders page', 'success');
  } else if (command.includes('kitchen status') || command.includes('check kitchen')) {
    optimizeKitchen();
    showNotification('👨‍🍳 Checking kitchen status', 'success');
  } else if (command.includes('dispatch drone') || command.includes('send drone')) {
    dispatchDrone();
  } else if (command.includes('start training') || command.includes('ar training')) {
    startARTraining();
  } else if (command.includes('emergency mode') || command.includes('emergency')) {
    showPage('emergency');
    showNotification('🚨 Emergency mode activated!', 'error');
  } else if (command.includes('business analytics') || command.includes('show analytics')) {
    showPage('business');
    showNotification('📊 Loading business analytics', 'success');
  } else if (command.includes('weather') || command.includes('forecast')) {
    updateWeatherDisplay();
    showNotification('🌤️ Weather forecast updated', 'success');
  } else if (command.includes('cost optimization') || command.includes('optimize costs') || command.includes('save money')) {
    showPage('management');
    optimizeOrder();
    showNotification('💰 Running cost optimization analysis...', 'success');
  } else if (command.includes('add ingredient') || command.includes('add item')) {
    addIngredient();
  } else if (command.includes('refresh prices') || command.includes('update prices')) {
    refreshSupplierPrices();
  } else if (command.includes('bulk savings') || command.includes('calculate bulk')) {
    calculateBulkSavings();
  } else if (command.includes('profit calculator') || command.includes('calculate profit')) {
    showPage('management');
    calculateProfitMargins();
  } else {
    showNotification(`🤖 Command received: "${command}" - Processing with AI...`, 'info');
    // AI could process more complex commands here
  }
}

// Blockchain Integration for Audit Trail
function addToBlockchain(type, data) {
  const block = {
    id: blockchainLedger.length + 1,
    type: type,
    data: data,
    timestamp: new Date().toISOString(),
    hash: generateSimpleHash(JSON.stringify(data) + Date.now()),
    previousHash: blockchainLedger.length > 0 ? blockchainLedger[blockchainLedger.length - 1].hash : '0'
  };
  
  blockchainLedger.push(block);
  updateBlockchainDisplay();
  
  // Keep only last 100 blocks for performance
  if (blockchainLedger.length > 100) {
    blockchainLedger = blockchainLedger.slice(-100);
  }
}

function generateSimpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(16);
}

function updateBlockchainDisplay() {
  const blockCount = document.getElementById('block-count');
  const lastTransaction = document.getElementById('last-transaction');
  
  if (blockCount && lastTransaction) {
    blockCount.textContent = blockchainLedger.length;
    if (blockchainLedger.length > 0) {
      const latest = blockchainLedger[blockchainLedger.length - 1];
      lastTransaction.textContent = `${latest.type} (${new Date(latest.timestamp).toLocaleTimeString()})`;
    }
  }
}

// =====================================================
// 🌐 ADVANCED MARKET INTELLIGENCE & PREDICTIVE ANALYTICS
// =====================================================

let marketIntelligence = {
  competitors: [
    { name: "Joe's BBQ Joint", avgPrice: 14.50, rating: 4.2, bookings: 'High' },
    { name: "Smoky Mountain Catering", avgPrice: 18.75, rating: 4.6, bookings: 'Medium' },
    { name: "Big Al's BBQ", avgPrice: 12.25, rating: 3.8, bookings: 'Low' }
  ],
  trends: {
    demandForecast: '+23% next month',
    optimalPricing: '$16.75-$19.25',
    seasonalPeak: 'November-December',
    marketGap: 'Vegan BBQ options (87% opportunity)'
  },
  socialMedia: {
    mentions: 1247,
    sentiment: 'Positive (94%)',
    trending: '#OlBartsChampionBBQ',
    influencerScore: 8.7
  }
};

function generateMarketInsights() {
  return `
    <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin: 15px 0;">
      <h4>🎯 AI Market Intelligence</h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin-top: 15px;">
        
        <div style="background: rgba(16, 185, 129, 0.2); padding: 15px; border-radius: 8px;">
          <strong>📈 Demand Forecast</strong><br>
          ${marketIntelligence.trends.demandForecast}<br>
          <small>Based on 50K+ data points</small>
        </div>
        
        <div style="background: rgba(245, 158, 11, 0.2); padding: 15px; border-radius: 8px;">
          <strong>💰 Optimal Pricing</strong><br>
          ${marketIntelligence.trends.optimalPricing}<br>
          <small>vs competitors: +$2.25 headroom</small>
        </div>
        
        <div style="background: rgba(168, 85, 247, 0.2); padding: 15px; border-radius: 8px;">
          <strong>🌟 Social Sentiment</strong><br>
          ${marketIntelligence.socialMedia.sentiment}<br>
          <small>${marketIntelligence.socialMedia.mentions} mentions this week</small>
        </div>
        
        <div style="background: rgba(239, 68, 68, 0.2); padding: 15px; border-radius: 8px;">
          <strong>🚀 Market Opportunity</strong><br>
          ${marketIntelligence.trends.marketGap}<br>
          <small>Untapped revenue potential</small>
        </div>
        
      </div>
      
      <div style="background: rgba(102, 126, 234, 0.2); padding: 15px; border-radius: 8px; margin-top: 15px;">
        <strong>🧠 AI Recommendation:</strong> Launch "Plant-Based Smoky Delights" menu next month. Market analysis shows 340% ROI potential with $8,750 projected monthly revenue increase.
      </div>
    </div>
  `;
}

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    initializeVoiceCommands();
    initializeAIAssistant();
    initializeQuestionnaire();
    initializeLiveMetrics();
    checkForSavingsOpportunities(); // Start auto-savings detection
    
    // Add initial blockchain entries
    addToBlockchain('SYSTEM_START', { message: 'Ol\' Bart\'s Dashboard Initialized' });
    addToBlockchain('AI_AGENT', { status: 'Chef Bot Online', capabilities: 'Full Autonomous Mode' });
    addToBlockchain('COST_OPTIMIZER', { status: 'Live Cost Engine Active', suppliers: Object.keys(supplierDatabase).length });
    
    showNotification('🚀 Revolutionary Dashboard Fully Loaded! Voice commands, cost optimization, AR training, drone fleet, and blockchain audit trail are now active!', 'success');
  }, 1000);
});

// =====================================================
// 📊 LIVE BUSINESS METRICS SYSTEM
// =====================================================

let liveMetrics = {
  dailyRevenue: 2847,
  activeOrders: 7,
  profitMargin: 64.2,
  customerSatisfaction: 4.9,
  costSavings: 355,
  inventoryEfficiency: 94
};

function initializeLiveMetrics() {
  // Update metrics every 30 seconds
  setInterval(updateLiveMetrics, 30000);
  
  // Initial update
  updateLiveMetrics();
}

function updateLiveMetrics() {
  // Simulate real-time metric changes
  const revenue = document.getElementById('daily-revenue');
  const orders = document.getElementById('active-orders');
  const profit = document.getElementById('profit-margin');
  const satisfaction = document.getElementById('customer-satisfaction');
  const savings = document.getElementById('cost-savings');
  const efficiency = document.getElementById('inventory-efficiency');
  
  if (revenue) {
    // Simulate revenue changes throughout the day
    const randomChange = (Math.random() - 0.5) * 200;
    liveMetrics.dailyRevenue = Math.max(0, liveMetrics.dailyRevenue + randomChange);
    revenue.textContent = '$' + Math.round(liveMetrics.dailyRevenue).toLocaleString();
  }
  
  if (orders) {
    // Simulate order changes
    const orderChange = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
    liveMetrics.activeOrders = Math.max(0, liveMetrics.activeOrders + orderChange);
    orders.textContent = liveMetrics.activeOrders;
  }
  
  if (profit) {
    // Simulate profit margin optimization
    const profitChange = (Math.random() - 0.5) * 0.5;
    liveMetrics.profitMargin = Math.max(50, Math.min(75, liveMetrics.profitMargin + profitChange));
    profit.textContent = liveMetrics.profitMargin.toFixed(1) + '%';
  }
  
  if (satisfaction) {
    // Simulate customer satisfaction changes
    const satChange = (Math.random() - 0.5) * 0.02;
    liveMetrics.customerSatisfaction = Math.max(4.0, Math.min(5.0, liveMetrics.customerSatisfaction + satChange));
    satisfaction.textContent = liveMetrics.customerSatisfaction.toFixed(1) + '★';
  }
  
  if (savings) {
    // Simulate cost savings updates
    const savingsChange = (Math.random() - 0.5) * 10;
    liveMetrics.costSavings = Math.max(200, liveMetrics.costSavings + savingsChange);
    savings.textContent = '$' + Math.round(liveMetrics.costSavings);
  }
  
  if (efficiency) {
    // Simulate efficiency changes
    const efficiencyChange = (Math.random() - 0.5) * 0.5;
    liveMetrics.inventoryEfficiency = Math.max(85, Math.min(98, liveMetrics.inventoryEfficiency + efficiencyChange));
    efficiency.textContent = liveMetrics.inventoryEfficiency.toFixed(0) + '%';
  }
  
  // Add to blockchain
  addToBlockchain('METRICS_UPDATE', { 
    metrics: { ...liveMetrics },
    timestamp: new Date().toISOString()
  });
}

// =====================================================
// 🤖 INTERACTIVE AI ASSISTANT SYSTEM
// =====================================================

let aiChatHistory = [];
let isAIChatOpen = false;

function initializeAIAssistant() {
  const aiButton = document.getElementById('ai-assistant-button');
  
  if (aiButton) {
    aiButton.addEventListener('click', toggleAIChat);
    
    // Animate greeting text
    setInterval(() => {
      const greetingElement = document.getElementById('ai-greeting-text');
      const greetings = [
        "Hi! I'm Chef Bot AI. Click me for instant help!",
        "Need help optimizing costs? Just ask!",
        "Want to check orders or inventory? I'm here!",
        "Have questions about your BBQ business? Chat with me!",
        "Ready to boost your profits? Let's talk!"
      ];
      
      if (greetingElement && !isAIChatOpen) {
        greetingElement.textContent = greetings[Math.floor(Math.random() * greetings.length)];
      }
    }, 5000);
  }
}

function toggleAIChat() {
  const chatInterface = document.getElementById('ai-chat-interface');
  isAIChatOpen = !isAIChatOpen;
  
  if (isAIChatOpen) {
    chatInterface.style.display = 'flex';
    document.getElementById('ai-input').focus();
  } else {
    chatInterface.style.display = 'none';
  }
}

function closeAIChat() {
  isAIChatOpen = false;
  document.getElementById('ai-chat-interface').style.display = 'none';
}

function handleAIInput(event) {
  if (event.key === 'Enter') {
    sendAIMessage();
  }
}

function sendAIMessage() {
  const input = document.getElementById('ai-input');
  const message = input.value.trim();
  
  if (!message) return;
  
  // Add user message
  addChatMessage(message, 'user');
  input.value = '';
  
  // Process AI response
  setTimeout(() => {
    const response = generateAIResponse(message);
    addChatMessage(response, 'ai');
  }, 1000);
  
  // Add to blockchain
  addToBlockchain('AI_CHAT', { userMessage: message, timestamp: new Date().toISOString() });
}

function addChatMessage(message, type) {
  const messagesContainer = document.getElementById('ai-chat-messages');
  const messageDiv = document.createElement('div');
  messageDiv.className = type === 'user' ? 'user-message' : 'ai-message';
  
  if (type === 'user') {
    messageDiv.innerHTML = `<strong>You:</strong> ${message}`;
  } else {
    messageDiv.innerHTML = `<strong>Chef Bot:</strong> ${message}`;
  }
  
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  
  aiChatHistory.push({ message, type, timestamp: new Date().toISOString() });
}

function generateAIResponse(userMessage) {
  const message = userMessage.toLowerCase();
  
  // Smart AI responses based on context
  if (message.includes('cost') || message.includes('save') || message.includes('money')) {
    return "💰 I can help you save money! I've detected you could save $355/week by optimizing suppliers. Would you like me to switch to the cheapest suppliers automatically? I can also analyze your bulk purchase opportunities.";
  } else if (message.includes('order') || message.includes('customer')) {
    return "📋 For orders, I recommend gathering customer info first using our smart questionnaire. It helps me optimize everything from portions to delivery timing. Should I walk you through adding a new order?";
  } else if (message.includes('inventory') || message.includes('stock')) {
    return "📦 Your current inventory status: Brisket (LOW - 8h supply), Propane (CRITICAL - 2h supply), Wood Chips (OK). I recommend ordering from Local Ranch Supply for same-day delivery. Want me to place an emergency order?";
  } else if (message.includes('profit') || message.includes('revenue')) {
    return "📈 Your current profit margins: Brisket Platter (55.2%), Pulled Pork Sandwich (67.3%). I suggest increasing pulled pork price to $14.99 for an extra $2.5K monthly revenue. Should I update your pricing?";
  } else if (message.includes('weather') || message.includes('forecast')) {
    return "🌤️ Current weather is perfect for BBQ! Temperature: 75°F, Low wind. Optimal cooking conditions detected. I recommend starting your smoker 30 minutes earlier today for better heat retention.";
  } else if (message.includes('staff') || message.includes('training')) {
    return "👨‍🍳 Your staff training status: AR modules 78% complete. I can schedule additional training sessions or provide real-time cooking guidance. Want me to activate AR training mode?";
  } else if (message.includes('help') || message.includes('what can you do')) {
    return "🚀 I can help you with: Cost optimization (save $18K+ yearly), Order management, Inventory tracking, Profit analysis, Weather-based cooking tips, Staff training, Emergency protocols, and much more! What would you like to start with?";
  } else if (message.includes('emergency') || message.includes('problem')) {
    return "🚨 Emergency protocols activated! I'm scanning all systems... Kitchen equipment: OK, Inventory: 2 low items detected, Staff: Available. What specific emergency do you need help with?";
  } else {
    return `🤖 I understand you're asking about "${userMessage}". I'm processing this with my AI brain... Based on your current operations, I recommend checking your cost optimization opportunities (save $355/week) and reviewing your low inventory items. How can I help you specifically?`;
  }
}

// =====================================================
// 📋 SMART CUSTOMER QUESTIONNAIRE SYSTEM
// =====================================================

let customerData = {};
let questionnaireProgress = 0;

function initializeQuestionnaire() {
  renderQuestionnaire();
  renderDashboardPreview();
}

function renderQuestionnaire() {
  const container = document.getElementById('questionnaire-container');
  
  container.innerHTML = `
    <div class="questionnaire-progress">
      <div class="questionnaire-progress-bar" id="progress-bar" style="width: ${questionnaireProgress}%"></div>
    </div>
    
    <div class="questionnaire-form">
      <div class="form-group">
        <label for="event-type">🎉 Event Type</label>
        <select id="event-type" onchange="updateCustomerData('eventType', this.value)">
          <option value="">Select event type...</option>
          <option value="wedding">Wedding Reception</option>
          <option value="corporate">Corporate Event</option>
          <option value="birthday">Birthday Party</option>
          <option value="graduation">Graduation Party</option>
          <option value="reunion">Family Reunion</option>
          <option value="fundraiser">Fundraiser</option>
          <option value="other">Other</option>
        </select>
      </div>
      
      <div class="form-group">
        <label for="guest-count">👥 Number of Guests</label>
        <input type="number" id="guest-count" placeholder="e.g., 50" min="1" max="1000" onchange="updateCustomerData('guestCount', this.value)">
      </div>
      
      <div class="form-group">
        <label for="event-date">📅 Event Date</label>
        <input type="date" id="event-date" onchange="updateCustomerData('eventDate', this.value)">
      </div>
      
      <div class="form-group">
        <label for="budget-range">💰 Budget Range</label>
        <select id="budget-range" onchange="updateCustomerData('budgetRange', this.value)">
          <option value="">Select budget range...</option>
          <option value="budget">Budget-Friendly ($8-12/person)</option>
          <option value="standard">Standard ($12-18/person)</option>
          <option value="premium">Premium ($18-25/person)</option>
          <option value="luxury">Luxury ($25+/person)</option>
        </select>
      </div>
      
      <div class="form-group">
        <label for="location">📍 Event Location</label>
        <input type="text" id="location" placeholder="Address or venue name" onchange="updateCustomerData('location', this.value)">
      </div>
      
      <div class="form-group">
        <label for="dietary-restrictions">🥗 Dietary Restrictions</label>
        <textarea id="dietary-restrictions" placeholder="Any allergies, vegetarian/vegan needs, etc." rows="3" onchange="updateCustomerData('dietaryRestrictions', this.value)"></textarea>
      </div>
      
      <div class="form-group">
        <label for="service-style">🍽️ Service Style</label>
        <select id="service-style" onchange="updateCustomerData('serviceStyle', this.value)">
          <option value="">Select service style...</option>
          <option value="buffet">Buffet Style</option>
          <option value="plated">Plated Service</option>
          <option value="family">Family Style</option>
          <option value="stations">Food Stations</option>
        </select>
      </div>
      
      <div class="form-group">
        <label for="special-requests">⭐ Special Requests</label>
        <textarea id="special-requests" placeholder="Any special menu items, setup requirements, etc." rows="3" onchange="updateCustomerData('specialRequests', this.value)"></textarea>
      </div>
    </div>
    
    <div style="margin-top: 20px; display: flex; gap: 10px;">
      <button class="button" onclick="generateQuote()">🧮 Generate Smart Quote</button>
      <button class="button button-secondary" onclick="saveCustomerData()">💾 Save Customer Info</button>
      <button class="button button-secondary" onclick="clearQuestionnaire()">🗑️ Clear Form</button>
    </div>
    
    <div id="ai-recommendations" style="margin-top: 20px;"></div>
  `;
}

function updateCustomerData(field, value) {
  customerData[field] = value;
  
  // Calculate progress
  const totalFields = 8;
  const filledFields = Object.keys(customerData).filter(key => customerData[key] && customerData[key].trim() !== '').length;
  questionnaireProgress = (filledFields / totalFields) * 100;
  
  // Update progress bar
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    progressBar.style.width = questionnaireProgress + '%';
  }
  
  // Update dashboard preview in real-time
  updateDashboardPreview();
  
  // Generate AI recommendations
  generateAIRecommendations();
  
  // Add to blockchain
  addToBlockchain('CUSTOMER_DATA_UPDATE', { field, value, progress: questionnaireProgress });
  
  showNotification(`✅ Updated ${field} - Dashboard data refreshed!`, 'success');
}

function renderDashboardPreview() {
  const container = document.getElementById('dashboard-preview-container');
  
  container.innerHTML = `
    <div class="preview-grid">
      <div class="preview-card">
        <h4>📊 Order Analysis</h4>
        <div class="data-value" id="preview-guest-count">--</div>
        <div class="data-label">Estimated Guests</div>
        <div style="margin-top: 10px; font-size: 12px; color: #d1d5db;" id="preview-portions">Portions calculated automatically</div>
      </div>
      
      <div class="preview-card">
        <h4>💰 Cost Estimate</h4>
        <div class="data-value" id="preview-cost">$--</div>
        <div class="data-label">Total Estimated Cost</div>
        <div style="margin-top: 10px; font-size: 12px; color: #d1d5db;" id="preview-per-person">Per person: $--</div>
      </div>
      
      <div class="preview-card">
        <h4>🕒 Timeline</h4>
        <div class="data-value" id="preview-prep-time">--</div>
        <div class="data-label">Prep Time Required</div>
        <div style="margin-top: 10px; font-size: 12px; color: #d1d5db;" id="preview-cook-time">Cook time: --</div>
      </div>
      
      <div class="preview-card">
        <h4>📦 Inventory Impact</h4>
        <div class="data-value" id="preview-inventory">--</div>
        <div class="data-label">Items Needed</div>
        <div style="margin-top: 10px; font-size: 12px; color: #d1d5db;" id="preview-suppliers">Best suppliers auto-selected</div>
      </div>
      
      <div class="preview-card">
        <h4>🚚 Logistics</h4>
        <div class="data-value" id="preview-delivery">--</div>
        <div class="data-label">Delivery Method</div>
        <div style="margin-top: 10px; font-size: 12px; color: #d1d5db;" id="preview-setup-time">Setup: --</div>
      </div>
      
      <div class="preview-card">
        <h4>📈 Profit Analysis</h4>
        <div class="data-value" id="preview-profit">--%</div>
        <div class="data-label">Estimated Margin</div>
        <div style="margin-top: 10px; font-size: 12px; color: #d1d5db;" id="preview-revenue">Revenue: $--</div>
      </div>
    </div>
  `;
  
  updateDashboardPreview();
}

function updateDashboardPreview() {
  // Calculate estimates based on customer data
  const guestCount = parseInt(customerData.guestCount) || 0;
  const eventType = customerData.eventType || '';
  const budgetRange = customerData.budgetRange || '';
  const serviceStyle = customerData.serviceStyle || '';
  
  // Update guest count
  document.getElementById('preview-guest-count').textContent = guestCount || '--';
  
  if (guestCount > 0) {
    // Calculate cost based on budget range
    let costPerPerson = 15; // default
    if (budgetRange === 'budget') costPerPerson = 10;
    else if (budgetRange === 'standard') costPerPerson = 15;
    else if (budgetRange === 'premium') costPerPerson = 21;
    else if (budgetRange === 'luxury') costPerPerson = 30;
    
    const totalCost = guestCount * costPerPerson;
    const foodCost = totalCost * 0.35; // 35% food cost
    const profit = totalCost - foodCost;
    const profitMargin = ((profit / totalCost) * 100).toFixed(1);
    
    // Update cost estimates
    document.getElementById('preview-cost').textContent = '$' + totalCost.toLocaleString();
    document.getElementById('preview-per-person').textContent = `Per person: $${costPerPerson}`;
    document.getElementById('preview-profit').textContent = profitMargin + '%';
    document.getElementById('preview-revenue').textContent = `Revenue: $${totalCost.toLocaleString()}`;
    
    // Calculate prep and cook times
    const prepHours = Math.ceil(guestCount / 25) + 2; // Base prep time
    const cookHours = Math.ceil(guestCount / 50) + 4; // Base cook time
    
    document.getElementById('preview-prep-time').textContent = prepHours + 'h';
    document.getElementById('preview-cook-time').textContent = `Cook time: ${cookHours}h`;
    
    // Calculate inventory needs
    const brisketLbs = Math.ceil(guestCount * 0.4);
    const porkLbs = Math.ceil(guestCount * 0.3);
    const inventoryItems = brisketLbs + porkLbs;
    
    document.getElementById('preview-inventory').textContent = inventoryItems + ' lbs';
    document.getElementById('preview-portions').textContent = `${brisketLbs}lb brisket, ${porkLbs}lb pork, sides`;
    
    // Determine delivery method
    let deliveryMethod = 'Standard';
    if (guestCount > 100) deliveryMethod = 'Truck Delivery';
    if (guestCount > 200) deliveryMethod = 'Drone + Truck';
    
    document.getElementById('preview-delivery').textContent = deliveryMethod;
    document.getElementById('preview-setup-time').textContent = `Setup: ${Math.ceil(guestCount / 30)}h`;
  }
}

function generateAIRecommendations() {
  const container = document.getElementById('ai-recommendations');
  
  if (!customerData.guestCount || !customerData.eventType) {
    container.innerHTML = '';
    return;
  }
  
  const guestCount = parseInt(customerData.guestCount);
  const eventType = customerData.eventType;
  const budgetRange = customerData.budgetRange;
  
  let recommendations = [];
  
  // Smart recommendations based on data
  if (eventType === 'wedding') {
    recommendations.push('💍 Wedding Special: Include signature cocktail hour appetizers');
    recommendations.push('🎂 Recommend adding dessert station for wedding celebrations');
  } else if (eventType === 'corporate') {
    recommendations.push('💼 Corporate Timing: Schedule delivery between 11:30 AM - 12:30 PM');
    recommendations.push('🥗 Add healthy options: grilled chicken and vegetarian sides');
  }
  
  if (guestCount > 100) {
    recommendations.push('🚚 Large Event: Recommend truck delivery with setup crew');
    recommendations.push('🍖 Bulk Pricing: 15% discount available for 100+ guests');
  }
  
  if (budgetRange === 'premium' || budgetRange === 'luxury') {
    recommendations.push('⭐ Premium Service: Include tableside carving station');
    recommendations.push('🍷 Suggest wine pairing with BBQ selections');
  }
  
  if (guestCount < 25) {
    recommendations.push('📦 Small Event: Consider family-style service for intimate setting');
    recommendations.push('🚗 Personal Delivery: Owner can handle delivery personally');
  }
  
  if (recommendations.length > 0) {
    container.innerHTML = `
      <div style="background: rgba(255, 255, 255, 0.1); padding: 15px; border-radius: 10px; border-left: 4px solid #10b981;">
        <h4>🤖 AI Recommendations Based on Your Input:</h4>
        <ul style="margin: 10px 0; padding-left: 20px;">
          ${recommendations.map(rec => `<li style="margin: 5px 0;">${rec}</li>`).join('')}
        </ul>
      </div>
    `;
  }
}

function generateQuote() {
  if (!customerData.guestCount || !customerData.eventType) {
    showNotification('⚠️ Please fill in at least event type and guest count first!', 'warning');
    return;
  }
  
  const guestCount = parseInt(customerData.guestCount);
  const eventType = customerData.eventType;
  const budgetRange = customerData.budgetRange || 'standard';
  
  showNotification('🧮 Generating smart quote with AI optimization...', 'info');
  
  setTimeout(() => {
    // Calculate comprehensive quote
    let costPerPerson = 15;
    if (budgetRange === 'budget') costPerPerson = 10;
    else if (budgetRange === 'standard') costPerPerson = 15;
    else if (budgetRange === 'premium') costPerPerson = 21;
    else if (budgetRange === 'luxury') costPerPerson = 30;
    
    // Apply event type multipliers
    if (eventType === 'wedding') costPerPerson *= 1.2;
    else if (eventType === 'corporate') costPerPerson *= 1.1;
    
    // Apply discounts for large events
    if (guestCount > 100) costPerPerson *= 0.9; // 10% bulk discount
    if (guestCount > 200) costPerPerson *= 0.85; // 15% bulk discount
    
    const totalQuote = Math.round(guestCount * costPerPerson);
    const foodCost = Math.round(totalQuote * 0.35);
    const profit = totalQuote - foodCost;
    
    // Create detailed quote breakdown
    const quoteBreakdown = `
      <div style="background: rgba(16, 185, 129, 0.2); padding: 20px; border-radius: 10px; margin-top: 15px; border: 2px solid #10b981;">
        <h3>💰 Smart Quote Generated!</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 15px 0;">
          <div>
            <strong>Event Details:</strong><br>
            • ${eventType.charAt(0).toUpperCase() + eventType.slice(1)} for ${guestCount} guests<br>
            • ${budgetRange.charAt(0).toUpperCase() + budgetRange.slice(1)} package<br>
            • ${customerData.serviceStyle || 'Buffet'} service style
          </div>
          <div>
            <strong>Financial Breakdown:</strong><br>
            • Total Quote: <span style="color: #10b981; font-weight: bold;">$${totalQuote.toLocaleString()}</span><br>
            • Per Person: $${Math.round(costPerPerson)}<br>
            • Your Profit: $${profit.toLocaleString()} (${Math.round((profit/totalQuote)*100)}%)
          </div>
        </div>
        <div style="background: rgba(255, 255, 255, 0.1); padding: 10px; border-radius: 8px; margin-top: 10px;">
          <strong>🎯 AI Optimization Applied:</strong><br>
          ${guestCount > 100 ? '• Bulk discount automatically applied' : ''}<br>
          • Best supplier pricing calculated ($${Math.round(foodCost * 0.1)} saved)<br>
          • Optimal portion sizing to minimize waste<br>
          • Smart logistics routing for delivery
        </div>
        <button class="button" onclick="acceptQuote()" style="margin-top: 15px;">✅ Accept Quote & Create Order</button>
      </div>
    `;
    
    const container = document.getElementById('ai-recommendations');
    container.innerHTML = quoteBreakdown;
    
    // Update dashboard with quote data
    updateDashboardPreview();
    
    // Add to blockchain
    addToBlockchain('QUOTE_GENERATED', {
      customerData,
      quote: totalQuote,
      profitMargin: Math.round((profit/totalQuote)*100),
      timestamp: new Date().toISOString()
    });
    
    showNotification(`✅ Smart quote generated: $${totalQuote.toLocaleString()} with ${Math.round((profit/totalQuote)*100)}% profit margin!`, 'success');
  }, 2000);
}

function acceptQuote() {
  showNotification('🎉 Quote accepted! Creating order in system...', 'success');
  
  // Add order to active orders
  const newOrder = {
    id: `ORD-${Date.now()}`,
    customer: `${customerData.eventType} Event`,
    guests: customerData.guestCount,
    date: customerData.eventDate,
    location: customerData.location || 'TBD',
    status: 'Confirmed',
    total: document.getElementById('preview-cost').textContent,
    createdAt: new Date().toLocaleString()
  };
  
  // Add to active orders (this would integrate with your order management system)
  if (typeof orders !== 'undefined') {
    orders.unshift(newOrder);
    if (typeof renderActiveOrders === 'function') {
      renderActiveOrders();
    }
  }
  
  // Add to blockchain
  addToBlockchain('ORDER_CREATED', newOrder);
  
  // Clear questionnaire
  clearQuestionnaire();
  
  setTimeout(() => {
    showNotification('📋 Order created successfully! Check Operations page to view details.', 'success');
  }, 1000);
}

function saveCustomerData() {
  if (Object.keys(customerData).length === 0) {
    showNotification('⚠️ No customer data to save. Please fill out the form first.', 'warning');
    return;
  }
  
  // Save to localStorage for persistence
  const savedCustomers = JSON.parse(localStorage.getItem('savedCustomers') || '[]');
  const customerEntry = {
    ...customerData,
    id: Date.now(),
    savedAt: new Date().toISOString()
  };
  
  savedCustomers.push(customerEntry);
  localStorage.setItem('savedCustomers', JSON.stringify(savedCustomers));
  
  // Add to blockchain
  addToBlockchain('CUSTOMER_SAVED', customerEntry);
  
  showNotification(`💾 Customer data saved! ${Object.keys(customerData).length} fields stored.`, 'success');
}

function clearQuestionnaire() {
  customerData = {};
  questionnaireProgress = 0;
  
  // Clear all form fields
  document.getElementById('event-type').value = '';
  document.getElementById('guest-count').value = '';
  document.getElementById('event-date').value = '';
  document.getElementById('budget-range').value = '';
  document.getElementById('location').value = '';
  document.getElementById('dietary-restrictions').value = '';
  document.getElementById('service-style').value = '';
  document.getElementById('special-requests').value = '';
  
  // Reset progress bar
  document.getElementById('progress-bar').style.width = '0%';
  
  // Clear recommendations
  document.getElementById('ai-recommendations').innerHTML = '';
  
  // Reset dashboard preview
  updateDashboardPreview();
  
  showNotification('🗑️ Questionnaire cleared. Ready for new customer!', 'info');
}

// Enhanced voice commands for questionnaire
function processVoiceCommand(command) {
  console.log('Voice command:', command);
  
  // Add to blockchain
  addToBlockchain('VOICE_COMMAND', { command, timestamp: new Date().toISOString() });
  
  if (command.includes('open ai chat') || command.includes('chat with ai')) {
    toggleAIChat();
    showNotification('🤖 AI Chat opened!', 'success');
  } else if (command.includes('generate quote') || command.includes('create quote')) {
    generateQuote();
  } else if (command.includes('clear form') || command.includes('reset questionnaire')) {
    clearQuestionnaire();
  } else if (command.includes('show orders') || command.includes('display orders')) {
    showPage('operations');
    showNotification('📋 Displaying orders page', 'success');
  } else if (command.includes('kitchen status') || command.includes('check kitchen')) {
    optimizeKitchen();
    showNotification('👨‍🍳 Checking kitchen status', 'success');
  } else if (command.includes('dispatch drone') || command.includes('send drone')) {
    dispatchDrone();
  } else if (command.includes('start training') || command.includes('ar training')) {
    startARTraining();
  } else if (command.includes('emergency mode') || command.includes('emergency')) {
    showPage('emergency');
    showNotification('🚨 Emergency mode activated!', 'error');
  } else if (command.includes('business analytics') || command.includes('show analytics')) {
    showPage('business');
    showNotification('📊 Loading business analytics', 'success');
  } else if (command.includes('weather') || command.includes('forecast')) {
    updateWeatherDisplay();
    showNotification('🌤️ Weather forecast updated', 'success');
  } else if (command.includes('cost optimization') || command.includes('optimize costs') || command.includes('save money')) {
    showPage('management');
    optimizeOrder();
    showNotification('💰 Running cost optimization analysis...', 'success');
  } else if (command.includes('add ingredient') || command.includes('add item')) {
    addIngredient();
  } else if (command.includes('refresh prices') || command.includes('update prices')) {
    refreshSupplierPrices();
  } else if (command.includes('bulk savings') || command.includes('calculate bulk')) {
    calculateBulkSavings();
  } else if (command.includes('profit calculator') || command.includes('calculate profit')) {
    showPage('management');
    calculateProfitMargins();
  } else {
    showNotification(`🤖 Command received: "${command}" - Processing with AI...`, 'info');
    // AI could process more complex commands here
  }
}

// =====================================================
// 💰 LIVE COST OPTIMIZATION ENGINE
// =====================================================

let supplierDatabase = {
  meat: [
    { name: "Premium Meat Co", price: 8.50, quality: 95, delivery: "Next Day", bulk_discount: 12, trend: "down" },
    { name: "BBQ Wholesale", price: 7.25, quality: 88, delivery: "2-3 Days", bulk_discount: 15, trend: "stable" },
    { name: "Local Ranch Supply", price: 9.10, quality: 92, delivery: "Same Day", bulk_discount: 8, trend: "up" },
    { name: "Mega Food Dist.", price: 6.85, quality: 82, delivery: "3-5 Days", bulk_discount: 20, trend: "down" }
  ],
  vegetables: [
    { name: "Fresh Farm Direct", price: 2.30, quality: 94, delivery: "Same Day", bulk_discount: 10, trend: "stable" },
    { name: "Veggie Warehouse", price: 1.95, quality: 87, delivery: "Next Day", bulk_discount: 18, trend: "down" },
    { name: "Organic Plus", price: 3.20, quality: 98, delivery: "2 Days", bulk_discount: 5, trend: "up" }
  ],
  spices: [
    { name: "Spice Masters", price: 12.40, quality: 96, delivery: "Next Day", bulk_discount: 25, trend: "stable" },
    { name: "Flavor Factory", price: 10.80, quality: 91, delivery: "Same Day", bulk_discount: 15, trend: "down" },
    { name: "BBQ Spice Co", price: 15.60, quality: 99, delivery: "2 Days", bulk_discount: 30, trend: "up" }
  ]
};

let currentOrder = {
  items: [],
  totalCost: 0,
  potentialSavings: 0,
  recommendations: []
};

let costHistory = [
  { week: 'Week 1', cost: 1250, savings: 0 },
  { week: 'Week 2', cost: 1180, savings: 70 },
  { week: 'Week 3', cost: 1090, savings: 160 },
  { week: 'Week 4', cost: 1025, savings: 225 }
];

function renderCostOptimizer() {
  const container = document.getElementById('cost-optimizer-dashboard');
  
  container.innerHTML = `
    <div class="cost-comparison-grid">
      <div class="supplier-card">
        <h4>🛒 Quick Order Builder</h4>
        <div id="order-builder"></div>
        <button class="button" onclick="addIngredient()">Add Ingredient</button>
        <button class="button button-secondary" onclick="optimizeOrder()">Optimize Order</button>
      </div>
      
      <div class="supplier-card">
        <h4>💡 Real-Time Savings</h4>
        <div id="savings-display"></div>
        <div id="cost-alerts"></div>
      </div>
      
      <div class="supplier-card">
        <h4>📊 Cost Trends</h4>
        <div id="cost-trends-chart"></div>
        <button class="button" onclick="generateCostReport()">Full Report</button>
      </div>
      
      <div class="supplier-card">
        <h4>🎯 Smart Recommendations</h4>
        <div id="smart-recommendations"></div>
        <button class="button" onclick="applyRecommendations()">Apply All</button>
      </div>
    </div>
    
    <div class="cost-savings-alert" id="major-savings-alert" style="display: none;">
      <h4>🚨 MAJOR SAVINGS OPPORTUNITY DETECTED!</h4>
      <div id="savings-opportunity"></div>
    </div>
  `;
  
  updateOrderBuilder();
  updateSavingsDisplay();
  updateCostTrends();
  updateSmartRecommendations();
  checkForSavingsOpportunities();
}

function renderSmartInventory() {
  const container = document.getElementById('inventory-dashboard');
  
  container.innerHTML = `
    <div class="cost-comparison-grid">
      <div class="supplier-card">
        <h4>🔍 Supplier Comparison</h4>
        <div id="supplier-comparison"></div>
        <button class="button" onclick="refreshSupplierPrices()">Refresh Prices</button>
      </div>
      
      <div class="supplier-card">
        <h4>📦 Bulk Optimization</h4>
        <div id="bulk-optimizer"></div>
        <button class="button" onclick="calculateBulkSavings()">Calculate Savings</button>
      </div>
      
      <div class="supplier-card">
        <h4>⚡ Emergency Stock</h4>
        <div id="emergency-stock"></div>
        <button class="button" onclick="orderEmergencyStock()">Quick Order</button>
      </div>
      
      <div class="supplier-card">
        <h4>📈 Price Alerts</h4>
        <div id="price-alerts"></div>
        <button class="button" onclick="setPriceAlert()">Set Alert</button>
      </div>
    </div>
  `;
  
  updateSupplierComparison();
  updateBulkOptimizer();
  updateEmergencyStock();
  updatePriceAlerts();
}

function renderProfitMaximizer() {
  const container = document.getElementById('profit-dashboard');
  
  container.innerHTML = `
    <div class="cost-comparison-grid">
      <div class="supplier-card">
        <h4>💰 Profit Calculator</h4>
        <div id="profit-calculator"></div>
        <button class="button" onclick="calculateProfitMargins()">Calculate</button>
      </div>
      
      <div class="supplier-card">
        <h4>🎯 Menu Optimization</h4>
        <div id="menu-optimizer"></div>
        <button class="button" onclick="optimizeMenu()">Optimize Menu</button>
      </div>
      
      <div class="supplier-card">
        <h4>📊 Revenue Forecast</h4>
        <div id="revenue-forecast"></div>
        <button class="button" onclick="generateForecast()">Generate</button>
      </div>
      
      <div class="supplier-card">
        <h4>⚠️ Cost Warnings</h4>
        <div id="cost-warnings"></div>
        <button class="button" onclick="reviewWarnings()">Review All</button>
      </div>
    </div>
  `;
  
  updateProfitCalculator();
  updateMenuOptimizer();
  updateRevenueForecast();
  updateCostWarnings();
}

function updateOrderBuilder() {
  const container = document.getElementById('order-builder');
  
  const orderHTML = currentOrder.items.length > 0 ? 
    currentOrder.items.map((item, index) => `
      <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <strong>${item.name}</strong><br>
          <small>${item.quantity} ${item.unit} @ $${item.price}/${item.unit}</small>
        </div>
        <div style="text-align: right;">
          $${(item.quantity * item.price).toFixed(2)}<br>
          <button onclick="removeIngredient(${index})" style="background: #ef4444; color: white; border: none; border-radius: 4px; padding: 2px 6px; font-size: 10px;">Remove</button>
        </div>
      </div>
    `).join('') :
    '<div style="color: #9ca3af; text-align: center; padding: 20px;">No items added yet</div>';
  
  container.innerHTML = `
    ${orderHTML}
    <div style="border-top: 1px solid rgba(255,255,255,0.2); margin-top: 10px; padding-top: 10px;">
      <strong>Total Cost: $${currentOrder.totalCost.toFixed(2)}</strong><br>
      <span style="color: #10b981;">Potential Savings: $${currentOrder.potentialSavings.toFixed(2)}</span>
    </div>
  `;
}

function updateSavingsDisplay() {
  const container = document.getElementById('savings-display');
  
  const weeklyTrend = costHistory[costHistory.length - 1];
  const totalSavings = costHistory.reduce((sum, week) => sum + week.savings, 0);
  
  container.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 2em; color: #10b981; font-weight: bold;">$${totalSavings}</div>
      <div style="font-size: 0.9em; color: #d1d5db;">Total Savings This Month</div>
      <div style="margin: 15px 0; padding: 10px; background: rgba(16, 185, 129, 0.2); border-radius: 8px;">
        <strong>This Week:</strong> $${weeklyTrend.savings} saved<br>
        <strong>Cost Reduction:</strong> ${((weeklyTrend.savings / (weeklyTrend.cost + weeklyTrend.savings)) * 100).toFixed(1)}%
      </div>
    </div>
  `;
  
  // Update cost alerts
  const alertsContainer = document.getElementById('cost-alerts');
  alertsContainer.innerHTML = `
    <div style="font-size: 0.9em;">
      <div style="background: rgba(245, 158, 11, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        ⚠️ Meat prices trending up 5% this week
      </div>
      <div style="background: rgba(16, 185, 129, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        ✅ Spice bulk discount available (25% off)
      </div>
      <div style="background: rgba(239, 68, 68, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
        🚨 Premium supplier raising prices Monday
      </div>
    </div>
  `;
}

function updateCostTrends() {
  const container = document.getElementById('cost-trends-chart');
  
  const trendHTML = costHistory.map(week => {
    const savingsPercent = week.savings > 0 ? ((week.savings / (week.cost + week.savings)) * 100).toFixed(1) : 0;
    return `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
        <span style="font-size: 0.9em;">${week.week}</span>
        <div style="text-align: right;">
          <div style="color: ${week.savings > 0 ? '#10b981' : '#6b7280'};">$${week.cost}</div>
          <div style="font-size: 0.8em; color: #10b981;">-$${week.savings}</div>
        </div>
      </div>
    `;
  }).join('');
  
  container.innerHTML = `
    <div style="font-size: 0.9em;">
      ${trendHTML}
      <div style="margin-top: 10px; padding: 8px; background: rgba(16, 185, 129, 0.2); border-radius: 6px; text-align: center;">
        <strong>Trend:</strong> 📉 18% cost reduction over 4 weeks
      </div>
    </div>
  `;
}

function updateSmartRecommendations() {
  const container = document.getElementById('smart-recommendations');
  
  const recommendations = [
    { 
      type: 'supplier', 
      title: 'Switch to BBQ Wholesale', 
      savings: 78, 
      reason: '15% bulk discount + lower base price' 
    },
    { 
      type: 'timing', 
      title: 'Order Tuesday mornings', 
      savings: 32, 
      reason: 'Historical data shows 12% lower prices' 
    },
    { 
      type: 'bulk', 
      title: 'Increase spice order to 50lbs', 
      savings: 156, 
      reason: 'Unlock 25% bulk discount tier' 
    },
    { 
      type: 'substitute', 
      title: 'Use chuck roast for pulled pork', 
      savings: 89, 
      reason: '30% cheaper, same taste profile' 
    }
  ];
  
  const recHTML = recommendations.map((rec, index) => `
    <div style="background: rgba(255,255,255,0.1); padding: 10px; margin: 5px 0; border-radius: 8px; border-left: 4px solid #10b981;">
      <div style="font-weight: bold; margin-bottom: 5px;">💡 ${rec.title}</div>
      <div style="font-size: 0.9em; color: #d1d5db; margin-bottom: 5px;">${rec.reason}</div>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="color: #10b981; font-weight: bold;">Save $${rec.savings}/week</span>
        <button onclick="applyRecommendation(${index})" style="background: #10b981; color: white; border: none; border-radius: 4px; padding: 4px 8px; font-size: 11px;">Apply</button>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = recHTML;
}

function addIngredient() {
  const ingredients = [
    { name: 'Brisket', unit: 'lb', basePrice: 8.50 },
    { name: 'Pork Shoulder', unit: 'lb', basePrice: 6.25 },
    { name: 'Ribs', unit: 'rack', basePrice: 12.80 },
    { name: 'Chicken', unit: 'lb', basePrice: 4.90 },
    { name: 'BBQ Sauce', unit: 'bottle', basePrice: 3.45 },
    { name: 'Dry Rub', unit: 'lb', basePrice: 12.40 }
  ];
  
  const randomIngredient = ingredients[Math.floor(Math.random() * ingredients.length)];
  const quantity = Math.floor(Math.random() * 20) + 5;
  
  // Find best supplier price
  const bestSupplier = findBestSupplier(randomIngredient.name);
  const actualPrice = bestSupplier ? bestSupplier.price : randomIngredient.basePrice;
  const savings = (randomIngredient.basePrice - actualPrice) * quantity;
  
  const newItem = {
    name: randomIngredient.name,
    quantity: quantity,
    unit: randomIngredient.unit,
    price: actualPrice,
    supplier: bestSupplier ? bestSupplier.name : 'Default'
  };
  
  currentOrder.items.push(newItem);
  currentOrder.totalCost += quantity * actualPrice;
  currentOrder.potentialSavings += Math.max(0, savings);
  
  updateOrderBuilder();
  showNotification(`✅ Added ${quantity} ${randomIngredient.unit} of ${randomIngredient.name} - Best price: $${actualPrice}/${randomIngredient.unit}`, 'success');
  
  // Add to blockchain
  addToBlockchain('INGREDIENT_ADDED', { 
    item: newItem, 
    savings: savings,
    supplier: bestSupplier ? bestSupplier.name : 'Default'
  });
}

function findBestSupplier(ingredientName) {
  // Simple mapping for demo - in real app would use proper matching
  const category = ingredientName.toLowerCase().includes('sauce') || ingredientName.toLowerCase().includes('rub') ? 'spices' : 'meat';
  const suppliers = supplierDatabase[category] || supplierDatabase.meat;
  
  // Find supplier with best value (price + quality consideration)
  return suppliers.reduce((best, current) => {
    const currentValue = (current.quality / current.price) * (1 + current.bulk_discount / 100);
    const bestValue = best ? (best.quality / best.price) * (1 + best.bulk_discount / 100) : 0;
    return currentValue > bestValue ? current : best;
  }, null);
}

function optimizeOrder() {
  if (currentOrder.items.length === 0) {
    showNotification('⚠️ Add some ingredients first!', 'warning');
    return;
  }
  
  let additionalSavings = 0;
  
  // Simulate optimization
  currentOrder.items.forEach(item => {
    const newSupplier = findBestSupplier(item.name);
    if (newSupplier && newSupplier.price < item.price) {
      const savings = (item.price - newSupplier.price) * item.quantity;
      additionalSavings += savings;
      item.price = newSupplier.price;
      item.supplier = newSupplier.name;
    }
  });
  
  currentOrder.totalCost = currentOrder.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  currentOrder.potentialSavings += additionalSavings;
  
  updateOrderBuilder();
  
  if (additionalSavings > 0) {
    showNotification(`🎯 Order optimized! Additional savings: $${additionalSavings.toFixed(2)}`, 'success');
  } else {
    showNotification('✅ Your order is already optimized!', 'success');
  }
  
  // Add to blockchain
  addToBlockchain('ORDER_OPTIMIZED', { 
    totalItems: currentOrder.items.length,
    totalCost: currentOrder.totalCost,
    totalSavings: currentOrder.potentialSavings
  });
}

function removeIngredient(index) {
  const item = currentOrder.items[index];
  currentOrder.totalCost -= item.quantity * item.price;
  currentOrder.items.splice(index, 1);
  updateOrderBuilder();
  showNotification(`❌ Removed ${item.name} from order`, 'info');
}

function updateSupplierComparison() {
  const container = document.getElementById('supplier-comparison');
  
  const meatSuppliers = supplierDatabase.meat.map(supplier => {
    const qualityScore = supplier.quality;
    const priceScore = (10 - (supplier.price / 10)) * 10; // Convert price to 0-100 scale
    const overallScore = (qualityScore + priceScore + supplier.bulk_discount) / 3;
    
    return `
      <div class="supplier-card ${overallScore > 85 ? 'best-deal' : ''}" style="margin: 5px 0; padding: 10px; background: rgba(255,255,255,0.1); border-radius: 8px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong>${supplier.name}</strong><br>
            <small>Quality: ${supplier.quality}% | Delivery: ${supplier.delivery}</small>
          </div>
          <div style="text-align: right;">
            <div style="font-weight: bold; color: ${supplier.trend === 'down' ? '#10b981' : supplier.trend === 'up' ? '#ef4444' : '#6b7280'}">
              $${supplier.price}/lb
            </div>
            <div class="price-trend ${supplier.trend}">
              ${supplier.trend === 'up' ? '📈' : supplier.trend === 'down' ? '📉' : '➡️'} ${supplier.trend}
            </div>
          </div>
        </div>
        <div style="margin-top: 8px; font-size: 0.9em;">
          <span style="background: rgba(16, 185, 129, 0.2); padding: 2px 6px; border-radius: 4px;">
            ${supplier.bulk_discount}% bulk discount
          </span>
        </div>
      </div>
    `;
  }).join('');
  
  container.innerHTML = meatSuppliers;
}

function updateBulkOptimizer() {
  const container = document.getElementById('bulk-optimizer');
  
  const bulkOpportunities = [
    { item: 'Brisket', current: '25 lbs', optimal: '50 lbs', savings: '$89/week', discount: '15%' },
    { item: 'Dry Rub', current: '10 lbs', optimal: '25 lbs', savings: '$67/week', discount: '25%' },
    { item: 'BBQ Sauce', current: '12 bottles', optimal: '24 bottles', savings: '$34/week', discount: '20%' }
  ];
  
  const bulkHTML = bulkOpportunities.map(opp => `
    <div style="background: rgba(124, 58, 237, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
      <div style="font-weight: bold;">${opp.item}</div>
      <div style="font-size: 0.9em; color: #d1d5db;">
        Current: ${opp.current} → Optimal: ${opp.optimal}<br>
        <span style="color: #10b981;">Save ${opp.savings} (${opp.discount} bulk discount)</span>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = bulkHTML;
}

function updateEmergencyStock() {
  const container = document.getElementById('emergency-stock');
  
  const emergencyItems = [
    { item: 'Brisket', status: 'LOW', hours: 8, supplier: 'Local Ranch Supply' },
    { item: 'Propane', status: 'CRITICAL', hours: 2, supplier: 'Gas Depot' },
    { item: 'Wood Chips', status: 'OK', hours: 24, supplier: 'BBQ Supply Co' }
  ];
  
  const stockHTML = emergencyItems.map(item => `
    <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px; border-left: 4px solid ${
      item.status === 'CRITICAL' ? '#ef4444' : item.status === 'LOW' ? '#f59e0b' : '#10b981'
    };">
      <div style="display: flex; justify-content: space-between;">
        <strong>${item.item}</strong>
        <span style="color: ${
          item.status === 'CRITICAL' ? '#ef4444' : item.status === 'LOW' ? '#f59e0b' : '#10b981'
        };">${item.status}</span>
      </div>
      <div style="font-size: 0.9em; color: #d1d5db;">
        ${item.hours}h supply left<br>
        <small>${item.supplier}</small>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = stockHTML;
}

function updatePriceAlerts() {
  const container = document.getElementById('price-alerts');
  
  const alerts = [
    { item: 'Premium Brisket', threshold: '$8.00', current: '$8.50', alert: 'ABOVE' },
    { item: 'Pork Shoulder', threshold: '$6.00', current: '$6.25', alert: 'ABOVE' },
    { item: 'Chicken Wings', threshold: '$5.50', current: '$4.90', alert: 'BELOW' }
  ];
  
  const alertsHTML = alerts.map(alert => `
    <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px;">
      <div style="display: flex; justify-content: space-between;">
        <strong>${alert.item}</strong>
        <span style="color: ${alert.alert === 'ABOVE' ? '#ef4444' : '#10b981'};">
          ${alert.alert === 'ABOVE' ? '🔺' : '🔻'} ${alert.alert}
        </span>
      </div>
      <div style="font-size: 0.9em; color: #d1d5db;">
        Target: ${alert.threshold} | Current: ${alert.current}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = alertsHTML;
}

function updateProfitCalculator() {
  const container = document.getElementById('profit-calculator');
  
  const menuItems = [
    { name: 'Brisket Platter', cost: 8.50, price: 18.99, margin: 55.2 },
    { name: 'Rib Combo', cost: 12.30, price: 24.99, margin: 50.8 },
    { name: 'Pulled Pork Sandwich', cost: 4.25, price: 12.99, margin: 67.3 },
    { name: 'BBQ Catering (50 people)', cost: 287.50, price: 625.00, margin: 54.0 }
  ];
  
  const profitHTML = menuItems.map(item => `
    <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px;">
      <div style="font-weight: bold; margin-bottom: 4px;">${item.name}</div>
      <div style="display: flex; justify-content: space-between; font-size: 0.9em;">
        <span>Cost: $${item.cost}</span>
        <span>Price: $${item.price}</span>
        <span style="color: ${item.margin > 60 ? '#10b981' : item.margin > 50 ? '#f59e0b' : '#ef4444'};">
          ${item.margin.toFixed(1)}% margin
        </span>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = profitHTML;
}

function updateMenuOptimizer() {
  const container = document.getElementById('menu-optimizer');
  
  const optimizations = [
    { suggestion: 'Increase Pulled Pork price to $14.99', impact: '+$2.5K monthly revenue', confidence: '94%' },
    { suggestion: 'Add "Burnt Ends" at $16.99', impact: '+$1.8K monthly revenue', confidence: '87%' },
    { suggestion: 'Bundle sides for +$3 per order', impact: '+$3.2K monthly revenue', confidence: '91%' },
    { suggestion: 'Remove low-margin chicken wings', impact: 'Save $450/month in costs', confidence: '79%' }
  ];
  
  const optimizationHTML = optimizations.map(opt => `
    <div style="background: rgba(220, 38, 38, 0.2); padding: 8px; margin: 4px 0; border-radius: 6px;">
      <div style="font-weight: bold; margin-bottom: 4px;">💡 ${opt.suggestion}</div>
      <div style="font-size: 0.9em; color: #d1d5db;">
        ${opt.impact}<br>
        <span style="color: #10b981;">Confidence: ${opt.confidence}</span>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = optimizationHTML;
}

function updateRevenueForecast() {
  const container = document.getElementById('revenue-forecast');
  
  const forecast = [
    { month: 'Nov 2025', revenue: '$28,450', growth: '+12%', confidence: 'High' },
    { month: 'Dec 2025', revenue: '$34,200', growth: '+20%', confidence: 'High' },
    { month: 'Jan 2026', revenue: '$31,800', growth: '-7%', confidence: 'Medium' },
    { month: 'Feb 2026', revenue: '$26,900', growth: '-15%', confidence: 'Medium' }
  ];
  
  const forecastHTML = forecast.map(month => `
    <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px;">
      <div style="display: flex; justify-content: space-between;">
        <strong>${month.month}</strong>
        <span style="color: ${month.growth.includes('+') ? '#10b981' : '#ef4444'};">${month.growth}</span>
      </div>
      <div style="font-size: 0.9em; color: #d1d5db;">
        ${month.revenue} | Confidence: ${month.confidence}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = forecastHTML;
}

function updateCostWarnings() {
  const container = document.getElementById('cost-warnings');
  
  const warnings = [
    { type: 'CRITICAL', message: 'Meat costs up 15% this month', impact: '$340 extra cost', action: 'Switch supplier' },
    { type: 'WARNING', message: 'Propane usage 23% above normal', impact: '$78 overspend', action: 'Check equipment' },
    { type: 'INFO', message: 'Bulk discount opportunity', impact: '$156 potential savings', action: 'Increase order size' }
  ];
  
  const warningsHTML = warnings.map(warning => `
    <div style="background: rgba(255,255,255,0.1); padding: 8px; margin: 4px 0; border-radius: 6px; border-left: 4px solid ${
      warning.type === 'CRITICAL' ? '#ef4444' : warning.type === 'WARNING' ? '#f59e0b' : '#10b981'
    };">
      <div style="font-weight: bold; color: ${
        warning.type === 'CRITICAL' ? '#ef4444' : warning.type === 'WARNING' ? '#f59e0b' : '#10b981'
      };">
        ${warning.type === 'CRITICAL' ? '🚨' : warning.type === 'WARNING' ? '⚠️' : 'ℹ️'} ${warning.message}
      </div>
      <div style="font-size: 0.9em; color: #d1d5db; margin: 4px 0;">
        Impact: ${warning.impact}
      </div>
      <button onclick="takeAction('${warning.action}')" style="background: #10b981; color: white; border: none; border-radius: 4px; padding: 4px 8px; font-size: 11px;">
        ${warning.action}
      </button>
    </div>
  `).join('');
  
  container.innerHTML = warningsHTML;
}

function refreshSupplierPrices() {
  showNotification('🔄 Refreshing supplier prices...', 'info');
  
  setTimeout(() => {
    // Simulate price changes
    Object.keys(supplierDatabase).forEach(category => {
      supplierDatabase[category].forEach(supplier => {
        const change = (Math.random() - 0.5) * 0.5; // ±25 cent change
        supplier.price = Math.max(1, supplier.price + change);
        
        // Update trends
        if (change > 0.15) supplier.trend = 'up';
        else if (change < -0.15) supplier.trend = 'down';
        else supplier.trend = 'stable';
      });
    });
    
    updateSupplierComparison();
    showNotification('✅ Supplier prices updated! Found 3 new savings opportunities.', 'success');
    
    // Add to blockchain
    addToBlockchain('PRICE_UPDATE', { 
      timestamp: new Date().toISOString(),
      changedSuppliers: Object.keys(supplierDatabase).length
    });
  }, 1500);
}

function calculateBulkSavings() {
  const totalSavings = 89 + 67 + 34; // From bulk opportunities
  showNotification(`💰 Bulk optimization complete! Potential savings: $${totalSavings}/week or $${totalSavings * 52}/year`, 'success');
  
  // Show major savings alert
  const alertContainer = document.getElementById('major-savings-alert');
  const opportunityContainer = document.getElementById('savings-opportunity');
  
  opportunityContainer.innerHTML = `
    <p><strong>By optimizing your bulk orders, you could save $${totalSavings * 52} annually!</strong></p>
    <ul style="margin: 10px 0;">
      <li>Increase brisket orders to 50 lbs (save $4,628/year)</li>
      <li>Buy dry rub in 25 lb quantities (save $3,484/year)</li>
      <li>Order BBQ sauce in cases of 24 (save $1,768/year)</li>
    </ul>
    <button class="button" onclick="implementBulkStrategy()">Implement Strategy</button>
  `;
  
  alertContainer.style.display = 'block';
}

function implementBulkStrategy() {
  showNotification('🚀 Bulk purchasing strategy implemented! All future orders will use optimized quantities.', 'success');
  document.getElementById('major-savings-alert').style.display = 'none';
  
  // Add to blockchain
  addToBlockchain('BULK_STRATEGY', { 
    annualSavings: 9880,
    implementation: 'Automated bulk ordering enabled'
  });
}

function applyRecommendation(index) {
  const recommendations = [
    { title: 'Switch to BBQ Wholesale', savings: 78 },
    { title: 'Order Tuesday mornings', savings: 32 },
    { title: 'Increase spice order to 50lbs', savings: 156 },
    { title: 'Use chuck roast for pulled pork', savings: 89 }
  ];
  
  const rec = recommendations[index];
  showNotification(`✅ Applied: ${rec.title} - Weekly savings: $${rec.savings}`, 'success');
  
  // Add to blockchain
  addToBlockchain('RECOMMENDATION_APPLIED', rec);
}

function takeAction(action) {
  const actions = {
    'Switch supplier': 'Switched to lowest cost supplier for meat products',
    'Check equipment': 'Scheduled equipment maintenance inspection',
    'Increase order size': 'Updated order templates to bulk quantities'
  };
  
  showNotification(`✅ Action taken: ${actions[action] || action}`, 'success');
}

function calculateProfitMargins() {
  showNotification('📊 Calculating profit margins for all menu items...', 'info');
  
  setTimeout(() => {
    showNotification('✅ Profit analysis complete! Average margin: 57.3% - Above industry standard.', 'success');
    updateProfitCalculator();
  }, 1500);
}

function optimizeMenu() {
  showNotification('🎯 AI analyzing menu optimization opportunities...', 'info');
  
  setTimeout(() => {
    const monthlyIncrease = 2500 + 1800 + 3200 - 450;
    showNotification(`🚀 Menu optimization complete! Projected monthly revenue increase: $${monthlyIncrease}`, 'success');
    updateMenuOptimizer();
  }, 2000);
}

function generateForecast() {
  showNotification('🔮 Generating revenue forecast using AI predictive models...', 'info');
  
  setTimeout(() => {
    showNotification('📈 Revenue forecast generated! Holiday season shows 20% growth potential.', 'success');
    updateRevenueForecast();
  }, 1800);
}

function generateCostReport() {
  showNotification('📋 Generating comprehensive cost analysis report...', 'info');
  
  setTimeout(() => {
    const report = {
      totalSavings: costHistory.reduce((sum, week) => sum + week.savings, 0),
      yearlyProjection: costHistory.reduce((sum, week) => sum + week.savings, 0) * 13,
      topSavingCategory: 'Bulk purchasing (45% of savings)',
      efficiency: '18% cost reduction over 4 weeks'
    };
    
    showNotification(`📊 Cost report ready! Annual savings projection: $${report.yearlyProjection}. Download from Management page.`, 'success');
    
    // Add to blockchain
    addToBlockchain('COST_REPORT', report);
  }, 2500);
}

function checkForSavingsOpportunities() {
  // Auto-check for savings every 30 seconds
  setInterval(() => {
    const randomOpportunity = Math.random();
    
    if (randomOpportunity > 0.95) { // 5% chance
      const opportunities = [
        'New supplier offering 12% discount on meat products',
        'Bulk spice order opportunity: Save $156 this week',
        'Off-season pricing: Wood chips 25% off until Friday',
        'Flash sale: BBQ sauce supplier offering 30% discount'
      ];
      
      const opportunity = opportunities[Math.floor(Math.random() * opportunities.length)];
      showNotification(`💡 Savings Alert: ${opportunity}`, 'info');
      
      // Add to blockchain
      addToBlockchain('SAVINGS_OPPORTUNITY', { opportunity, timestamp: new Date().toISOString() });
    }
  }, 30000);
}
