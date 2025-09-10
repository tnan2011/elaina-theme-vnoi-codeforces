// ==UserScript==
// @name         VNOJ Custom Logo
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Replace ONLY the top logo on oj.vnoi.info
// @match        *://oj.vnoi.info/*
// @grant        none
// ==/UserScript==

(function() {
  'use strict';

  const newLogoUrl = "https://i.ibb.co/tTNFwz82/Untitled-2.png"; // your custom logo

  function replaceTopLogo() {
    const topLogo = document.querySelector('.home-nav-element img');
    if (topLogo) {
      topLogo.src = newLogoUrl;
      topLogo.srcset = "";
      topLogo.alt = "Custom Logo";
      topLogo.style.objectFit = "contain";
      topLogo.style.height = "40px"; // adjust size if needed
    }
  }

  replaceTopLogo();
  setTimeout(replaceTopLogo, 1000); // for dynamic loads
})();
