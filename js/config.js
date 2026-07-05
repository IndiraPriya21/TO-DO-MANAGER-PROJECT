(function () {
    const isLocal =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

    window.APPS_SCRIPT_WEB_APP_URL = isLocal
        ? 'http://localhost:3001/api'
        : 'https://script.google.com/macros/s/AKfycbwGJ_D7Jca8jk9wURLI-zmXq9nUdHNajakyFoPoXEq65FR1opUwt_ZLRdIsgsw4txrdIw/exec';
})();
