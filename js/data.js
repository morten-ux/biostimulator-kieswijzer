const treatments = [
  {
    id:'rejuran', name:'Rejuran®', tag:'Repair', color:'#ED9B5A', soft:'#FBE3CC',
    worksWith:'Polynucleotiden (PN)', mainGoal:'Huidherstel en huidverjonging',
    explain:'Rejuran® herstelt je huid tot op celniveau. Poriën worden verfijnder, fijne lijntjes minder zichtbaar en de huid krijgt een gezondere, frissere uitstraling.',
    result:'Een fijnere huidstructuur, kleinere poriën, een egalere teint en een sterkere, gezondere huid.'
  },
  {
    id:'profhilo', name:'Profhilo®', tag:'Hydrate', color:'#8E9FCE', soft:'#EDF0F9',
    worksWith:'Hyaluronzuur', mainGoal:'Hydratatie en huidkwaliteit',
    explain:'Profhilo® is een krachtige hydrator die de vochtbalans herstelt en collageen en elastine stimuleert, voor een gladdere huid met meer glow.',
    result:'Een intens gehydrateerde huid, meer glow, soepelere huid en verbeterde elasticiteit.'
  },
  {
    id:'structura', name:'Profhilo® Structura', tag:'Restore', color:'#7B4A34', soft:'#E9DCD3',
    worksWith:'Hyaluronzuur (specifieke samenstelling)', mainGoal:'Herstel van volumeverlies door vetweefselveroudering',
    explain:'Profhilo® Structura herstelt volumeverlies door veroudering van het vetweefsel en geeft het gezicht weer ondersteuning.',
    result:'Meer ondersteuning van het gezicht, een subtiele lift van wangen en kaaklijn en herstel van natuurlijke contouren.'
  },
  {
    id:'sculptra', name:'Sculptra®', tag:'Rebuild', color:'#2B1810', soft:'#DCD3CC',
    worksWith:'Poly-L-melkzuur (PLLA)', mainGoal:'Collageenopbouw en versteviging',
    explain:'Sculptra® is de krachtigste collageenstimulator. Bouwt geleidelijk nieuw collageen op voor een steviger, voller en strakker gezicht.',
    result:'Geleidelijke collageenopbouw, een stevigere huid, minder verslapping en langdurige verjonging.'
  }
];

const concerns = [
  {id:'doffe_huid', label:'Doffe huid', group:'Textuur & uitstraling', scores:{rejuran:2,profhilo:3,structura:2,sculptra:2}},
  {id:'vermoeide_uitstraling', label:'Vermoeide uitstraling', group:'Textuur & uitstraling', scores:{rejuran:2,profhilo:3,structura:2,sculptra:2}},
  {id:'grove_porien', label:'Grove poriën', group:'Textuur & uitstraling', scores:{rejuran:3,profhilo:2,structura:0,sculptra:0}},
  {id:'acne_littekens', label:'Acne littekens', group:'Textuur & uitstraling', scores:{rejuran:3,profhilo:0,structura:0,sculptra:1}},
  {id:'fijne_lijntjes', label:'Fijne lijntjes', group:'Textuur & uitstraling', scores:{rejuran:2,profhilo:2,structura:2,sculptra:2}},
  {id:'droge_huid', label:'Droge huid', group:'Hydratatie & huidtype', scores:{rejuran:2,profhilo:3,structura:1,sculptra:0}},
  {id:'dunne_kwetsbare_huid', label:'Dunne, kwetsbare huid', group:'Hydratatie & huidtype', scores:{rejuran:3,profhilo:2,structura:1,sculptra:0}},
  {id:'verminderde_elasticiteit', label:'Verminderde elasticiteit', group:'Elasticiteit & verslapping', scores:{rejuran:2,profhilo:3,structura:2,sculptra:3}},
  {id:'huidverslapping', label:'Huidverslapping', group:'Elasticiteit & verslapping', scores:{rejuran:1,profhilo:2,structura:3,sculptra:3}},
  {id:'volumeverlies', label:'Verlies van gezichtsvolume', group:'Volume & contour', scores:{rejuran:0,profhilo:0,structura:3,sculptra:3}},
  {id:'contour_kaaklijn', label:'Minder contour kaaklijn of wangen', group:'Volume & contour', scores:{rejuran:0,profhilo:0,structura:3,sculptra:3}},
  {id:'preventief', label:'Preventieve anti aging', group:'Preventie', scores:{rejuran:2,profhilo:2,structura:1,sculptra:3}}
];

const BOOKING_URL = 'https://atsoap.com/nl/online-boeken?id=biostimulatie-skinbooster';
