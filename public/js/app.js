document.addEventListener('DOMContentLoaded', () => {
  // 1. Shop Filter Logic
  const filterPills = document.querySelectorAll('button[data-filter-type]');
  const productCards = document.querySelectorAll('.product-card'); // assuming products have this class
  
  if (filterPills.length > 0 && productCards.length > 0) {
    let activeCategories = new Set();
    let activeGenders = new Set();
    
    // "All Frames" button
    const allFramesBtn = document.querySelector('button[data-filter-all]');
    
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const type = pill.dataset.filterType; // 'category' or 'gender'
        const value = pill.dataset.filterValue;
        
        // Handle "All Frames" special case
        if (pill.hasAttribute('data-filter-all')) {
          activeCategories.clear();
          activeGenders.clear();
          updateFilterUI();
          applyFilters();
          return;
        }
        
        // Toggle active state in our sets
        if (type === 'category') {
          if (activeCategories.has(value)) {
            activeCategories.delete(value);
          } else {
            activeCategories.add(value);
          }
        } else if (type === 'gender') {
          if (activeGenders.has(value)) {
            activeGenders.delete(value);
          } else {
            activeGenders.add(value);
          }
        }
        
        updateFilterUI();
        applyFilters();
      });
    });
    
    function updateFilterUI() {
      // If nothing selected, "All Frames" is active
      const isAll = activeCategories.size === 0 && activeGenders.size === 0;
      
      if (allFramesBtn) {
        if (isAll) {
          allFramesBtn.classList.add('bg-primary', 'text-surface-white');
          allFramesBtn.classList.remove('bg-transparent', 'text-primary');
        } else {
          allFramesBtn.classList.remove('bg-primary', 'text-surface-white');
          allFramesBtn.classList.add('bg-transparent', 'text-primary');
        }
      }
      
      filterPills.forEach(pill => {
        if (pill.hasAttribute('data-filter-all')) return;
        
        const type = pill.dataset.filterType;
        const value = pill.dataset.filterValue;
        
        let isActive = false;
        if (type === 'category') isActive = activeCategories.has(value);
        if (type === 'gender') isActive = activeGenders.has(value);
        
        if (isActive) {
          pill.classList.add('bg-primary', 'text-surface-white');
          pill.classList.remove('bg-transparent', 'text-primary');
        } else {
          pill.classList.remove('bg-primary', 'text-surface-white');
          pill.classList.add('bg-transparent', 'text-primary');
        }
      });
    }
    
    function applyFilters() {
      const isAll = activeCategories.size === 0 && activeGenders.size === 0;
      
      productCards.forEach(card => {
        if (isAll) {
          card.style.display = '';
          return;
        }
        
        const cardCategory = card.dataset.category;
        const cardGender = card.dataset.gender; // can be 'unisex'
        
        let categoryMatch = activeCategories.size === 0 || activeCategories.has(cardCategory);
        
        // Gender logic: 'unisex' matches 'men' or 'women'. 
        // If 'kids' is active, unisex usually doesn't match unless specified.
        let genderMatch = activeGenders.size === 0;
        if (!genderMatch) {
          if (activeGenders.has(cardGender)) {
            genderMatch = true;
          } else if (cardGender === 'unisex' && (activeGenders.has('men') || activeGenders.has('women'))) {
            genderMatch = true;
          }
        }
        
        if (categoryMatch && genderMatch) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    }
  }

  // 2. Booking Form Submission
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    const dateInput = bookingForm.querySelector('input[name="date"]');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }
    
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(bookingForm);
      const data = Object.fromEntries(formData);
      
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;

      try {
        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await res.json();
        
        if (res.ok && (result.success !== false)) {
          document.getElementById('booking-success').classList.remove('hidden');
          document.getElementById('booking-error').classList.add('hidden');
          bookingForm.reset();
        } else {
          const errMsg = document.querySelector('#booking-error .error-msg');
          if (errMsg) errMsg.textContent = result.message || result.error || 'Failed to book.';
          document.getElementById('booking-error').classList.remove('hidden');
        }
      } catch (err) {
        console.error(err);
        const errMsg = document.querySelector('#booking-error .error-msg');
        if (errMsg) errMsg.textContent = 'Something went wrong. Please try again.';
        document.getElementById('booking-error').classList.remove('hidden');
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  // 3. Enquiry Form Submission
  const enquiryForm = document.getElementById('enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(enquiryForm);
      const data = Object.fromEntries(formData);

      // Client-side validation
      if (!data.name || !data.name.trim()) {
        showEnquiryError('Please enter your name.');
        return;
      }
      if (!data.phone || !data.phone.trim()) {
        showEnquiryError('Please enter your phone number.');
        return;
      }
      if (!data.email || !data.email.trim() || !data.email.includes('@')) {
        showEnquiryError('Please enter a valid email address.');
        return;
      }
      if (!data.message || !data.message.trim()) {
        showEnquiryError('Please tell us how we can help.');
        return;
      }

      if (!data.contact) {
        data.contact = `${data.phone.trim()} | ${data.email.trim()}`;
      }
      
      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      try {
        const res = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await res.json();
        
        if (res.ok && (result.success !== false)) {
          document.getElementById('enquiry-success').classList.remove('hidden');
          document.getElementById('enquiry-error').classList.add('hidden');
          enquiryForm.reset();
        } else {
          showEnquiryError(result.message || result.error || 'Failed to send enquiry.');
        }
      } catch (err) {
        console.error(err);
        showEnquiryError('Something went wrong. Please try again.');
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });

    function showEnquiryError(msg) {
      const errorContainer = document.getElementById('enquiry-error');
      const errMsg = document.querySelector('#enquiry-error .error-msg');
      if (errMsg) errMsg.textContent = msg;
      if (errorContainer) errorContainer.classList.remove('hidden');
      const successContainer = document.getElementById('enquiry-success');
      if (successContainer) successContainer.classList.add('hidden');
    }
  }

  // 4. FAQ Accordion Logic
  const detailsElements = document.querySelectorAll('details');
  detailsElements.forEach(targetDetail => {
    targetDetail.addEventListener('click', () => {
      detailsElements.forEach(detail => {
        if (detail !== targetDetail) {
          detail.removeAttribute('open');
        }
      });
    });
  });

  // 5. Product Detail Accordion Toggle
  window.toggleAccordion = function(id) {
    const content = document.getElementById(id);
    const icon = document.getElementById(id + '-icon');
    if (content) {
      content.classList.toggle('hidden');
      if (icon) {
        icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    }
  };

  // 6. Smooth Scroll
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.scrollTo;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
