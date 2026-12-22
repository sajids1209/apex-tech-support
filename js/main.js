/**
 * Apex Tech Support — Interactive Script Engine
 * High Performance, Zero Dependencies, Netlify Forms Integrated
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initDiagnosticTriage();
  initServiceFilters();
  initPricingAndEstimator();
  initFaqAccordion();
  initBookingModal();
  initDynamicDates();
});

/* ==========================================================================
   1. Theme Toggle (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (!themeToggleBtn) return;

  const storedTheme = localStorage.getItem('apex_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');

  setTheme(initialTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('apex_theme', theme);
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.innerHTML = theme === 'dark' 
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }
}

/* ==========================================================================
   2. Header Scroll & Mobile Navigation
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   3. Quick Diagnostic Triage Tool
   ========================================================================== */
const diagnosticDatabase = {
  'slow': {
    title: 'System Optimization & Deep Speedup',
    service: 'remote',
    price: '$49 – $89',
    desc: 'Sluggish performance can be caused by unwanted bloatware, background processes, startup bottlenecks, low memory, or corrupted system files. We isolate and fix the root cause.'
  },
  'os_repair': {
    title: 'System Error & Blue Screen Repair',
    service: 'remote',
    price: '$69 – $99',
    desc: 'System crashes, blue screens, and freezes can be triggered by any number of issues—such as driver conflicts, corrupted OS files, failing updates, or hardware errors. We perform deep diagnostics to isolate the exact cause.'
  },
  'ssd': {
    title: 'High-Speed SSD Storage Upgrade',
    service: 'hardware',
    price: '$99 – $149 + parts',
    desc: 'Out of storage errors and drive slowdowns are typically caused by full or aging mechanical hard drives. We upgrade to high-speed NVMe/SATA SSDs with complete data cloning.'
  },
  'power': {
    title: 'Lenovo Battery Replacement & Power Test',
    service: 'hardware',
    price: '$89 – $129 + parts',
    desc: 'Battery drain, charging failures, or sudden shutdowns can stem from worn battery cells, power circuitry, or thermal throttling. We test components and replace Lenovo batteries.'
  },
  'network': {
    title: 'Wi-Fi & Shared Printer Setup',
    service: 'business',
    price: '$99 – $149',
    desc: 'Dropped connections, slow speeds, or printer sharing failures can result from router misconfigurations, driver errors, or IP conflicts. We diagnose and reconfigure your setup.'
  }
};

function initDiagnosticTriage() {
  const deviceChips = document.querySelectorAll('.diag-chip');
  const issueButtons = document.querySelectorAll('.diag-issue-btn');
  const resultBox = document.getElementById('diagResultBox');
  const resultTitle = document.getElementById('diagResultTitle');
  const resultPrice = document.getElementById('diagResultPrice');
  const resultDesc = document.getElementById('diagResultDesc');
  const bookDiagBtn = document.getElementById('bookDiagBtn');

  let selectedDevice = 'Windows PC';
  let selectedIssue = null;

  function updateDeviceAvailability() {
    const powerBtn = document.querySelector('.diag-issue-btn[data-issue="power"]');
    const isLenovoSupported = (selectedDevice === 'Windows PC');

    if (powerBtn) {
      if (isLenovoSupported) {
        powerBtn.style.display = 'flex';
      } else {
        powerBtn.style.display = 'none';
        if (selectedIssue === 'power') {
          selectedIssue = null;
          powerBtn.classList.remove('active');
          if (resultBox) resultBox.classList.remove('show');
        }
      }
    }
  }

  deviceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      deviceChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedDevice = chip.dataset.device || 'Windows PC';
      updateDeviceAvailability();
      updateDiagnostic();
    });
  });

  issueButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      issueButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedIssue = btn.dataset.issue;
      updateDiagnostic();
    });
  });

  function updateDiagnostic() {
    if (!selectedIssue) return;
    const data = diagnosticDatabase[selectedIssue];
    if (!data) return;

    if (resultTitle) resultTitle.textContent = data.title;
    if (resultPrice) resultPrice.textContent = data.price;
    if (resultDesc) resultDesc.textContent = data.desc;
    if (resultBox) resultBox.classList.add('show');
  }

  if (bookDiagBtn) {
    bookDiagBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const issueKey = selectedIssue || 'slow';
      const data = diagnosticDatabase[issueKey] || diagnosticDatabase['slow'];
      
      // Pass clean issue title without device prefix
      openBookingModalWithService(data.service, data.title);

      // Pre-select matching device in the dropdown
      const deviceSelect = document.getElementById('modalDeviceType');
      if (deviceSelect) {
        if (selectedDevice === 'Apple Mac') {
          deviceSelect.value = 'Apple MacBook / iMac';
        } else if (selectedDevice === 'Server / Network') {
          deviceSelect.value = 'Small Business Workstation';
        } else {
          deviceSelect.value = 'Windows 11 Laptop/Desktop';
        }
      }
    });
  }

  updateDeviceAvailability();
}

/* ==========================================================================
   4. Service Catalog Filter Tabs
   ========================================================================== */
function initServiceFilters() {
  const filterBtns = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      serviceCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. Interactive Custom Cost Estimator
   ========================================================================== */
function initPricingAndEstimator() {
  // Live Cost Estimator
  const estDevice = document.getElementById('estDevice');
  const estService = document.getElementById('estService');
  const estSpeed = document.getElementById('estSpeed');
  const estOutputPrice = document.getElementById('estOutputPrice');
  const estOutputTime = document.getElementById('estOutputTime');

  function updateEstimatorServiceOptions() {
    if (!estDevice || !estService) return;
    const lenovoOpt = estService.querySelector('option[value="lenovo_battery"]');
    if (!lenovoOpt) return;

    const isMacOrServer = (estDevice.value === 'mac' || estDevice.value === 'server');
    if (isMacOrServer) {
      lenovoOpt.disabled = true;
      lenovoOpt.hidden = true;
      if (estService.value === 'lenovo_battery') {
        estService.value = 'tuneup';
      }
    } else {
      lenovoOpt.disabled = false;
      lenovoOpt.hidden = false;
    }
  }

  function calculateEstimate() {
    if (!estDevice || !estService || !estSpeed || !estOutputPrice || !estOutputTime) return;

    let base = 49;
    let turnaround = 'Standard (Within 24 Hours)';

    // Service pricing
    const sVal = estService.value;
    if (sVal === 'tuneup') { base = 49; turnaround = 'Approx. 45-60 mins'; }
    else if (sVal === 'os_reinstall') { base = 99; turnaround = 'Same Day / 3 hours'; }
    else if (sVal === 'ssd_upgrade') { base = 129; turnaround = '24 hours'; }
    else if (sVal === 'lenovo_battery') { base = 119; turnaround = '1-2 business days'; }
    else if (sVal === 'data_recovery') { base = 149; turnaround = '1-2 business days'; }
    else if (sVal === 'business_audit') { base = 149; turnaround = 'Scheduled 2-hour session'; }

    // Device multiplier
    const dVal = estDevice.value;
    if (dVal === 'mac') base += 20;
    else if (dVal === 'server') base += 50;
    else if (dVal === 'custom_pc') base += 30;

    // Speed
    const spVal = estSpeed.value;
    if (spVal === 'rush') {
      base += 100;
      turnaround = '⚡ Priority Rush (Same Day Priority Dispatch)';
    }

    estOutputPrice.textContent = `$${base}`;
    estOutputTime.textContent = `Estimated completion: ${turnaround}`;
  }

  estDevice?.addEventListener('change', () => {
    updateEstimatorServiceOptions();
    calculateEstimate();
  });
  estService?.addEventListener('change', calculateEstimate);
  estSpeed?.addEventListener('change', calculateEstimate);

  const bookEstBtn = document.getElementById('bookEstBtn');
  if (bookEstBtn) {
    bookEstBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const sVal = estService ? estService.value : 'tuneup';
      const sText = estService ? estService.options[estService.selectedIndex].text.split('(')[0].trim() : 'Custom Setup';
      const estPrice = estOutputPrice ? estOutputPrice.textContent.trim() : '';
      const isRush = estSpeed && estSpeed.value === 'rush';
      const estimateSummary = `${sText}${isRush ? ' — Priority Rush' : ''}${estPrice ? ` (Est. ${estPrice})` : ''}`;

      let category = 'remote';
      if (sVal === 'ssd_upgrade' || sVal === 'lenovo_battery') {
        category = 'hardware';
      } else if (sVal === 'business_audit') {
        category = 'business';
      }

      openBookingModalWithService(category, estimateSummary);

      const deviceSelect = document.getElementById('modalDeviceType');
      if (deviceSelect && estDevice) {
        if (estDevice.value === 'mac') deviceSelect.value = 'Apple MacBook / iMac';
        else if (estDevice.value === 'server') deviceSelect.value = 'Small Business Workstation';
        else if (estDevice.value === 'custom_pc') deviceSelect.value = 'Custom Gaming PC';
        else deviceSelect.value = 'Windows 11 Laptop/Desktop';
      }
    });
  }

  updateEstimatorServiceOptions();
  calculateEstimate();
}

/* ==========================================================================
   6. FAQ Accordion & Live Search
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  const faqSearch = document.getElementById('faqSearchInput');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    btn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(term)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

/* ==========================================================================
   7. Interactive Multi-Step Booking Modal (Netlify Forms Powered)
   ========================================================================== */
let currentStep = 1;
const totalSteps = 4;
let originalModalBodyHtml = '';

function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const openButtons = document.querySelectorAll('.trigger-booking-modal');
  const closeBtn = document.getElementById('closeModalBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  const prevBtn = document.getElementById('modalPrevBtn');
  const bookingForm = document.getElementById('apexBookingForm');
  const modalBody = document.querySelector('.modal-body');

  initDynamicDates();

  if (modalBody && !originalModalBodyHtml) {
    originalModalBodyHtml = modalBody.innerHTML;
  }

  // Trigger buttons
  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const servicePreset = btn.dataset.service || '';
      const planDetails = btn.dataset.plan || '';
      const startStep = btn.dataset.startStep ? parseInt(btn.dataset.startStep, 10) : 1;
      openBookingModalWithService(servicePreset, planDetails, startStep);
    });
  });

  closeBtn?.addEventListener('click', closeBookingModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeBookingModal();
  });

  // Modal Step Selection cards — clicking a category automatically selects and advances to Step 2
  document.querySelectorAll('.modal-option-card').forEach(card => {
    card.addEventListener('click', () => {
      const parent = card.parentElement;
      parent.querySelectorAll('.modal-option-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const chosenService = card.dataset.service || 'remote';
      updateStep2Context(chosenService);

      // Instantly advance to Step 2
      currentStep = 2;
      updateModalStepView();
    });
  });

  // Time Slot Selection & Smart Date Synchronization
  document.querySelectorAll('.time-slot-btn').forEach(slot => {
    slot.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.time-slot-btn').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      const timeInput = document.getElementById('selectedTimeSlot');
      const timeVal = slot.dataset.time || slot.textContent;
      if (timeInput) timeInput.value = timeVal;

      // Smart Date Synchronization
      const isWeekendSlot = timeVal.includes('Sat/Sun') || timeVal.includes('Weekend');
      const isWeekdaySlot = timeVal.includes('Evening') || timeVal.includes('Lunch') || timeVal.includes('Morning');
      const dateInput = document.getElementById('modalApptDate');

      if (dateInput && dateInput.value) {
        let d = parseDateParts(dateInput.value);
        const dayOfWeek = d.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
        let dateChanged = false;

        if (isWeekendSlot && dayOfWeek >= 1 && dayOfWeek <= 5) {
          // Mon-Fri: Advance to the upcoming Saturday
          const daysToAdd = 6 - dayOfWeek;
          d.setDate(d.getDate() + daysToAdd);
          dateInput.value = formatDateString(d);
          dateChanged = true;
        } else if (isWeekdaySlot && (dayOfWeek === 0 || dayOfWeek === 6)) {
          // Sat or Sun: Advance to the upcoming Monday
          const daysToAdd = dayOfWeek === 6 ? 2 : 1;
          d.setDate(d.getDate() + daysToAdd);
          dateInput.value = formatDateString(d);
          dateChanged = true;
        }

        updateDayOfWeekBadge(dateInput.value);
        if (dateChanged) {
          const displayDate = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
          showToast(`Date automatically adjusted to ${displayDate}`, 'info');
        }
      }
    });
  });

  // Navigation between steps
  nextBtn?.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        currentStep++;
        updateModalStepView();
      } else {
        // Submit Netlify Form
        submitBookingForm();
      }
    }
  });

  prevBtn?.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateModalStepView();
    }
  });

  // Handle form submit direct
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBookingForm();
  });
}

function updateStep2Context(serviceType) {
  const subtitle = document.querySelector('.modal-step-pane[data-step="2"] .step-pane-subtitle');
  if (!subtitle) return;

  if (serviceType === 'hardware') {
    subtitle.textContent = 'Specify your laptop/desktop model and the upgrade or repair needed for drop-off.';
  } else if (serviceType === 'business') {
    subtitle.textContent = 'Provide your company workstation details & IT support requirements.';
  } else {
    subtitle.textContent = 'Help us prepare the right diagnostic tools for your machine.';
  }
}

function openBookingModalWithService(serviceType, details, startAtStep = 1) {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  const modalBody = modal.querySelector('.modal-body');
  const modalFooter = modal.querySelector('.modal-footer');
  const modalProgressBar = modal.querySelector('.modal-progress-bar');

  // If success screen was previously displayed, restore original form view
  if (modalBody && originalModalBodyHtml && modalBody.innerHTML !== originalModalBodyHtml) {
    modalBody.innerHTML = originalModalBodyHtml;
    // Re-bind option card and slot listeners
    modal.querySelectorAll('.modal-option-card').forEach(card => {
      card.addEventListener('click', () => {
        const parent = card.parentElement;
        parent.querySelectorAll('.modal-option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        const chosenService = card.dataset.service || 'remote';
        updateStep2Context(chosenService);
        currentStep = 2;
        updateModalStepView();
      });
    });
    modal.querySelectorAll('.time-slot-btn').forEach(slot => {
      slot.addEventListener('click', (e) => {
        e.preventDefault();
        modal.querySelectorAll('.time-slot-btn').forEach(s => s.classList.remove('selected'));
        slot.classList.add('selected');
        const timeInput = document.getElementById('selectedTimeSlot');
        const timeVal = slot.dataset.time || slot.textContent;
        if (timeInput) timeInput.value = timeVal;

        // Smart Date Synchronization
        const isWeekendSlot = timeVal.includes('Sat/Sun') || timeVal.includes('Weekend');
        const isWeekdaySlot = timeVal.includes('Evening') || timeVal.includes('Lunch') || timeVal.includes('Morning');
        const dateInput = document.getElementById('modalApptDate');

        if (dateInput && dateInput.value) {
          let d = parseDateParts(dateInput.value);
          const dayOfWeek = d.getDay();
          let dateChanged = false;

          if (isWeekendSlot && dayOfWeek >= 1 && dayOfWeek <= 5) {
            const daysToAdd = 6 - dayOfWeek;
            d.setDate(d.getDate() + daysToAdd);
            dateInput.value = formatDateString(d);
            dateChanged = true;
          } else if (isWeekdaySlot && (dayOfWeek === 0 || dayOfWeek === 6)) {
            const daysToAdd = dayOfWeek === 6 ? 2 : 1;
            d.setDate(d.getDate() + daysToAdd);
            dateInput.value = formatDateString(d);
            dateChanged = true;
          }

          updateDayOfWeekBadge(dateInput.value);
          if (dateChanged) {
            const displayDate = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
            showToast(`Date automatically adjusted to ${displayDate}`, 'info');
          }
        }
      });
    });
  }

  // Ensure default date is set to today and past dates disabled
  initDynamicDates();

  if (modalProgressBar) modalProgressBar.style.display = 'flex';
  if (modalFooter) modalFooter.style.display = 'flex';

  const nextBtn = document.getElementById('modalNextBtn');
  if (nextBtn) nextBtn.disabled = false;

  const selectedPlanInput = document.getElementById('selectedPlanInput');
  if (selectedPlanInput) {
    selectedPlanInput.value = details || '';
  }

  if (serviceType) {
    const card = modal.querySelector(`.modal-option-card[data-service="${serviceType}"]`);
    if (card) {
      modal.querySelectorAll('.modal-option-card[data-group="service"]').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    }
    updateStep2Context(serviceType);
  }

  if (details) {
    const descField = document.getElementById('modalIssueDesc');
    if (descField) {
      descField.value = details;
    }
  }

  // Only start at Step 2 if explicitly requested (e.g. from Pricing Tier Cards)
  currentStep = (startAtStep === 2) ? 2 : 1;

  updateModalStepView();

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function updateModalStepView() {
  // Update step panes
  document.querySelectorAll('.modal-step-pane').forEach((pane, idx) => {
    pane.classList.toggle('active', idx + 1 === currentStep);
  });

  // Update progress indicators
  document.querySelectorAll('.step-indicator').forEach((ind, idx) => {
    ind.classList.toggle('active', idx + 1 === currentStep);
    ind.classList.toggle('completed', idx + 1 < currentStep);
  });

  // Update buttons
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');

  if (prevBtn) prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-flex';
  if (nextBtn) {
    nextBtn.textContent = currentStep === totalSteps ? 'Submit Availability Request' : 'Continue →';
  }
}

function validateStep(step) {
  if (step === 1) {
    const selectedService = document.querySelector('input[name="service_type"]:checked');
    if (!selectedService) {
      showToast('Please select a service option to proceed.', 'warning');
      return false;
    }
  } else if (step === 2) {
    const device = document.getElementById('modalDeviceType');
    const issueDesc = document.getElementById('modalIssueDesc');

    if (device && !device.value) {
      showToast('Please select your device type.', 'warning');
      return false;
    }
    if (!issueDesc || !issueDesc.value.trim()) {
      showToast('Please describe the problem or symptoms before continuing.', 'warning');
      issueDesc?.focus();
      return false;
    }
  } else if (step === 3) {
    const date = document.getElementById('modalApptDate');
    const time = document.getElementById('selectedTimeSlot');
    if (!date?.value) {
      showToast('Please select a preferred date.', 'warning');
      return false;
    }
    if (!time?.value) {
      showToast('Please select an availability window.', 'warning');
      return false;
    }
  } else if (step === 4) {
    const name = document.getElementById('clientName');
    const email = document.getElementById('clientEmail');
    const phone = document.getElementById('clientPhone');

    if (!name?.value.trim()) {
      showToast('Please enter your full name.', 'warning');
      return false;
    }
    if (!email?.value.trim() || !email.value.includes('@')) {
      showToast('Please enter a valid email address.', 'warning');
      return false;
    }
    if (!phone?.value.trim()) {
      showToast('Please enter your phone number.', 'warning');
      return false;
    }
  }
  return true;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function submitBookingForm() {
  const form = document.getElementById('apexBookingForm');
  if (!form) return;

  const submitBtn = document.getElementById('modalNextBtn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Request...';
  }

  const refCode = 'APX-' + Math.floor(100000 + Math.random() * 900000);
  const refInput = document.getElementById('referenceCodeInput');
  if (refInput) refInput.value = refCode;

  const formData = new FormData(form);
  const isLocalPreview = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  // Encode for Netlify Form handling
  fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(formData).toString()
  })
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    renderSuccessScreen(formData, refCode);
  })
  .catch((err) => {
    console.warn('Form submission notice:', err);
    if (isLocalPreview) {
      // Allow testing the confirmation screen on local static server
      renderSuccessScreen(formData, refCode);
      return;
    }
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Availability Request';
    }
    showToast('Could not submit your request. Please check your connection and try again.', 'warning');
  });
}

function renderSuccessScreen(formData, refCode) {
  const modalBody = document.querySelector('.modal-body');
  const modalFooter = document.querySelector('.modal-footer');
  const modalProgressBar = document.querySelector('.modal-progress-bar');
  const safeRefCode = escapeHtml(refCode || ('APX-' + Math.floor(100000 + Math.random() * 900000)));

  const clientName = escapeHtml(formData.get('name') || 'Valued Client');
  const clientEmail = escapeHtml(formData.get('email') || '');
  const clientPhone = escapeHtml(formData.get('phone') || '');
  const date = escapeHtml(formData.get('appointment_date') || 'Selected Date');
  const time = escapeHtml(formData.get('time_slot') || 'Selected Window');
  const service = escapeHtml(formData.get('service_type') || 'Tech Support');

  if (modalProgressBar) modalProgressBar.style.display = 'none';
  if (modalFooter) modalFooter.style.display = 'none';

  if (modalBody) {
    modalBody.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem;">
        <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(14, 165, 233, 0.15); border: 2px solid var(--cyan-400); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto; color: var(--cyan-400);">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem;">Appointment Request Received!</h3>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
          Thank you, <strong>${clientName}</strong>. We received your requested availability window for <strong>${service.toUpperCase()}</strong>.
        </p>

        <div style="background: var(--bg-card); border: 1px solid var(--border-card); border-radius: var(--radius-lg); padding: 1.5rem; text-align: left; margin-bottom: 1.5rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.5rem;">
            <span style="color: var(--text-muted); font-size: 0.85rem;">Reference Code</span>
            <span style="font-family: var(--font-mono); font-weight: 700; color: var(--cyan-400);">${safeRefCode}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.5rem;">
            <span style="color: var(--text-muted); font-size: 0.85rem;">Status</span>
            <span style="font-weight: 700; color: var(--amber-400); font-size: 0.85rem;">⏳ Pending Review</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.5rem;">
            <span style="color: var(--text-muted); font-size: 0.85rem;">Service</span>
            <span style="font-weight: 600;">${service.toUpperCase()}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted); font-size: 0.85rem;">Requested Window</span>
            <span style="font-weight: 600;">${date} • ${time}</span>
          </div>
        </div>

        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.75rem; line-height: 1.6;">
          We are reviewing our schedule and will text/email you at <strong>${clientEmail}</strong> or <strong>${clientPhone}</strong> within 1–2 hours to confirm your exact appointment time.
        </p>

        <div style="display: flex; justify-content: center; gap: 1rem;">
          <button type="button" class="btn btn-primary btn-sm" onclick="closeBookingModal()">
            Done
          </button>
        </div>
      </div>
    `;
  }
}

window.downloadCalendarInvite = function(service, date, time) {
  const icsData = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Apex Tech Support//EN
BEGIN:VEVENT
SUMMARY:Apex Tech Support — ${service}
DESCRIPTION:Your tech support session with Apex Tech Support. Technician will connect via secure 256-bit remote portal.
DTSTART:${new Date().toISOString().replace(/-|:|\.\d\d\d/g, "")}
DURATION:PT1H
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'Apex_Support_Appointment.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Calendar invite downloaded.', 'success');
};

/* ==========================================================================
   8. Dynamic Dates for Scheduler & Day Helper
   ========================================================================== */
function parseDateParts(dateStr) {
  if (!dateStr) return new Date();
  const parts = dateStr.split('-');
  if (parts.length !== 3) return new Date();
  const [yyyy, mm, dd] = parts.map(Number);
  return new Date(yyyy, mm - 1, dd, 12, 0, 0);
}

function formatDateString(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function updateDayOfWeekBadge(dateStr) {
  const badge = document.getElementById('modalDayOfWeekBadge');
  if (!badge || !dateStr) return;
  const d = parseDateParts(dateStr);
  const options = { weekday: 'long', month: 'short', day: 'numeric' };
  badge.textContent = d.toLocaleDateString('en-US', options);
}

function initDynamicDates() {
  const dateInput = document.getElementById('modalApptDate');
  if (!dateInput) return;

  const today = new Date();
  const todayStr = formatDateString(today);

  dateInput.min = todayStr;
  if (!dateInput.value) {
    dateInput.value = todayStr;
  }

  updateDayOfWeekBadge(dateInput.value);

  // Sync time slot when user manually changes date on calendar
  if (!dateInput.dataset.hasChangeListener) {
    dateInput.dataset.hasChangeListener = 'true';
    
    dateInput.addEventListener('change', () => {
      if (!dateInput.value) return;
      const d = parseDateParts(dateInput.value);
      const dayOfWeek = d.getDay();
      updateDayOfWeekBadge(dateInput.value);

      const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
      const currentSlotInput = document.getElementById('selectedTimeSlot');
      const currentSlotVal = currentSlotInput ? currentSlotInput.value : '';

      if (isWeekend && (currentSlotVal.includes('Evening') || currentSlotVal.includes('Lunch') || currentSlotVal.includes('Morning'))) {
        const weekendBtn = document.querySelector('.time-slot-btn[data-time*="Sat/Sun Morning"]') || document.querySelector('.time-slot-btn[data-time*="Weekend"]');
        if (weekendBtn) {
          document.querySelectorAll('.time-slot-btn').forEach(s => s.classList.remove('selected'));
          weekendBtn.classList.add('selected');
          if (currentSlotInput) currentSlotInput.value = weekendBtn.dataset.time || weekendBtn.textContent;
        }
      } else if (!isWeekend && (currentSlotVal.includes('Sat/Sun') || currentSlotVal.includes('Weekend'))) {
        const eveningBtn = document.querySelector('.time-slot-btn[data-time*="Evening"]');
        if (eveningBtn) {
          document.querySelectorAll('.time-slot-btn').forEach(s => s.classList.remove('selected'));
          eveningBtn.classList.add('selected');
          if (currentSlotInput) currentSlotInput.value = eveningBtn.dataset.time || eveningBtn.textContent;
        }
      }
    });
  }

  // Open visual calendar popup when clicking anywhere on the date input
  if (!dateInput.dataset.hasPickerListener) {
    dateInput.dataset.hasPickerListener = 'true';
    dateInput.addEventListener('click', () => {
      try {
        if (typeof dateInput.showPicker === 'function') {
          dateInput.showPicker();
        }
      } catch (err) {}
    });
    dateInput.addEventListener('focus', () => {
      try {
        if (typeof dateInput.showPicker === 'function') {
          dateInput.showPicker();
        }
      } catch (err) {}
    });
  }
}

/* ==========================================================================
   9. Lightweight Toast Notification Helper
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  const icon = type === 'warning' 
    ? '⚠️' 
    : type === 'success' 
    ? '✅' 
    : 'ℹ️';

  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
