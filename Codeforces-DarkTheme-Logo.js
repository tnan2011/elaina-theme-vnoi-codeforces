// ==UserScript==
// @name         Codeforces Dark Reader + Logo (Improved Fallback)
// @namespace    http://tampermonkey.net/
// @version      2.5
// @description  Dark Reader + custom logo for Codeforces with improved fallback dark theme
// @match        https://codeforces.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const customLogo = 'https://i.ibb.co/chG2h39Y/Untitled-1.png';

    function loadDarkReaderScript(src, onload, onerror) {
        const script = document.createElement('script');
        script.src = src;
        script.onload = onload;
        script.onerror = onerror;
        document.head.appendChild(script);
    }

    // Try loading DarkReader from CDN (jsdelivr first, then unpkg)
    loadDarkReaderScript(
        'https://cdn.jsdelivr.net/npm/darkreader@4.9.63/darkreader.min.js',
        () => {
            console.log('[DarkReader] Loaded from jsdelivr');
            enableDarkReader();
        },
        () => {
            console.warn('[DarkReader] Failed to load from jsdelivr, trying unpkg');
            loadDarkReaderScript(
                'https://unpkg.com/darkreader@4.9.63/lib/darkreader.min.js',
                () => {
                    console.log('[DarkReader] Loaded from unpkg');
                    enableDarkReader();
                },
                () => {
                    console.error('[DarkReader] Failed to load from both CDNs. Applying fallback CSS.');
                    fallbackDarkTheme();
                }
            );
        }
    );

    function enableDarkReader() {
        setTimeout(() => {
            if (window.DarkReader && typeof DarkReader.enable === 'function') {
                try {
                    DarkReader.enable({
                        brightness: 100,
                        contrast: 90,
                        sepia: 10,
                    });
                    console.log('[DarkReader] Dark theme enabled');
                } catch (e) {
                    console.error('[DarkReader] Failed to enable:', e);
                    fallbackDarkTheme();
                }
            } else {
                console.error('[DarkReader] DarkReader.enable() not found');
                fallbackDarkTheme();
            }
        }, 1000);
    }

    function fallbackDarkTheme() {
        const style = document.createElement('style');
        style.textContent = `
            body, #body, .content, div.content {
                background-color: #181A1B !important;
                color: #E0E0E0 !important;
            }
            .header, #header, .lang-chooser, .main-menu, .problemindexholder {
                background-color: #181A1B !important;
                border-color: #2a2c2e !important;
            }
            a, .problem-statement a {
                color: #82AAFF !important;
            }
            table, pre, code, .ttypography, .input, .output, .datatable, .problem-statement, .rtable, .roundbox {
                background-color: #1f1f1f !important;
                color: #E0E0E0 !important;
            }
            .rtable td, .rtable th {
                border-color: #444 !important;
            }
            input, textarea, select, button {
                background-color: #2b2b2b !important;
                color: #f0f0f0 !important;
                border: 1px solid #444 !important;
            }
            #header img {
                filter: none !important;
                background: transparent !important;
            }
            * {
                font-family: "Segoe UI", "Roboto", sans-serif !important;
            }
        `;
        document.head.appendChild(style);
        console.log('[Fallback] Improved basic dark theme applied');
    }

    function replaceLogo() {
        const logoImg = document.querySelector('#header img');
        if (logoImg && !logoImg.dataset.customLogo) {
            logoImg.src = customLogo;
            logoImg.style.height = '75px';
            logoImg.style.objectFit = 'contain';
            logoImg.style.filter = 'none';
            logoImg.dataset.customLogo = 'true';
            console.log('[Logo] Custom logo applied');
        }
    }

    replaceLogo();

    // Watch for DOM changes (like SPA navigation)
    const observer = new MutationObserver(replaceLogo);
    observer.observe(document.body, { childList: true, subtree: true });
})();
