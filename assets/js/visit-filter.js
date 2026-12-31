// Keeps local previews and the site owner's own visits out of Google Analytics.
// Must load before the Google tag. Other visitors are counted as usual.
//
// Open any page once with ?my-visits=off to stop counting this browser,
// or with ?my-visits=on to count it again.
(function () {
    var MEASUREMENT_ID = 'G-FNHE6B3YK0';
    var STORAGE_KEY = 'ignore-my-visits';

    var host = location.hostname;
    var isPreview = host === '' || host === 'localhost' || host === '[::1]' || host === '0.0.0.0' ||
        /\.local(host)?$/.test(host) ||
        /^(127|10)\.\d+\.\d+\.\d+$/.test(host) ||
        /^192\.168\.\d+\.\d+$/.test(host) ||
        /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(host);

    var choice = new URLSearchParams(location.search).get('my-visits');
    var ignored = false;
    var saved = true;
    try {
        if (choice === 'off') localStorage.setItem(STORAGE_KEY, '1');
        if (choice === 'on') localStorage.removeItem(STORAGE_KEY);
        ignored = localStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
        saved = false; // Storage is blocked in this browser.
    }

    // Google's documented switch: the tag sends nothing when this is true.
    if (isPreview || ignored) window['ga-disable-' + MEASUREMENT_ID] = true;

    if (choice !== 'off' && choice !== 'on') return;

    // Clean the address, so sharing it does not change someone else's setting.
    history.replaceState(null, '', location.pathname + location.hash);

    document.addEventListener('DOMContentLoaded', function () {
        var message = document.createElement('div');
        message.className = 'alert alert-info position-fixed bottom-0 start-50 translate-middle-x mb-3 shadow text-center';
        message.style.zIndex = '2000';
        message.setAttribute('role', 'status');
        message.textContent = !saved ? 'This browser blocks storage, so the setting could not be saved.' :
            ignored ? 'Your visits from this browser are no longer counted.' :
            'Your visits from this browser are counted again.';
        document.body.appendChild(message);
        setTimeout(function () { message.remove(); }, 8000);
    });
})();
