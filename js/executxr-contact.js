/* HubSpot contact intake is independent of optional website analytics. */
(function () {
  'use strict';
  var key = 'executxr-analytics-consent-v1';
  var signal = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  var choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  var loaded = false;
  var privatePath = /\/(account|auth|login|signin|sign-in|callback|admin|api|reset|verify|unsubscribe)(\/|$)/i;
  var analyticsQueue = [];
  function allowed() { return choice === 'yes' && !signal; }
  function safePath() {
    var qs = new URLSearchParams();
    var incoming = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
      var value = incoming.get(k);
      if (value && /^[a-z0-9_.-]{1,100}$/i.test(value)) qs.set(k, value);
    });
    return location.pathname + (qs.size ? '?' + qs.toString() : '');
  }
  function loadAnalytics() {
    if (!allowed() || loaded || privatePath.test(location.pathname)) return;
    // HubSpot also reads window.location independently of setPath. Clean the
    // address before loading any third-party tracker, not just its API input.
    history.replaceState(history.state, '', safePath());
    loaded = true;
    window._hsq = window._hsq || [];
    window._hsq.push(['doNotTrack', {track:true}]);
    window._hsq.push(['setPath', safePath()]);
    var script = document.createElement('script');
    script.src = 'https://js-eu1.hs-scripts.com/25692968.js';
    script.async = true; script.defer = true; script.id = 'hs-script-loader';
    document.head.appendChild(script);
    // Aggregate analytics stays on the organisation's own Land. Never forward
    // contact fields, arbitrary event data, page titles or private URLs.
    window.executxrUmamiBeforeSend = function (type, payload) {
      if (type !== 'event' || !allowed() || !payload || privatePath.test(location.pathname)) return false;
      if (payload.name && payload.name !== 'enquiry_queued') return false;
      var url = new URL(location.pathname, location.origin);
      new URLSearchParams(location.search).forEach(function(value,name){
        if (['utm_source','utm_medium','utm_campaign','utm_content'].includes(name) && /^[A-Za-z0-9_-]{1,80}$/.test(value)) url.searchParams.set(name,value);
      });
      var safe = {website:payload.website,hostname:location.hostname,url:url.pathname+url.search,language:payload.language,screen:payload.screen};
      if(payload.name) safe.name=payload.name;
      try { if(document.referrer) safe.referrer=new URL(document.referrer).origin+'/'; } catch(_) {}
      return safe;
    };
    var umamiScript=document.createElement('script');
    umamiScript.src='https://analytics.executxr.mynimsforest.com/script.js';
    umamiScript.id='executxr-umami';umamiScript.defer=true;
    umamiScript.dataset.websiteId='49c60a91-d602-4dd8-a97c-35a6802db9fa';
    umamiScript.dataset.domains='executxr.com,www.executxr.com';
    umamiScript.dataset.doNotTrack='true';umamiScript.dataset.excludeHash='true';
    umamiScript.dataset.fetchCredentials='omit';
    umamiScript.dataset.beforeSend='executxrUmamiBeforeSend';
    umamiScript.addEventListener('load',function(){
      if(window.umami&&allowed()) analyticsQueue.splice(0).forEach(function(name){window.umami.track(name);});
    });
    document.head.appendChild(umamiScript);
  }
  var panel;
  function showSettings() {
    if (panel) { panel.hidden = false; return; }
    panel = document.createElement('section');
    panel.setAttribute('aria-label','Website analytics preferences');
    panel.style.cssText = 'position:fixed;bottom:16px;left:16px;right:16px;max-width:650px;z-index:10000;padding:20px;background:#fff;color:#1c1b1a;border:1px solid #827d74;box-shadow:0 4px 20px #0002;font:16px/1.5 Arial,sans-serif';
    var nl = document.documentElement.lang === 'nl';
    var text = document.createElement('p'); text.style.margin='0 0 12px';
    text.textContent = nl ? 'Met uw toestemming meten we bezoekcijfers met Umami op onze eigen infrastructuur. HubSpot kan bezoeken na een aanvraag aan uw contactprofiel koppelen. Het formulier werkt ook zonder tracking.' : 'With your permission, we measure visits with Umami on our own infrastructure. HubSpot can link visits to your contact profile after an enquiry. Forms also work without tracking.';
    panel.appendChild(text);
    [['no',nl?'Zonder tracking':'Without tracking'],['yes',nl?'Tracking toestaan':'Allow tracking']].forEach(function (item) {
      var btn=document.createElement('button');btn.type='button';btn.textContent=item[1];btn.style.cssText='margin:4px 12px 4px 0;padding:10px 14px;background:white;color:#1c1b1a;border:1px solid #827d74;font:inherit;cursor:pointer';
      if (item[0]==='yes' && signal) { btn.disabled=true;btn.title='Your browser privacy signal disables tracking'; }
      btn.addEventListener('click',function(){
        choice=item[0];try {localStorage.setItem(key,choice);}catch(_){}
        panel.hidden=true;
        if (choice==='yes') loadAnalytics();
        else if (loaded) { window._hsq.push(['doNotTrack']); window._hsp=window._hsp||[];window._hsp.push(['revokeCookieConsent']);location.reload(); }
      });panel.appendChild(btn);
    });document.body.appendChild(panel);
  }
  document.querySelectorAll('[data-privacy-settings]').forEach(function(btn){btn.addEventListener('click',showSettings);});
  if (!document.querySelector('[data-privacy-settings]')) {
    var settings=document.createElement('button');settings.type='button';settings.textContent='Privacy preferences';settings.style.cssText='display:block;margin:20px auto;padding:8px 14px;background:transparent;border:1px solid currentColor;color:inherit;font:14px Arial;cursor:pointer';settings.addEventListener('click',showSettings);document.body.appendChild(settings);
  }
  loadAnalytics();
  if (!choice && !signal) showSettings();
  function trackEnquiry(email) {
    if (!allowed()) return;
    if(window.umami)window.umami.track('enquiry_queued');else if(analyticsQueue.length<5)analyticsQueue.push('enquiry_queued');
    window._hsq=window._hsq||[];
    if(email)window._hsq.push(['identify',{email:email}]);
    window._hsq.push(['setPath',location.pathname.replace(/\/$/,'')+'/enquiry-received']);
    window._hsq.push(['trackPageView']);window._hsq.push(['setPath',safePath()]);
  }
  // The homepage embed emits this only from HubSpot's accepted-submission callback.
  window.addEventListener('executxr:enquiry-accepted',function(){trackEnquiry();});
  var form=document.getElementById('concept-form');if(!form)return;
  document.querySelectorAll('[data-concept]').forEach(function(link){link.addEventListener('click',function(){form.elements.concept.value=link.dataset.concept;});});
  var sending=false;
  form.addEventListener('submit',async function(event){
    event.preventDefault();if(sending||!form.reportValidity())return;
    var status=document.getElementById('form-status'),button=form.querySelector('[type=submit]');
    var language=document.documentElement.lang;
    var messages=language==='fr'?{sending:'Envoi…',rejected:'Votre demande n’a pas été acceptée. Vérifiez vos coordonnées et réessayez, ou écrivez à hello@executxr.com.',unknown:'Nous ne pouvons pas confirmer la réception. Vos données restent ici. Écrivez à hello@executxr.com pour vérifier si la demande est arrivée.',retry:'Réessayer',resend:'Envoyer à nouveau'}:language==='en'?{sending:'Sending…',rejected:'Your enquiry was not accepted. Check your details and try again, or email hello@executxr.com.',unknown:'We could not confirm receipt. Your details remain here. Email hello@executxr.com to check whether your enquiry arrived.',retry:'Try again',resend:'Send again'}:{sending:'Verzenden…',rejected:'Uw aanvraag is niet aanvaard. Controleer uw gegevens en probeer opnieuw, of mail hello@executxr.com.',unknown:'We konden de ontvangst niet bevestigen. Uw gegevens blijven hier staan. Mail hello@executxr.com als u wilt controleren of de aanvraag aankwam.',retry:'Opnieuw proberen',resend:'Toch opnieuw verzenden'};
    sending=true;button.disabled=true;button.textContent=messages.sending;status.textContent='';
    var data=new FormData(form),path=safePath();
    var enquiryName=document.body.dataset.enquiryName||'Experience concepts';
    var details=['ExecutXR — '+enquiryName,'Concept: '+data.get('concept'),'Organisatie: '+data.get('organisation'),'Bron: '+path,'','Vraag: '+(data.get('message')||'(niet ingevuld)')].join('\n');
    [['rental_quantity','Headsets'],['rental_dates','Dates / period'],['rental_location','Location'],['hospitality_dates','Event dates / period'],['hospitality_location','Venue / city'],['hospitality_format','Hosting format'],['hospitality_hosts','Hosts requested'],['hospitality_second_line','Second-line technical support']].forEach(function(field){
      if(data.has(field[0])&&String(data.get(field[0])).trim()) details+='\n'+field[1]+': '+String(data.get(field[0])).trim();
    });
    var context={pageUri:location.origin+path,pageName:'ExecutXR — '+enquiryName};
    var cookie=document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/);
    if(allowed()&&cookie)context.hutk=cookie[1];
    var payload={fields:['email','firstname','lastname'].map(function(name){return {objectTypeId:'0-1',name:name,value:String(data.get(name)).trim()};}).concat([{objectTypeId:'0-1',name:'message',value:details}]),context:context,legalConsentOptions:{consent:{consentToProcess:true,text:form.elements.processing.closest('label').querySelector('span').textContent,communications:[]}}};
    try{
      var response=await fetch('https://api.hsforms.com/submissions/v3/integration/submit/25692968/6025e8f6-452b-407d-b99f-daebe68a4809',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
      if(!response.ok)throw new Error('http-'+response.status);
      form.hidden=true;var success=document.getElementById('form-success');success.hidden=false;success.focus();
      trackEnquiry(String(data.get('email')).trim());
    }catch(error){
      var definite=/^http-/.test(error.message);
      status.textContent=definite?messages.rejected:messages.unknown;
      sending=false;button.disabled=false;button.textContent=definite?messages.retry:messages.resend;
    }
  });
}());
