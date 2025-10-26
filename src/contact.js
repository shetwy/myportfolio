// contact.js - sends contact form using EmailJS

(function () {
  // Read EmailJS config from data attributes on the form so it's easy to change in HTML
  var form = document.getElementById('contact-form');
  if (!form) return;

  // Updated EmailJS credentials
  var EMAILJS_USER_ID = "fdV1XywSXLRQXXu5o"; // Correct Public Key
  var EMAILJS_SERVICE_ID = "service_vygw87w"; // Correct Service ID
  var EMAILJS_TEMPLATE_ID = "template_c4iv8qf"; // Correct Template ID

  if (window.emailjs) {
    // try to initialize if key provided
    if (EMAILJS_USER_ID) {
      try { emailjs.init(EMAILJS_USER_ID); console.debug('EmailJS initialized with Public Key'); } catch (e) { console.warn('EmailJS init failed', e); }
    }
  } else {
    console.warn('EmailJS SDK not found. Make sure the @emailjs/browser script is loaded.');
  }
  var alertBox = document.getElementById('contact-alert');

  function showAlert(message, success) {
    alertBox.hidden = false;
    alertBox.textContent = message;
    alertBox.classList.remove('success', 'error');
    alertBox.classList.add(success ? 'success' : 'error');
    // hide after 6s
    setTimeout(function () {
      alertBox.hidden = true;
    }, 6000);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var submitBtn = document.getElementById('c-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    var templateParams = {
      from_name: document.getElementById('c-name').value,
      reply_to: document.getElementById('c-email').value,
      subject: document.getElementById('c-subject').value,
      message: document.getElementById('c-message').value
    };

    // Basic client-side validation
    if (!templateParams.from_name || !templateParams.reply_to || !templateParams.message) {
      showAlert('Please fill all required fields (name, email, message).', false);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      showAlert('Contact is not configured. Please set EmailJS service/template IDs.', false);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      return;
    }

    // Detect placeholder values commonly left in HTML (e.g., YOUR_EMAILJS_PUBLIC_KEY)
    function isPlaceholder(v) {
      return !v || /^\s*YOUR[_-]/i.test(v) || /your_/i.test(v);
    }

    // If placeholders detected, try to load saved credentials from localStorage or prompt the user.
    if (isPlaceholder(EMAILJS_USER_ID) || isPlaceholder(EMAILJS_SERVICE_ID) || isPlaceholder(EMAILJS_TEMPLATE_ID)) {
      var savedUser = localStorage.getItem('emailjs_user') || '';
      var savedService = localStorage.getItem('emailjs_service') || '';
      var savedTemplate = localStorage.getItem('emailjs_template') || '';

      if (!isPlaceholder(savedUser) && !isPlaceholder(savedService) && !isPlaceholder(savedTemplate)) {
        EMAILJS_USER_ID = savedUser;
        EMAILJS_SERVICE_ID = savedService;
        EMAILJS_TEMPLATE_ID = savedTemplate;
        console.info('Loaded EmailJS credentials from localStorage for testing.');
        try { if (window.emailjs && EMAILJS_USER_ID) emailjs.init(EMAILJS_USER_ID); } catch (e) { console.warn('EmailJS init failed after loading saved keys', e); }
      } else {
        // Offer an inline prompt so the developer can test without editing files
        var goSet = confirm('Contact form values look like placeholders. Would you like to paste EmailJS credentials now for testing (stored in this browser only)?');
        if (goSet) {
          var inUser = window.prompt('qyPCdt9OrYg9RYePY)', '');
          var inService = window.prompt('service_xxx)', '');
          var inTemplate = window.prompt('template_yyy)', '');
          if (inUser && inService && inTemplate) {
            // save for this browser session (localStorage)
            try {
              localStorage.setItem('emailjs_user', inUser);
              localStorage.setItem('emailjs_service', inService);
              localStorage.setItem('emailjs_template', inTemplate);
            } catch (e) { console.warn('Could not save EmailJS keys to localStorage', e); }
            EMAILJS_USER_ID = inUser;
            EMAILJS_SERVICE_ID = inService;
            EMAILJS_TEMPLATE_ID = inTemplate;
            try { if (window.emailjs && EMAILJS_USER_ID) emailjs.init(EMAILJS_USER_ID); } catch (e) { console.warn('EmailJS init failed after prompt', e); }
          } else {
            showAlert('Contact form not configured. Paste EmailJS credentials into the form or allow setting them via prompt.', false);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            return;
          }
        } else {
          showAlert('Contact form not configured. Replace the EmailJS placeholders in the form data attributes (see README or contact setup instructions).', false);
          console.warn('EmailJS config placeholders detected', { EMAILJS_USER_ID, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID });
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
          return;
        }
      }
    }

    if (!window.emailjs) {
      showAlert('EmailJS SDK not loaded. Please try again later.', false);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      return;
    }
    // If emailjs.init was not called with a public key, send accepts a 4th argument (public key)
    var sendPromise;
    try {
      console.debug('EmailJS config', { EMAILJS_USER_ID, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID });
      if (!EMAILJS_USER_ID) {
        console.warn('No public key provided via data-emailjs-user');
      }

      // Use the modern SDK signature: init(publicKey) then send(serviceID, templateID, templateParams)
      sendPromise = emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
    } catch (err) {
      console.error('EmailJS send threw', err);
      showAlert('Unexpected error while sending. See console for details.', false);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      return;
    }

    sendPromise.then(function (response) {
      console.info('EmailJS response', response);
      showAlert('Message sent — thank you!', true);
      form.reset();
    }, function (error) {
      console.error('EmailJS error', error);
      // EmailJS returns useful status/message in error.text or error.status
      var hint = '';
      try { hint = (error && (error.text || error.message || ('status: ' + error.status))) ? (': ' + (error.text || error.message || ('status: ' + error.status))) : ''; } catch (e) { /* ignore */ }
      // Improve message for invalid public key (common misconfiguration)
      if (hint && /public key|invalid/i.test(hint)) {
        showAlert('Failed to send message: The Public Key is invalid. To find this ID, visit https://dashboard.emailjs.com/admin/account', false);
      } else {
        showAlert('Failed to send message. ' + (hint || 'Please check configuration and console.'), false);
      }
    }).finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    });
  });
})();
