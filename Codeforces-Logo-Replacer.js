// ==UserScript==
// @name         Codeforces Logo Replacer (Reliable)
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Replaces the Codeforces logo with a custom image reliably on all pages.
// @author       YourName
// @match        https://codeforces.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const customLogo = 'https://i.ibb.co/chG2h39Y/Untitled-1.png';

    const replaceLogo = () => {
        const logoImg = document.querySelector('#header img');

        if (logoImg && !logoImg.dataset.logoReplaced) {
            logoImg.src = customLogo;
            logoImg.style.height = '75px';
            logoImg.style.objectFit = 'contain';
            logoImg.dataset.logoReplaced = 'true'; // prevent double replacement
            console.log('[Userscript] Logo replaced successfully!');
        }
    };

    // Run once in case it's already loaded
    replaceLogo();

    // Observe for dynamic content
    const observer = new MutationObserver(() => {
        replaceLogo();
    });

    observer.observe(document.body, { childList: true, subtree: true });
})();