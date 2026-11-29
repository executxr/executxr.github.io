/* Shared progressive navigation; page translators still own the content language. */
(function () {
  'use strict';
  var header=document.querySelector('.site-header');
  if(!header)return;
  var toggle=header.querySelector('.nav-toggle');
  var groups=Array.from(header.querySelectorAll('.nav-group'));
  var copy={
    en:{menu:'Menu',close:'Close',applications:'Applications',heritage:'Heritage & collections',family:'Family & kids',experiences:'Experiences',services:'Services',overview:'All concepts',conversation:'Digital conversation partner',reconstruction:'Interactive reconstruction',journey:'Interactive event journey',science:'Science communication',rental:'VR headset rental',hospitality:'Hospitality & hosts',method:'How we work',about:'About',contact:'Contact',navigation:'Main navigation',language:'Language',home:'ExecutXR home'},
    nl:{menu:'Menu',close:'Sluiten',applications:'Toepassingen',heritage:'Erfgoed & collecties',family:'Families & kinderen',experiences:'Ervaringen',services:'Diensten',overview:'Alle concepten',conversation:'Digitale gesprekspartner',reconstruction:'Interactieve reconstructie',journey:'Interactieve evenementenreis',science:'Wetenschapscommunicatie',rental:'VR-headsetverhuur',hospitality:'Hospitality & hosts',method:'Werkwijze',about:'Over ons',contact:'Contact',navigation:'Hoofdnavigatie',language:'Taal',home:'ExecutXR home'},
    fr:{menu:'Menu',close:'Fermer',applications:'Applications',heritage:'Patrimoine & collections',family:'Familles & enfants',experiences:'Expériences',services:'Services',overview:'Tous les concepts',conversation:'Personnage numérique',reconstruction:'Reconstitution interactive',journey:'Parcours événementiel interactif',science:'Communication scientifique',rental:'Location de casques VR',hospitality:'Accueil & accompagnement',method:'Méthode',about:'À propos',contact:'Contact',navigation:'Navigation principale',language:'Langue',home:'Accueil ExecutXR'}
  };
  function translate(){
    var t=copy[document.documentElement.lang]||copy.en;
    header.querySelectorAll('[data-nav-label]').forEach(function(el){
      var key=el.dataset.navLabel;
      el.textContent=t[key==='menu'&&header.classList.contains('is-open')?'close':key];
    });
    header.querySelector('.nav').setAttribute('aria-label',t.navigation);
    header.querySelector('.lang-switch').setAttribute('aria-label',t.language);
    header.querySelector('.wordmark').setAttribute('aria-label',t.home);
  }
  function closeGroups(){groups.forEach(function(group){group.open=false;});}
  function closeMenu(){header.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');closeGroups();translate();}
  toggle.addEventListener('click',function(){
    var open=header.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));
    if(!open)closeGroups();translate();
  });
  groups.forEach(function(group){group.addEventListener('toggle',function(){
    if(group.open)groups.forEach(function(other){if(other!==group)other.open=false;});
  });});
  header.addEventListener('keydown',function(event){
    if(event.key!=='Escape')return;
    var group=groups.find(function(item){return item.open;});
    if(group){group.open=false;group.querySelector('summary').focus();event.preventDefault();}
    else if(header.classList.contains('is-open')){closeMenu();toggle.focus();event.preventDefault();}
  });
  document.addEventListener('click',function(event){if(!header.contains(event.target))closeMenu();});
  header.addEventListener('focusout',function(event){if(event.relatedTarget&&!header.contains(event.relatedTarget))closeMenu();});
  header.querySelectorAll('a').forEach(function(link){link.addEventListener('click',closeMenu);});
  function path(value){return value.replace(/\/index\.html$/,'/').replace(/\/$/,'')||'/';}
  function markCurrent(){
    header.querySelectorAll('a').forEach(function(link){
      var url=new URL(link.href);link.removeAttribute('aria-current');
      if(path(url.pathname)===path(location.pathname)){
        if(!url.hash)link.setAttribute('aria-current','page');
        else if(url.hash===location.hash)link.setAttribute('aria-current','location');
      }
    });
    groups.forEach(function(group){group.dataset.active=String(!!group.querySelector('[aria-current]'));});
  }
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('hashchange',markCurrent);
  window.matchMedia('(max-width:1100px)').addEventListener('change',closeMenu);
  header.setAttribute('data-nav-ready','');translate();markCurrent();
}());
