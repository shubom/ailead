(function() {
  // Get Site ID from script src
  const scriptTag = document.currentScript || (function() {
    var scripts = document.getElementsByTagName('script');
    return scripts[scripts.length - 1];
  })();
  
  const siteId = new URL(scriptTag.src).searchParams.get('site_id');
  if (!siteId) {
    console.warn('AI Deal Intel Tracker: Missing site_id parameter');
    return;
  }

  const API_URL = 'http://localhost:5000/api/v1/track'; // Replace with prod URL

  // Generate or Retrieve Visitor ID
  let visitorId = localStorage.getItem('__adi_visitor_id');
  if (!visitorId) {
    visitorId = 'V_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('__adi_visitor_id', visitorId);
  }

  function sendEvent(eventType, metadata = {}) {
    const payload = {
      site_id: siteId,
      visitor_id: visitorId,
      event: eventType,
      data: metadata,
      url: window.location.href,
      timestamp: new Date().toISOString()
    };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      mode: 'cors'
    }).catch(err => console.error('Tracking Error:', err));
  }

  // 1. Track Page View
  sendEvent('page_view');

  // 2. Track Clicks on Buttons/Links
  document.addEventListener('click', function(e) {
    const target = e.target.closest('button, a, .track-click');
    if (target) {
      sendEvent('click', {
        tag: target.tagName,
        text: target.innerText?.substring(0, 50),
        id: target.id,
        class: target.className
      });
    }
  }, true);

  // 3. Track Form Submissions
  document.addEventListener('submit', function(e) {
    const form = e.target;
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
      // Basic PII protection: don't send passwords
      if (key.toLowerCase().includes('password')) return;
      data[key] = value;
    });

    sendEvent('form_submit', {
      form_id: form.id,
      form_data: data
    });
  }, true);

  // 4. Track Scroll Depth (Simple)
  let maxScroll = 0;
  window.addEventListener('scroll', function() {
    const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
    if (scrollPercent > maxScroll && scrollPercent % 25 === 0) {
      maxScroll = scrollPercent;
      sendEvent('scroll', { depth: maxScroll });
    }
  });

})();
