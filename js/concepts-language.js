/* Match the site's EN/NL/FR controls without changing stable HubSpot field values. */
(function () {
  'use strict';
  var copy = [
    ['Gesprekspartner', 'Conversation partner', 'Personnage numérique'],
    ['Reconstructie', 'Reconstruction', 'Reconstitution'],
    ['Interactieve reis', 'Interactive journey', 'Parcours interactif'],
    ['Vanaf €75.000', 'From €75,000', 'À partir de 75 000 €'],
    ['Het kasteel van Rupelmonde in 1641. Historische prent van Antonius Sanderus.', 'Rupelmonde Castle in 1641. Historical illustration by Antonius Sanderus.', 'Le château de Rupelmonde en 1641. Illustration historique d’Antonius Sanderus.'],
    ['Publiek domein · Wikimedia Commons', 'Public domain · Wikimedia Commons', 'Domaine public · Wikimedia Commons'],
    ['Een interactieve evenementenbeleving in Birmingham.', 'An interactive event experience in Birmingham.', 'Une expérience événementielle interactive à Birmingham.'],
    ['Vijf minuten die bijblijven', 'Five minutes that stay with you', 'Cinq minutes qui marquent'],
    ['Neem uw publiek mee', 'Take your audience', 'Emmenez votre public'],
    ['op een interactieve reis.', 'on an interactive journey.', 'dans un parcours interactif.'],
    ['Startbudget voor een ervaring op maat. Inhoud, techniek en uitrol bepalen de offerte.', 'Starting budget for a bespoke experience. Content, technology and deployment determine the quote.', 'Budget de départ pour une expérience sur mesure. Le contenu, la technologie et le déploiement déterminent le devis.'],
    ['Een interactieve reis van vijf minuten, inzetbaar op beurzen en evenementen. Bezoekers stappen in uw verhaal, doen zelf mee en nemen uw boodschap mee naar buiten.', 'A five-minute interactive journey for trade shows and events. Visitors step into your story, take part and leave with your message.', 'Un parcours interactif de cinq minutes, déployable sur des salons et événements. Les visiteurs entrent dans votre récit, participent et repartent avec votre message.'],
    ['5 minuten per ervaring', '5 minutes per experience', '5 minutes par expérience'],
    ['Schaalbaar tot honderden bezoekers per uur', 'Scalable to hundreds of visitors per hour', 'Capacité évolutive jusqu’à plusieurs centaines de visiteurs par heure'],
    ['Opnieuw inzetbaar op meerdere evenementen', 'Reusable across multiple events', 'Réutilisable sur plusieurs événements'],
    ['De capaciteit hangt af van het aantal gelijktijdige deelnemers, de opstelling en de wisseltijd. We stemmen de doorstroom af op uw evenement.', 'Capacity depends on simultaneous participants, the setup and changeover time. We design the visitor flow around your event.', 'La capacité dépend du nombre de participants simultanés, de l’installation et du temps de rotation. Nous adaptons le flux des visiteurs à votre événement.'],
    ['Interactieve evenementenreis — vanaf €75.000', 'Interactive event journey — from €75,000', 'Parcours événementiel interactif — à partir de 75 000 €'],
    ['Naar de inhoud', 'Skip to content', 'Aller au contenu'],
    ['Drie paden', 'Three paths', 'Trois parcours'],
    ['Werkwijze', 'How we work', 'Méthode'],
    ['Met wie u werkt', 'Who you work with', 'Vos interlocuteurs'],
    ['Bekijk de concepten', 'Explore the concepts', 'Découvrir les concepts'],
    ['Start', 'Start', 'Commencer'], ['Contact', 'Talk to us', 'Nous contacter'],
    ['Van verhaal naar ervaring', 'From story to experience', 'Du récit à l’expérience'],
    ['Laat mensen', 'Give people', 'Offrez bien plus'],
    ['méér dan kijken.', 'more than a view.', 'qu’un regard.'],
    ['Laat bezoekers vragen stellen, een plek ontdekken of zelf op onderzoek gaan. Drie concrete manieren om uw verhaal tot leven te brengen.', 'Let visitors ask questions, discover a place or explore for themselves. Three concrete ways to bring your story to life.', 'Permettez aux visiteurs de poser des questions, de découvrir un lieu ou d’explorer par eux-mêmes. Trois façons concrètes de donner vie à votre récit.'],
    ['Ontdek de mogelijkheden', 'Explore the possibilities', 'Découvrez les possibilités'],
    ['Een gesprek dat bijblijft', 'A conversation that stays with you', 'Une conversation qui marque'],
    ['Geef uw verhaal', 'Give your story', 'Donnez une voix'],
    ['een gesprekspartner.', 'a voice.', 'à votre récit.'],
    ['Een digitaal personage waarmee uw publiek kan praten. Bezoekers stellen hun eigen vragen en ontdekken uw verhaal vanuit hun interesses.', 'A digital character your audience can talk to. Visitors ask their own questions and discover your story through their interests.', 'Un personnage numérique avec lequel votre public peut échanger. Les visiteurs posent leurs propres questions et découvrent votre récit selon leurs centres d’intérêt.'],
    ['Een vertrekpunt voor musea, onderwijs, bezoekerscentra en organisaties die kennis toegankelijk willen maken.', 'A starting point for museums, education, visitor centres and organisations that want to make knowledge accessible.', 'Un point de départ pour les musées, l’enseignement, les centres d’accueil et les organisations qui souhaitent rendre le savoir accessible.'],
    ['Rond €10.000', 'Around €10,000', 'Environ 10 000 €'],
    ['Indicatief projectbudget, afgestemd op uw inhoud en toepassing.', 'Indicative project budget, tailored to your content and application.', 'Budget indicatif, adapté à votre contenu et à votre application.'],
    ['Bespreek dit concept', 'Discuss this concept', 'Parlons de ce concept'],
    ['Een gesprek met Mercator: een voorbeeld van kennis die persoonlijk wordt.', 'A conversation with Mercator: knowledge made personal.', 'Une conversation avec Mercator : le savoir devient personnel.'],
    ['Een plek opnieuw ontdekken', 'Rediscover a place', 'Redécouvrir un lieu'],
    ['Breng een verdwenen', 'Bring a lost', 'Faites revivre'],
    ['wereld terug.', 'world back.', 'un monde disparu.'],
    ['Maak een plek digitaal beleefbaar. Bezoekers verkennen een reconstructie, kiezen hun perspectief en ontdekken de verhalen achter wat ze zien.', 'Bring a place to life digitally. Visitors explore a reconstruction, choose their perspective and discover the stories behind what they see.', 'Faites vivre un lieu grâce au numérique. Les visiteurs explorent une reconstitution, choisissent leur perspective et découvrent les récits derrière ce qu’ils voient.'],
    ['Voorbeeld: het kasteel van Rupelmonde.', 'Example: Rupelmonde Castle.', 'Exemple : le château de Rupelmonde.'],
    ['Een interactieve reconstructie maakt een verdwenen kasteel opnieuw toegankelijk voor bezoekers.', 'An interactive reconstruction makes a lost castle accessible to visitors again.', 'Une reconstitution interactive rend un château disparu à nouveau accessible aux visiteurs.'],
    ['Rond €30.000', 'Around €30,000', 'Environ 30 000 €'],
    ['Indicatief budget voor een project van dit type; geen weergave van de historische projectkost.', 'Indicative budget for this type of project; not the historical cost of this example.', 'Budget indicatif pour ce type de projet ; il ne s’agit pas du coût historique de cet exemple.'],
    ['Van archief naar ontdekking', 'From archive to discovery', 'Des archives à la découverte'],
    ['Een tekening vertelt.', 'A drawing tells a story.', 'Un dessin raconte.'],
    ['Een ervaring laat', 'An experience lets', 'Une expérience permet'],
    ['ontdekken.', 'you discover.', 'de découvrir.'],
    ['Verbind historische bronnen met een digitale omgeving waarin uw publiek zelf op verkenning gaat.', 'Connect historical sources with a digital environment your audience can explore for themselves.', 'Reliez des sources historiques à un environnement numérique que votre public peut explorer librement.'],
    ['Voor erfgoedlocaties, musea, steden en educatieve toepassingen.', 'For heritage sites, museums, cities and educational applications.', 'Pour les sites patrimoniaux, les musées, les villes et les usages éducatifs.'],
    ['Onderwijs & overheid', 'Education & government', 'Enseignement et secteur public'],
    ['Tot 15% korting', 'Up to 15% discount', 'Jusqu’à 15 % de réduction'],
    ['op de eerste twee concepten.', 'on the first two concepts.', 'sur les deux premiers concepts.'],
    ['Vermeld uw onderwijsinstelling of overheidsorganisatie bij uw aanvraag. We bevestigen de toepasselijke korting in uw voorstel.', 'Mention your educational institution or public organisation in your enquiry. We will confirm the applicable discount in your proposal.', 'Mentionnez votre établissement d’enseignement ou votre organisme public dans votre demande. Nous confirmerons la réduction applicable dans votre proposition.'],
    ['De bedragen zijn richtbudgetten. Inhoud, installatie, eventuele terugkerende kosten, btw en planning worden duidelijk vastgelegd in uw offerte.', 'These are indicative budgets. Content, installation, any recurring costs, VAT and timing will be clearly specified in your quote.', 'Les montants sont indicatifs. Le contenu, l’installation, les éventuels coûts récurrents, la TVA et le calendrier seront précisés dans votre devis.'],
    ['Uw verhaal begint hier', 'Your story starts here', 'Votre récit commence ici'],
    ['Wat wilt u', 'What would you like', 'Que souhaitez-vous'],
    ['laten beleven?', 'people to experience?', 'faire vivre ?'],
    ['Vertel ons voor wie u iets wilt maken en wanneer. U hoeft nog geen uitgewerkt plan te hebben.', 'Tell us who you want to reach and when. You do not need a detailed plan yet.', 'Dites-nous à qui vous souhaitez vous adresser et quand. Un plan détaillé n’est pas nécessaire à ce stade.'],
    ['We nemen contact op om de mogelijkheden en een passend voorstel te bespreken.', 'We will contact you to discuss the possibilities and a suitable proposal.', 'Nous vous contacterons pour discuter des possibilités et d’une proposition adaptée.'],
    ['Liever mailen?', 'Prefer email?', 'Vous préférez écrire ?'],
    ['Voornaam', 'First name', 'Prénom'], ['Achternaam', 'Last name', 'Nom'],
    ['E-mailadres', 'Email address', 'Adresse e-mail'], ['Organisatie', 'Organisation', 'Organisation'],
    ['Waar bent u in geïnteresseerd?', 'What interests you?', 'Qu’est-ce qui vous intéresse ?'],
    ['Ik wil de mogelijkheden bespreken', 'I would like to discuss the possibilities', 'Je souhaite discuter des possibilités'],
    ['Digitale gesprekspartner — circa €10.000', 'Digital conversation partner — around €10,000', 'Personnage numérique — environ 10 000 €'],
    ['Interactieve reconstructie — circa €30.000', 'Interactive reconstruction — around €30,000', 'Reconstitution interactive — environ 30 000 €'],
    ['Meerdere concepten', 'Several concepts', 'Plusieurs concepts'],
    ['Uw publiek, idee of gewenste timing', 'Your audience, idea or preferred timing', 'Votre public, votre idée ou le calendrier souhaité'],
    ['(optioneel)', '(optional)', '(facultatif)'],
    ['ExecutXR mag mijn gegevens gebruiken om mijn aanvraag te beantwoorden. Mijn gegevens worden hiervoor in HubSpot verwerkt. Dit is geen nieuwsbriefinschrijving.', 'ExecutXR may use my details to respond to my enquiry. My details will be processed in HubSpot for this purpose. This is not a newsletter subscription.', 'ExecutXR peut utiliser mes données pour répondre à ma demande. Mes données seront traitées dans HubSpot à cette fin. Il ne s’agit pas d’une inscription à une newsletter.'],
    ['Bespreek mijn idee', 'Discuss my idea', 'Discuter de mon idée'],
    ['Bedankt voor uw aanvraag.', 'Thank you for your enquiry.', 'Merci pour votre demande.'],
    ['Uw aanvraag is ontvangen. We nemen contact op om uw idee te bespreken.', 'Your enquiry has been received. We will contact you to discuss your idea.', 'Votre demande a été reçue. Nous vous contacterons pour discuter de votre idée.'],
    ['Privacyvoorkeuren', 'Privacy preferences', 'Préférences de confidentialité']
  ];
  var byText = new Map(copy.map(function (row) { return [row[0], row]; }));
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var nodes = [], node;
  while ((node = walker.nextNode())) {
    var row = byText.get(node.textContent.trim());
    if (row) nodes.push({ node: node, row: row, space: node.textContent.match(/^(\s*)[\s\S]*?(\s*)$/) });
  }
  function setLang(lang, persist) {
    if (!['nl', 'en', 'fr'].includes(lang)) return;
    var column = {nl: 0, en: 1, fr: 2}[lang];
    nodes.forEach(function (item) { item.node.textContent = item.space[1] + item.row[column] + item.space[2]; });
    document.documentElement.lang = lang;
    document.title = {nl:'Maak uw verhaal beleefbaar | ExecutXR',en:'Bring your story to life | ExecutXR',fr:'Donnez vie à votre récit | ExecutXR'}[lang];
    document.querySelector('.nav').setAttribute('aria-label', {nl:'Hoofdnavigatie',en:'Main navigation',fr:'Navigation principale'}[lang]);
    document.querySelector('.lang-switch').setAttribute('aria-label', {nl:'Taal',en:'Language',fr:'Langue'}[lang]);
    document.querySelector('.concept-links').setAttribute('aria-label', {nl:'Kies een concept',en:'Choose a concept',fr:'Choisissez un concept'}[lang]);
    document.querySelector('#interactive-reconstruction img').alt = {nl:'Historische prent van het kasteel van Rupelmonde, met torens en een slotgracht.',en:'Historical illustration of Rupelmonde Castle with towers and a moat.',fr:'Illustration historique du château de Rupelmonde, avec ses tours et ses douves.'}[lang];
    document.querySelector('#interactive-journey img').alt = {nl:'Bezoekers beleven een interactieve VR-installatie op een evenement in Birmingham.',en:'Visitors experience an interactive VR installation at an event in Birmingham.',fr:'Des visiteurs découvrent une installation VR interactive lors d’un événement à Birmingham.'}[lang];
    document.querySelector('.offers').setAttribute('aria-label', {nl:'Drie concepten',en:'Three concepts',fr:'Trois concepts'}[lang]);
    document.querySelector('.concept img').alt = {nl:'Bezoekers gaan in gesprek met de digitale Mercator op een festival.',en:'Visitors talk with the digital Mercator at a festival.',fr:'Des visiteurs échangent avec Mercator numérique lors d’un festival.'}[lang];
    document.querySelectorAll('.lang-btn').forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
    if (persist) try { localStorage.setItem('executxr-site-lang', lang); } catch (_) {}
  }
  document.querySelectorAll('.lang-btn').forEach(function (button) { button.addEventListener('click', function () { setLang(button.dataset.lang, true); }); });
  // Match the homepage and team page for visitors without a saved preference.
  var initial = 'en';
  try { var saved = localStorage.getItem('executxr-site-lang'); if (['en','nl','fr'].includes(saved)) initial = saved; } catch (_) {}
  setLang(initial, false);
}());
