/**
 * AI Deal Intelligence - Universal Website Tracker
 * Section 2: Universal Website Tracking
 */
(function() {
    const script = document.currentScript;
    const siteId = new URL(script.src).searchParams.get('site_id');
    const backendUrl = "http://localhost:5000/api/v1/track"; // Update for production

    if (!siteId) {
        console.error("AI Deal Intel: site_id is missing.");
        return;
    }

    // Identify or Create Visitor ID
    let visitorId = localStorage.getItem('ai_visitor_id');
    if (!visitorId) {
        visitorId = 'v_' + Math.random().toString(36).substring(2, 15);
        localStorage.setItem('ai_visitor_id', visitorId);
    }

    const sendEvent = (event, data = {}) => {
        const payload = {
            site_id: siteId,
            visitor_id: visitorId,
            event: event,
            data: data,
            url: window.location.href,
            timestamp: new Date()
        };

        fetch(backendUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            mode: 'cors'
        }).catch(err => console.debug("Tracking failed", err));
    };

    // Auto-track Page View
    sendEvent('page_view');

    // Track Form Submissions
    window.addEventListener('submit', (e) => {
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        // Remove passwords
        delete data.password;
        delete data.confirmPassword;
        sendEvent('form_submit', data);
    });

    // Track Button Clicks (for CTA detection)
    window.addEventListener('click', (e) => {
        const btn = e.target.closest('button, .btn, .button, a');
        if (btn) {
            const text = btn.innerText || btn.value || "";
            const id = btn.id || "";
            const cls = btn.className || "";
            
            // Interest Detection Logic
            if (text.toLowerCase().includes('cart') || id.includes('cart')) {
                sendEvent('add_to_cart', { element: text });
            } else if (text.toLowerCase().includes('checkout') || text.toLowerCase().includes('buy')) {
                sendEvent('checkout', { element: text });
            } else {
                sendEvent('click', { element: text, class: cls });
            }
        }
    });

    // Interest Level: Scroll Depth
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
        const scroll = Math.round((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100);
        if (scroll > maxScroll && scroll % 25 === 0) {
            maxScroll = scroll;
            sendEvent('scroll_depth', { depth: maxScroll });
        }
    });

    console.log("AI Deal Intel: Tracking Active for SITE_" + siteId);
})();
