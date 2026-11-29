/* Match the site's EN/NL/FR controls without changing stable HubSpot field values. */
(function () {
  'use strict';
  var copy = [
    ["Families & kinderen", "Family & kids", "Familles & enfants"],
    ["Spelen, ontdekken,", "Play, discover,", "Jouer, découvrir,"],
    ["samen verwonderen.", "get inspired together.", "s’émerveiller ensemble."],
    ["Maak een plek waar kinderen en volwassenen samen technologie ontdekken. Combineer games, demonstraties en interactieve activiteiten op tablets, VR-headsets en gewone smart-tv’s.", "Create a place where children and adults discover technology together. Combine games, demos and hands-on activities across tablets, VR headsets and regular smart TVs.", "Créez un espace où enfants et adultes découvrent la technologie ensemble. Associez jeux, démonstrations et activités interactives sur tablettes, casques VR et téléviseurs connectés classiques."],
    ["Bespreek uw inspiratiezone", "Discuss your discovery zone", "Parlons de votre espace découverte"],
    ["Samen ontdekken met tablets en grote schermen in de Mercator-ervaring.", "Shared discovery with tablets and large screens in the Mercator experience.", "Découvrir ensemble avec des tablettes et de grands écrans dans l’expérience Mercator."],
    ["Bezoekers gebruiken tablets voor een interactieve ervaring met grote schermen.", "Visitors use tablets in an interactive experience with large screens.", "Des visiteurs utilisent des tablettes dans une expérience interactive avec de grands écrans."],
    ["Van nieuwsgierigheid naar uitproberen.", "Turn curiosity into participation.", "Transformer la curiosité en participation."],
    ["Voor festivals, musea, familiedagen en publieke evenementen. Een combinatie van activiteiten geeft bezoekers verschillende manieren om mee te doen, op hun eigen tempo.", "For festivals, museums, family days and public events. A mix of activities gives visitors different ways to join in, at their own pace.", "Pour les festivals, musées, journées familiales et événements publics. Des activités variées permettent à chacun de participer à son rythme."],
    ["Spelen en proberen", "Play and try", "Jouer et essayer"],
    ["Korte games en eenvoudige uitdagingen nodigen uit om meteen mee te doen. Kinderen en volwassenen kunnen samen ontdekken en vergelijken.", "Short games and simple challenges invite people to get involved straight away. Children and adults can discover and compare together.", "Des jeux courts et des défis simples invitent à participer immédiatement. Enfants et adultes peuvent découvrir et comparer ensemble."],
    ["Kijken en vragen", "Watch and ask", "Observer et questionner"],
    ["Demonstraties maken nieuwe technologie tastbaar. Hosts geven uitleg, beantwoorden vragen en helpen bezoekers op weg.", "Demos make new technology tangible. Hosts explain, answer questions and help visitors get started.", "Les démonstrations rendent les nouvelles technologies concrètes. Les animateurs expliquent, répondent aux questions et accompagnent les premiers pas."],
    ["Verschillende manieren om mee te doen", "Different ways to join in", "Plusieurs façons de participer"],
    ["Gebruik tablets voor individuele interactie, smart-tv’s voor gedeelde games en demonstraties, en headsets voor passende VR-ervaringen. Stem activiteiten en begeleiding af op de leeftijden van uw publiek.", "Use tablets for individual interaction, smart TVs for shared games and demos, and headsets for suitable VR experiences. Match activities and guidance to your audience’s ages.", "Utilisez les tablettes pour les interactions individuelles, les téléviseurs connectés pour les jeux et démonstrations partagés, et les casques pour des expériences VR adaptées. Ajustez les activités et l’accompagnement aux âges du public."],
    ["In de praktijk: FTI", "In practice: FTI", "En pratique : FTI"],
    ["150 m² om te ontdekken.", "150 m² of discovery.", "150 m² de découverte."],
    ["Bij FTI realiseerden we een zone van 150 m² met games, inspiratie en demonstraties. Tablets, VR-headsets en gewone smart-tv’s vormden samen één plek om technologie te ontdekken.", "At FTI, we created a 150 m² zone with games, inspiration and demos. Tablets, VR headsets and regular smart TVs came together in one space to discover technology.", "À FTI, nous avons créé un espace de 150 m² mêlant jeux, inspiration et démonstrations. Tablettes, casques VR et téléviseurs connectés classiques formaient un lieu commun de découverte technologique."],
    ["Uw zone op maat", "Shape your own zone", "Un espace à votre mesure"],
    ["We stemmen de inhoud, activiteiten, apparatuur en begeleiding af op uw thema, publiek en beschikbare ruimte. De FTI-zone is een voorbeeld; de schaal en invulling van uw project bepalen we samen.", "We match the content, activities, equipment and hosting to your theme, audience and available space. The FTI zone is an example; we shape the scale and programme of your project together.", "Nous adaptons les contenus, activités, équipements et l’accueil à votre thème, votre public et votre espace. La zone FTI est un exemple ; nous définissons ensemble l’ampleur et le programme de votre projet."],
    ["Is wetenschap uw vertrekpunt?", "Starting with a science story?", "Votre point de départ est scientifique ?"],
    ["Ontdek wetenschapscommunicatie", "Explore science communication", "Découvrir la communication scientifique"],
    ["Vertel ons over uw evenement, de leeftijden van uw publiek, uw beschikbare ruimte en gewenste datum.", "Tell us about your event, your audience’s ages, your available space and preferred date.", "Parlez-nous de votre événement, des âges de votre public, de l’espace disponible et de la date souhaitée."],

    ["Erfgoed & collecties", "Heritage & collections", "Patrimoine & collections"],
    ["Breng verborgen verhalen", "Bring hidden stories", "Faites découvrir"],
    ["naar een breed publiek.", "to a wider audience.", "des histoires méconnues."],
    ["Uw collectie bevat meer dan u kunt tentoonstellen. Maak objecten in het depot, archiefmateriaal en verdwenen plekken toegankelijk met interactieve ervaringen.", "Your collection holds more than you can display. Help people discover objects in storage, archive material and places that no longer exist through interactive experiences.", "Votre collection dépasse ce que vous pouvez exposer. Faites découvrir les objets en réserve, les archives et les lieux disparus grâce à des expériences interactives."],
    ["Bespreek uw collectie", "Discuss your collection", "Parlons de votre collection"],
    ["Voorbij de vitrines.", "Beyond the display cases.", "Au-delà des vitrines."],
    ["Voor musea, erfgoedsites, archieven en collectiebeheerders die hun verhalen met meer mensen willen delen.", "For museums, heritage sites, archives and collection teams who want to share their stories with more people.", "Pour les musées, sites patrimoniaux, archives et équipes de conservation qui souhaitent partager leurs récits avec un public plus large."],
    ["Open het depot", "Open up the stores", "Ouvrir les réserves"],
    ["Maak een selectie van objecten die zelden te zien zijn. Laat bezoekers details verkennen en ontdekken waarom ze ertoe doen, zonder alles fysiek te moeten tentoonstellen.", "Select objects that are rarely seen. Let visitors explore their details and discover why they matter, without having to put everything on physical display.", "Sélectionnez des objets rarement montrés. Laissez les visiteurs en explorer les détails et découvrir leur importance sans devoir tout exposer physiquement."],
    ["Maak het verhaal toegankelijk", "Make the story accessible", "Rendre le récit accessible"],
    ["Verbind objecten met mensen, plekken en het dagelijks leven. Geef nieuwsgierige bezoekers een ingang, ook zonder voorkennis.", "Connect objects with people, places and everyday life. Give curious visitors a way in, even without prior knowledge.", "Reliez les objets aux personnes, aux lieux et à la vie quotidienne. Offrez une porte d’entrée aux visiteurs curieux, même sans connaissances préalables."],
    ["Bereik mensen buiten uw muren", "Reach beyond your walls", "Toucher un public hors les murs"],
    ["Breng een selectie naar scholen, bibliotheken of evenementen. Werk samen met uw collectie-experts aan context, beeldrechten en een passende presentatie.", "Take a selection to schools, libraries or events. Work with your collection experts on context, image rights and an appropriate presentation.", "Présentez une sélection dans les écoles, bibliothèques ou événements. Travaillez avec vos spécialistes sur le contexte, les droits des images et une présentation adaptée."],
    ["Uw collectie bepaalt het verhaal. Het format volgt uw publiek, materiaal en locatie.", "Your collection shapes the story. The format follows your audience, material and setting.", "Votre collection donne forme au récit. Le format dépend de votre public, de vos ressources et du lieu."],
    ["Vertel ons welke collectie of erfgoedplek u toegankelijk wilt maken, voor wie en wanneer.", "Tell us which collection or heritage site you want to open up, who you want to reach and when.", "Dites-nous quelle collection ou quel site patrimonial vous souhaitez faire découvrir, à quel public et quand."],

    ['Optioneel: tweedelijns technische ondersteuning. Scope en beschikbaarheid worden in uw offerte vastgelegd.', 'Optional: second-line technical support, with scope and availability agreed in your quote.', 'En option : assistance technique de deuxième niveau, avec périmètre et disponibilité définis dans votre devis.'],
    ['Tweedelijns technische ondersteuning toevoegen (optioneel)', 'Add second-line technical support (optional)', 'Ajouter une assistance technique de deuxième niveau (facultatif)'],
    ['Voor problemen die escalatie vragen, kunt u tweedelijns technische ondersteuning aan uw hostingaanvraag toevoegen.', 'For issues that need escalation, second-line technical support can be added to your hosting request.', 'Pour les problèmes nécessitant une escalade, vous pouvez ajouter une assistance technique de deuxième niveau à votre demande d’accompagnement.'],
    ['Hospitality & professionele hosts', 'Hospitality & professional hosts', 'Accueil et accompagnement VR'],
    ['Sterke ervaringen', 'Great experiences', 'Les grandes expériences'],
    ['verdienen sterke hosts.', 'need great hosts.', 'méritent un accueil professionnel.'],
    ['Een warm welkom, een comfortabele headset en iemand die de ervaring kent. Onze hosts begeleiden uw bezoekers en houden uw VR-evenement in beweging.', 'A warm welcome, a comfortable headset and someone who knows the experience. Our hosts guide your visitors and keep your VR event running smoothly.', 'Un accueil chaleureux, un casque confortable et une personne qui connaît l’expérience. Nos hôtes accompagnent vos visiteurs et assurent le bon déroulement de votre événement VR.'],
    ['Halve dag (4 uur)', 'Half day (4 hours)', 'Demi-journée (4 heures)'],
    ['Volledige dag (8 uur)', 'Full day (8 hours)', 'Journée complète (8 heures)'],
    ['Per host, exclusief btw. Inhoudelijke briefing, voorbereiding en verplaatsingen binnen België inbegrepen.', 'Per host, excluding VAT. Content briefing, preparation and travel within Belgium included.', 'Par hôte, hors TVA. Briefing sur le contenu, préparation et déplacements en Belgique inclus.'],
    ['Meerdaagse en terugkerende programma’s op aanvraag. Internationale opdrachten worden apart geoffreerd.', 'Multi-day and recurring programmes on request. International deployments quoted separately.', 'Programmes sur plusieurs jours et récurrents sur demande. Interventions internationales sur devis séparé.'],
    ['Nederlands en Engels. Frans op aanvraag.', 'Dutch and English. French available on request.', 'Néerlandais et anglais. Français disponible sur demande.'],
    ['Niet zeker hoeveel hosts u nodig hebt? We adviseren op basis van uw headsets, sessieduur en bezoekersstroom.', 'Not sure how many hosts you need? We advise based on your headsets, session length and visitor flow.', 'Vous hésitez sur le nombre d’hôtes ? Nous vous conseillons selon vos casques, la durée des sessions et le flux de visiteurs.'],
    ['Hosts voor uw volgende evenement', 'Hosts for your next event', 'Des hôtes pour votre prochain événement'],
    ['Evenementdata of periode', 'Event dates or period', 'Dates ou période de l’événement'],
    ['Formule', 'Format', 'Formule'],
    ['Help mij kiezen', 'Help me choose', 'Aidez-moi à choisir'],
    ['Meerdaags', 'Multi-day', 'Plusieurs jours'],
    ['Terugkerend programma', 'Recurring programme', 'Programme récurrent'],
    ['Gewenst aantal hosts', 'Hosts needed', 'Nombre d’hôtes souhaité'],
    ['(indien bekend)', '(if known)', '(si connu)'],
    ['Headsets, talen of andere wensen', 'Headsets, languages or other requirements', 'Casques, langues ou autres besoins'],
    ['Mensen maken de ervaring.', 'People make the experience work.', 'L’humain fait vivre l’expérience.'],
    ['Van welkom tot overdracht.', 'From welcome to handoff.', 'De l’accueil à la mise en relation.'],
    ['Ontvangen en installeren', 'Welcome and fit', 'Accueillir et équiper'],
    ['Stel nieuwe bezoekers op hun gemak. Pas headsets aan, leg de bediening uit en zorg voor hygiëne tussen de sessies.', 'Help first-time visitors feel at ease. Fit headsets, explain the controls and maintain hygiene between sessions.', 'Mettez les nouveaux visiteurs à l’aise. Ajustez les casques, expliquez les commandes et assurez l’hygiène entre les sessions.'],
    ['Begeleiden en laten doorstromen', 'Guide and keep things moving', 'Accompagner et fluidifier'],
    ['Begeleid de ervaring, wissel batterijen, los technische problemen op en beheer wachtrijen en sessietiming.', 'Cue the experience, handle battery swaps and technical hiccups, and manage queues and session timing.', 'Guidez l’expérience, changez les batteries, gérez les petits problèmes techniques, les files et le rythme des sessions.'],
    ['Nabespreken en verbinden', 'Debrief and connect', 'Échanger et créer le contact'],
    ['Verzamel reacties, nodig uit tot een gesprek en breng bezoekers terug naar uw team. Feedback na het evenement verbetert de volgende inzet.', 'Capture reactions, invite a conversation and hand visitors back to your team. Post-event feedback helps improve the next deployment.', 'Recueillez les réactions, engagez la conversation et remettez les visiteurs en relation avec votre équipe. Les retours après l’événement améliorent les prochaines interventions.'],
    ['Voorbereid op uw ervaring.', 'Prepared for your experience.', 'Préparés pour votre expérience.'],
    ['Elke host krijgt een inhoudelijke briefing, een technische walkthrough en een leidraad voor uw opstelling.', 'Every host receives a content briefing, a technical walkthrough and a delivery guide for your setup.', 'Chaque hôte reçoit un briefing sur le contenu, une prise en main technique et un guide d’accompagnement adapté à votre installation.'],
    ['Uw aanvraag is een beschikbaarheidsvraag. We bevestigen de bezetting, scope en offerte voordat u boekt.', 'Your enquiry is an availability request. We confirm staffing, scope and the quote before booking.', 'Votre demande porte sur la disponibilité. Nous confirmons l’équipe, le périmètre et le devis avant la réservation.'],
    ['Voeg een professionele host toe', 'Add a professional host', 'Ajoutez un hôte professionnel'],
    ['VR-headsets huren', 'Rent VR headsets', 'Louer des casques VR'],
    ['Extra gegevens (optioneel)', 'Extra details (optional)', 'Informations complémentaires (facultatif)'],
    ['VR-headsetverhuur', 'VR headset rental', 'Location de casques VR'],
    ['Huur eventklare', 'Rent event-ready', 'Louez des casques'],
    ['Quest 3-headsets.', 'Quest 3 headsets.', 'Quest 3 prêts à l’emploi.'],
    ['€99 per kit per week', '€99 per kit per week', '99 € par kit et par semaine'],
    ['Exclusief btw. Minimale huurperiode: één week.', 'Excluding VAT. Minimum rental: one week.', 'Hors TVA. Location minimale : une semaine.'],
    ['Een complete, geconfigureerde VR-kit voor uw evenement, demonstratie of training.', 'A complete, configured VR kit for your event, demonstration or training.', 'Un kit VR complet et configuré pour votre événement, démonstration ou formation.'],
    ['Meta Quest 3 (512 GB) met controllers', 'Meta Quest 3 (512 GB) with controllers', 'Meta Quest 3 (512 Go) avec contrôleurs'],
    ['BoboVR S3 Pro-hoofdband, B100-batterij en C3-draagkoffer', 'BoboVR S3 Pro head strap, B100 battery and C3 carry case', 'Sangle BoboVR S3 Pro, batterie B100 et mallette C3'],
    ['Voorbereid en getest, met technische ondersteuning en vervanging bij defecten', 'Prepared and tested, with technical support and replacement for defects', 'Préparé et testé, avec assistance technique et remplacement en cas de défaut'],
    ['Levering, installatie ter plaatse en content laden zijn aanvullend beschikbaar. Een waarborg of verzekering kan van toepassing zijn.', 'Delivery, on-site setup and content loading are available as add-ons. A deposit or insurance may apply.', 'Livraison, installation sur place et chargement de contenus sont disponibles en supplément. Une caution ou une assurance peut être requise.'],
    ['Bekijk de volledige productfiche (PDF)', 'View the full product sheet (PDF)', 'Consulter la fiche produit complète (PDF)'],
    ['Hoeveel headsets, en wanneer?', 'How many headsets, and when?', 'Combien de casques, et quand ?'],
    ['Vraag beschikbaarheid aan. We bevestigen uw aanvraag met een offerte.', 'Request availability. We will confirm your request with a quote.', 'Demandez la disponibilité. Nous confirmerons votre demande par un devis.'],
    ['Geschat aantal headsets', 'Estimated number of headsets', 'Nombre estimé de casques'],
    ['Data of huurperiode', 'Dates or rental period', 'Dates ou période de location'],
    ['Locatie of stad', 'Venue or city', 'Lieu ou ville'],
    ['Applicatie, ervaring of extra wensen', 'Application, experience or other requirements', 'Application, expérience ou autres besoins'],
    ['Vraag beschikbaarheid', 'Request availability', 'Demander la disponibilité'],
    ['Tarieven voor langere huurperiodes', 'Rates for longer rentals', 'Tarifs pour les locations plus longues'],
    ['Per kit, per week, exclusief btw', 'Per kit, per week, excluding VAT', 'Par kit, par semaine, hors TVA'],
    ['Minimumverbintenis', 'Minimum commitment', 'Engagement minimum'],
    ['Korting', 'Discount', 'Réduction'],
    ['Weekprijs', 'Weekly rate', 'Tarif hebdomadaire'],
    ['1 week', '1 week', '1 semaine'], ['4 weken', '4 weeks', '4 semaines'], ['13 weken', '13 weeks', '13 semaines'], ['26 weken', '26 weeks', '26 semaines'], ['52 weken', '52 weeks', '52 semaines'],
    ['Het tarief hangt af van de minimale vastgelegde huurduur en wordt bij ondertekening voor de volledige huurperiode vastgelegd.', 'The rate depends on the minimum committed duration and is fixed for the full rental period at contract signature.', 'Le tarif dépend de la durée minimale engagée et est fixé pour toute la période de location à la signature du contrat.'],
    ['Uw aanvraag is geen bevestigde boeking. We bevestigen beschikbaarheid, prijs, levering of afhaling en retourvoorwaarden voordat u beslist.', 'Your request is not a confirmed booking. We confirm availability, price, delivery or collection and return terms before you decide.', 'Votre demande ne constitue pas une réservation confirmée. Nous confirmons disponibilité, prix, livraison ou retrait et conditions de retour avant votre décision.'],
    ['Ook een interactieve ervaring nodig?', 'Need an interactive experience too?', 'Besoin aussi d’une expérience interactive ?'],
    ['Uw aanvraag is ontvangen. We nemen contact op om de beschikbaarheid en uw offerte te bevestigen.', 'Your request has been received. We will contact you to confirm availability and your quote.', 'Votre demande a été reçue. Nous vous contacterons pour confirmer la disponibilité et votre devis.'],
    ['Alle concepten', 'All concepts', 'Tous les concepts'],
    ['Bekijk ook', 'Explore more', 'À découvrir aussi'],
    ['Ontdek dit concept', 'Explore this concept', 'Découvrez ce concept'],
    ['Past dit bij uw publiek?', 'Is this right for your audience?', 'Est-ce adapté à votre public ?'],
    ['voor onderwijs en overheid.', 'for education and government.', 'pour l’enseignement et le secteur public.'],
    ['Wetenschapscommunicatie', 'Science communication', 'Communication scientifique'],
    ['Maak complexe wetenschap', 'Make complex science', 'Rendez les sciences complexes'],
    ['begrijpelijk en tastbaar.', 'understandable and tangible.', 'compréhensibles et concrètes.'],
    ['Laat mensen uw onderzoek ontdekken, vragen stellen en zelf ervaren waarom het ertoe doet. Voor onderzoeksgroepen, universiteiten en organisaties met een wetenschappelijk verhaal.', 'Let people discover your research, ask questions and experience why it matters. For research groups, universities and organisations with a scientific story to tell.', 'Permettez au public de découvrir vos recherches, de poser des questions et de comprendre leur importance. Pour les équipes de recherche, universités et organisations porteuses d’un récit scientifique.'],
    ['Bespreek uw wetenschappelijke verhaal', 'Discuss your science story', 'Parlons de votre récit scientifique'],
    ['Een wetenschappelijk verhaal als interactieve evenementenbeleving.', 'A scientific story brought to life as an interactive event experience.', 'Un récit scientifique mis en scène dans une expérience événementielle interactive.'],
    ['Van onderzoek naar begrip.', 'From research to understanding.', 'De la recherche à la compréhension.'],
    ['Bereik het publiek dat voor uw onderzoek telt: burgers, leerlingen, professionals, beleidsmakers of mogelijke partners. We beginnen bij wat zij moeten begrijpen en onthouden.', 'Reach the people who matter to your research: the public, students, professionals, policymakers or potential partners. We start with what they need to understand and remember.', 'Touchez les publics qui comptent pour vos recherches : citoyens, élèves, professionnels, décideurs ou partenaires potentiels. Nous partons de ce qu’ils doivent comprendre et retenir.'],
    ['Publiekswerking', 'Public engagement', 'Médiation scientifique'],
    ['Maak een complex onderwerp toegankelijk op een open dag, in een museum of tijdens een wetenschapsfestival.', 'Make a complex subject accessible at an open day, in a museum or at a science festival.', 'Rendez un sujet complexe accessible lors de portes ouvertes, dans un musée ou pendant un festival scientifique.'],
    ['Onderzoek delen', 'Research dissemination', 'Diffusion de la recherche'],
    ['Geef onderzoeksresultaten een vorm die uitnodigt tot vragen en gesprekken met professionals, partners en beleidsmakers.', 'Present research findings in a way that invites questions and conversations with professionals, partners and policymakers.', 'Présentez les résultats de recherche sous une forme qui invite aux questions et aux échanges avec les professionnels, partenaires et décideurs.'],
    ['Een boodschap die blijft', 'A message that stays', 'Un message qui reste'],
    ['Stem inhoud en interactie af met uw experts. Bepaal vooraf wat u wilt meten, zoals bereik, betrokkenheid of begrip.', 'Shape the content and interaction with your experts. Agree in advance what to measure, such as reach, engagement or understanding.', 'Construisez le contenu et les interactions avec vos experts. Définissez au préalable ce que vous souhaitez mesurer : portée, engagement ou compréhension.'],
    ['Kies de vorm die past.', 'Choose the format that fits.', 'Choisissez le format adapté.'],
    ['Wetenschapscommunicatie is het doel. De juiste vorm hangt af van uw boodschap, publiek en locatie.', 'Science communication is the goal. The right format depends on your message, audience and setting.', 'La communication scientifique est l’objectif. Le format dépend de votre message, de votre public et du lieu.'],
    ['Laat bezoekers vragen stellen aan een digitaal personage over uw onderwerp.', 'Let visitors ask a digital character questions about your subject.', 'Laissez les visiteurs interroger un personnage numérique sur votre sujet.'],
    ['Maak een plek of omgeving digitaal toegankelijk en verkenbaar.', 'Make a place or environment digitally accessible and explorable.', 'Rendez un lieu ou un environnement accessible et explorable grâce au numérique.'],
    ['Laat een groot evenementenpubliek uw verhaal in vijf minuten beleven.', 'Let a large event audience experience your story in five minutes.', 'Faites vivre votre récit en cinq minutes à un large public événementiel.'],
    ['Vertel ons welk onderzoek of wetenschappelijk onderwerp u wilt delen, met wie en wanneer.', 'Tell us which research or scientific subject you want to share, with whom and when.', 'Dites-nous quelles recherches ou quel sujet scientifique vous souhaitez partager, avec qui et quand.'],
    ['Een wetenschappelijk verhaal te vertellen?', 'Have a scientific story to tell?', 'Un récit scientifique à partager ?'],
    ['Ontdek hoe deze formats uw onderzoek begrijpelijk en tastbaar maken.', 'Discover how these formats make your research understandable and tangible.', 'Découvrez comment ces formats rendent vos recherches compréhensibles et concrètes.'],
    ['Ontdek wetenschapscommunicatie', 'Explore science communication', 'Découvrez la communication scientifique'],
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
  // Accept any authored display language while keeping field values unchanged.
  var byText = new Map();
  copy.forEach(function (row) { row.forEach(function (text) { byText.set(text, row); }); });
  var pageMetaElement = document.getElementById('concept-page-meta');
  var pageMeta = pageMetaElement ? JSON.parse(pageMetaElement.textContent) : null;
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var nodes = [], node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script, style')) continue;
    var row = byText.get(node.textContent.trim());
    if (row) nodes.push({ node: node, row: row, space: node.textContent.match(/^(\s*)[\s\S]*?(\s*)$/) });
  }
  function setLang(lang, persist) {
    if (!['nl', 'en', 'fr'].includes(lang)) return;
    var column = {nl: 0, en: 1, fr: 2}[lang];
    nodes.forEach(function (item) { item.node.textContent = item.space[1] + item.row[column] + item.space[2]; });
    document.documentElement.lang = lang;
    document.title = {nl:'Maak uw verhaal beleefbaar | ExecutXR',en:'Bring your story to life | ExecutXR',fr:'Donnez vie à votre récit | ExecutXR'}[lang];
    if (pageMeta && pageMeta[lang]) {
      document.title = pageMeta[lang][0];
      document.querySelector('meta[name="description"]').content = pageMeta[lang][1];
      document.querySelector('meta[property="og:title"]').content = pageMeta[lang][0];
      document.querySelector('meta[property="og:description"]').content = pageMeta[lang][1];
    }
    document.querySelector('.nav').setAttribute('aria-label', {nl:'Hoofdnavigatie',en:'Main navigation',fr:'Navigation principale'}[lang]);
    document.querySelector('.lang-switch').setAttribute('aria-label', {nl:'Taal',en:'Language',fr:'Langue'}[lang]);
    if (document.querySelector('.concept-links')) document.querySelector('.concept-links').setAttribute('aria-label', {nl:'Kies een concept',en:'Choose a concept',fr:'Choisissez un concept'}[lang]);
    if (document.querySelector('#interactive-reconstruction img, [data-image=interactive-reconstruction]')) document.querySelector('#interactive-reconstruction img, [data-image=interactive-reconstruction]').alt = {nl:'Historische prent van het kasteel van Rupelmonde, met torens en een slotgracht.',en:'Historical illustration of Rupelmonde Castle with towers and a moat.',fr:'Illustration historique du château de Rupelmonde, avec ses tours et ses douves.'}[lang];
    if (document.querySelector('#interactive-journey img, [data-image=interactive-journey]')) document.querySelector('#interactive-journey img, [data-image=interactive-journey]').alt = {nl:'Bezoekers beleven een interactieve VR-installatie op een evenement in Birmingham.',en:'Visitors experience an interactive VR installation at an event in Birmingham.',fr:'Des visiteurs découvrent une installation VR interactive lors d’un événement à Birmingham.'}[lang];
    if (document.querySelector('.offers')) document.querySelector('.offers').setAttribute('aria-label', {nl:'Drie concepten',en:'Three concepts',fr:'Trois concepts'}[lang]);
    if (document.querySelector('#digital-character img, [data-image=digital-character]')) document.querySelector('#digital-character img, [data-image=digital-character]').alt = {nl:'Bezoekers gaan in gesprek met de digitale Mercator op een festival.',en:'Visitors talk with the digital Mercator at a festival.',fr:'Des visiteurs échangent avec Mercator numérique lors d’un festival.'}[lang];
    if (document.querySelector('[data-image=science]')) document.querySelector('[data-image=science]').alt = {nl:'Een interactieve wetenschapsbeleving op een evenement in Birmingham.',en:'An interactive science experience at an event in Birmingham.',fr:'Une expérience scientifique interactive lors d’un événement à Birmingham.'}[lang];
    if (document.querySelector('[data-image=family]')) document.querySelector('[data-image=family]').alt = {"nl": "Bezoekers gebruiken tablets voor een interactieve ervaring met grote schermen.", "en": "Visitors use tablets in an interactive experience with large screens.", "fr": "Des visiteurs utilisent des tablettes dans une expérience interactive avec de grands écrans."}[lang];
    if (document.querySelector('[data-image=hospitality]')) document.querySelector('[data-image=hospitality]').alt = {nl:'Hosts helpen bezoekers een interactieve ervaring te ontdekken op een festival.',en:'Hosts help visitors explore an interactive experience at a festival.',fr:'Des hôtes aident les visiteurs à découvrir une expérience interactive lors d’un festival.'}[lang];
    document.querySelectorAll('.lang-btn').forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
    if (persist) try { localStorage.setItem('executxr-site-lang', lang); } catch (_) {}
  }
  document.querySelectorAll('.lang-btn').forEach(function (button) { button.addEventListener('click', function () { setLang(button.dataset.lang, true); }); });
  // Match the homepage and team page for visitors without a saved preference.
  var initial = 'en';
  try { var saved = localStorage.getItem('executxr-site-lang'); if (['en','nl','fr'].includes(saved)) initial = saved; } catch (_) {}
  setLang(initial, false);
}());
