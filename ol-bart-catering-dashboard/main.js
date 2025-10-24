// Interactive Checklists Module
function renderChecklists() {
  const checklistDiv = document.getElementById('checklist');
  if (!checklistDiv) return;
  // Example staff data
  let staff = [
    { name: 'Lilly', role: 'Lead Chef', shift: 'Morning', contact: 'lilly@email.com' },
    { name: 'Bart', role: 'Pitmaster', shift: 'All Day', contact: 'bart@email.com' },
    { name: 'Chene', role: 'Server', shift: 'Afternoon', contact: 'chene@email.com' }
  ];
  let filter = '';

  function renderTable() {
    const filtered = staff.filter(s =>
      s.name.toLowerCase().includes(filter) ||
      s.role.toLowerCase().includes(filter) ||
      s.shift.toLowerCase().includes(filter) ||
      s.contact.toLowerCase().includes(filter)
    );
    staffList.querySelector('tbody').innerHTML = filtered.map(s => `<tr><td>${s.name}</td><td>${s.role}</td><td>${s.shift}</td><td>${s.contact}</td></tr>`).join('');
  }

  staffList.innerHTML = `
    <input type="text" id="staff-search" class="search-bar" placeholder="Search staff...">
    <form id="add-staff-form" class="add-staff-form">
      <input type="text" name="name" placeholder="Name" required>
      <input type="text" name="role" placeholder="Role" required>
      <input type="text" name="shift" placeholder="Shift" required>
      <input type="email" name="contact" placeholder="Contact Email" required>
      <button type="submit">Add Staff</button>
    </form>
    <table class="staff-table">
      <thead>
        <tr><th>Name</th><th>Role</th><th>Shift</th><th>Contact</th></tr>
      </thead>
      <tbody></tbody>
    </table>
  `;
  renderTable();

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
    renderTable();
    form.reset();
  });

  // Search/filter interactivity
  const search = document.getElementById('staff-search');
  search.addEventListener('input', function() {
    filter = this.value.toLowerCase();
    renderTable();
  });
  `;
  // Initial render
  renderTable();

  // Checkbox interactivity
  checklistDiv.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', function() {
      const list = this.getAttribute('data-list');
      const idx = this.getAttribute('data-idx');
      checklists[list][idx].done = this.checked;
      renderChecklists();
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
        const list = this.parentElement.getAttribute('data-list');
        const fromIdx = parseInt(draggedItem.getAttribute('data-idx'));
        const toIdx = parseInt(this.getAttribute('data-idx'));
        const moved = checklists[list].splice(fromIdx, 1)[0];
        checklists[list].splice(toIdx, 0, moved);
        renderChecklists();
      }
      draggedItem = null;
    });
  });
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
// Favorites Panel
function renderFavorites() {
  const favoritesPanel = document.getElementById('favorites-panel');
  if (!favoritesPanel) return;
  // Example favorite modules
  const modules = [
    { id: 'event-tracking', name: 'Event Tracking', icon: '📊' },
    { id: 'staff-management', name: 'Staff Management', icon: '👥' },
    { id: 'checklists', name: 'Checklists', icon: '✅' },
    { id: 'calendar', name: 'Calendar', icon: '📅' },
    { id: 'ai-assistant', name: 'AI Assistant', icon: '🤖' }
  ];
  var favBtns = modules.map(function(m){ return '<button class="favorite-btn" data-target="' + m.id + '">' + m.icon + ' ' + m.name + '</button>'; }).join('');
  favoritesPanel.innerHTML =
    '<div class="favorites-list">' + favBtns + '</div>' +
    '<small>Click a favorite to jump to that module.</small>';
  favoritesPanel.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const target = document.getElementById(this.getAttribute('data-target'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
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
  const dashboardNavUl = document.querySelector('.dashboard-nav ul');
  function closeMobileNav() {
    dashboardNavUl.classList.remove('active');
    mobileNavToggleBtn.setAttribute('aria-label', 'Open navigation');
    mobileNavToggleBtn.textContent = '☰';
  }
  if (mobileNavToggleBtn && dashboardNavUl) {
    document.addEventListener('click', function(e) {
      if (dashboardNavUl.classList.contains('active') && !dashboardNavUl.contains(e.target) && e.target !== mobileNavToggleBtn) {
        closeMobileNav();
      }
    });
    document.addEventListener('keydown', function(e) {
      if (dashboardNavUl.classList.contains('active') && e.key === 'Escape') {
        closeMobileNav();
      }
    });
  }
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
    onboardingPopup.style.display = 'block';
    onboardingPopup.querySelector('h2').textContent = steps[step].title;
    onboardingPopup.querySelector('p').textContent = steps[step].text;
    onboardingNext.style.display = step < steps.length - 1 ? 'inline-block' : 'none';
  }
  if (onboardingPopup && onboardingNext && onboardingClose) {
    // Show onboarding only for first-time users (simple localStorage check)
    if (!localStorage.getItem('onboarded')) {
      showOnboarding(onboardingStep);
    }
    onboardingNext.addEventListener('click', () => {
      onboardingStep++;
      showOnboarding(onboardingStep);
    });
    onboardingClose.addEventListener('click', () => {
      onboardingPopup.style.display = 'none';
      localStorage.setItem('onboarded', 'true');
    });
  }


// AI Assistant Panel
function renderAI() {
  const aiPanel = document.getElementById('ai-panel');
  if (!aiPanel) return;
  aiPanel.innerHTML = [
    '<form id="ai-form" class="ai-form">',
    '  <input type="text" name="query" placeholder="Ask the AI..." required>',
    '  <button type="submit">Send</button>',
    '</form>',
    '<div class="ai-response"></div>',
    '<small>Get menu ideas, troubleshooting, and quick help. Full AI integration coming soon.</small>'
  ].join('');
  const form = document.getElementById('ai-form');
  const responseDiv = aiPanel.querySelector('.ai-response');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const query = form.query.value.trim();
    if (query) {
  responseDiv.innerHTML = '<em>AI response to: "' + query + '" (feature coming soon)</em>';
      form.reset();
    }
  });
}
  // Enhanced theme toggle logic
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.querySelector('.theme-label');
  function updateThemeButton() {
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
  themeToggle && themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    updateThemeButton();
  });
  updateThemeButton();

// High-contrast mode toggle logic
const contrastToggle = document.getElementById('contrast-toggle');
const contrastLabel = document.querySelector('.contrast-label');
function updateContrastButton() {
  if (document.body.classList.contains('high-contrast')) {
    contrastToggle.classList.add('active');
    contrastLabel.textContent = 'Contrast On';
  } else {
    contrastToggle.classList.remove('active');
    contrastLabel.textContent = 'High Contrast';
  }
}
contrastToggle && contrastToggle.addEventListener('click', function() {
  document.body.classList.toggle('high-contrast');
  updateContrastButton();
});
updateContrastButton();

// Global quick search bar logic
const globalSearch = document.getElementById('global-search');
globalSearch && globalSearch.addEventListener('input', function() {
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
});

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
