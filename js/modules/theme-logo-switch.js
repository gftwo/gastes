/* ==========================================================================
   BYgf — Dynamic Theme Logo Switcher
   Otomatis mengganti logo sesuai atribut data-theme-preset di <html>
   Pasang atribut data-bygf-logo pada tag <img> logo di HTML.
   ========================================================================== */
(function () {
    const LOGO_MAP = {
        editorial: 'icons/brand/themes/bygf-editorial.svg',
        neon:      'icons/brand/themes/bygf-neon.svg',
        minimal:   'icons/brand/themes/bygf-minimal.svg',
        playful:   'icons/brand/themes/bygf-playful.svg',
        laut:      'icons/brand/themes/bygf-laut.svg',
        senja:     'icons/brand/themes/bygf-senja.svg',
        bybi:      'icons/brand/themes/bygf-bybi.svg',
        malam:     'icons/brand/themes/bygf-malam.svg',
        sakura:    'icons/brand/themes/bygf-sakura.svg',
        kopi:      'icons/brand/themes/bygf-kopi.svg'
    };

    function syncThemeLogo() {
        const preset = document.documentElement.getAttribute('data-theme-preset') || 'editorial';
        const src = LOGO_MAP[preset] || LOGO_MAP.editorial;
        document.querySelectorAll('[data-bygf-logo]').forEach(function (el) {
            if (el.getAttribute('src') !== src) {
                el.setAttribute('src', src);
            }
        });
    }

    const observer = new MutationObserver(syncThemeLogo);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme-preset']
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncThemeLogo);
    } else {
        syncThemeLogo();
    }

    window.BYGF_SYNC_LOGO = syncThemeLogo;
})();
