(function(){
    "use strict";

    const consentKey = "stellabold-tracking-consent";
    const accepted = "accepted";
    const declined = "declined";
    let lushaLoaded = false;

    function loadLushaPixel(){
        if(lushaLoaded) return;

        lushaLoaded = true;

        (function(){var b=Math.random().toString(36).substring(7),a=document.createElement("script");a.src="https://static-packages-prod.lusha.com/website-visitor-pixel/latest/insights.min.js?nocache="+b;a.async=!0;a.defer=!0;a.onload=function(){window.trackingLusha.onLoad({siteId:"1dbd7a0f-4a4c-4d52-bfe1-67eff65c10f4"})};document.head.appendChild(a)})();
    }

    const banner = document.createElement("section");
    banner.className = "privacy-consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-labelledby", "privacy-consent-title");
    banner.setAttribute("aria-describedby", "privacy-consent-message");
    banner.hidden = true;
    banner.innerHTML = `
        <h2 id="privacy-consent-title" class="privacy-consent-title" data-i18n="consent_title">Privacy preferences</h2>
        <p id="privacy-consent-message" class="privacy-consent-message" data-i18n="consent_message">We use optional analytics and marketing tracking to identify companies that visit our website and measure engagement. You can accept or decline this tracking.</p>
        <div class="privacy-consent-actions">
            <button type="button" class="privacy-consent-button primary" data-consent="accept" data-i18n="consent_accept">Accept analytics</button>
            <button type="button" class="privacy-consent-button" data-consent="decline" data-i18n="consent_decline">Decline</button>
        </div>`;

    const preferencesButton = document.createElement("button");
    preferencesButton.type = "button";
    preferencesButton.className = "privacy-preferences-button";
    preferencesButton.dataset.i18n = "consent_preferences";
    preferencesButton.textContent = "Privacy preferences";
    preferencesButton.hidden = true;

    document.body.appendChild(banner);
    document.body.appendChild(preferencesButton);

    function showBanner(){
        banner.hidden = false;
        preferencesButton.hidden = true;
        banner.querySelector("button").focus();
    }

    function hideBanner(){
        banner.hidden = true;
        preferencesButton.hidden = false;
    }

    banner.addEventListener("click", function(event){
        const action = event.target.closest("[data-consent]");
        if(!action) return;

        const previousChoice = localStorage.getItem(consentKey);

        if(action.dataset.consent === "accept"){
            localStorage.setItem(consentKey, accepted);
            hideBanner();
            loadLushaPixel();
            return;
        }

        localStorage.setItem(consentKey, declined);
        hideBanner();

        if(previousChoice === accepted || lushaLoaded){
            window.location.reload();
        }
    });

    preferencesButton.addEventListener("click", showBanner);

    const savedChoice = localStorage.getItem(consentKey);

    if(savedChoice === accepted){
        hideBanner();
        loadLushaPixel();
    }else if(savedChoice === declined){
        hideBanner();
    }else{
        showBanner();
    }
})();
