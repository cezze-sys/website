/* =====================================================================
   ALL PROJECTS LIVE HERE.
   To add a project: copy one block { ... }, paste it at the top of the
   list, and change the fields. The Work page and each project's own
   page (<slug>.html) are built from this list. The project pages are made
   by build.js, which GitHub runs by itself after every push.

   Fields
   - slug      unique id, lowercase-with-dashes (used in the URL)
   - title, year
   - with      who you made it with (optional), shown as a credit line
   - role      your role (optional)
   - type      one or more of: "performance", "video", "workshop", "research"
   - image     main image in assets/img/
   - summary   one or two sentences for the Work page
   - text      longer text for the project page (array = paragraphs, optional)
   - quote     { text, by } (optional)
   - focus     which part of the image to keep in the Work grid crop: "top", "center" or "bottom" (optional)
   - videoFile video in assets/video/, shown at the top of the project page (optional)
   - images    extra images for the project page (optional)
   - video     YouTube video id (optional)
   - vimeo     Vimeo video id (optional)
   - award     prize or selection, shown as a badge (optional)
   - credits   full team, shown on the project page (optional)
   - chat      name of a chat file in assets/chats/ (optional)
   - links     [{ label, url }] (optional)
   - hidden    true = keep the data but don't show it on the site
   ===================================================================== */

/* Homepage background image (a file in assets/img/). */
window.HOME_IMAGE = "eish-home.webp";   // the old sun was "argumented-reality.webp"

window.PROJECTS = [
  {
    slug: "everything-is-still-here",
    title: "Everything is still here",
    year: 2026,
    type: ["video", "research"],
    image: "eish-nobody-needed-me.webp",
    videoFile: "everything-is-still-here.mp4",
    images: ["eish-installation-1.webp"],
    summary: "Nostalgia for 2026: an interactive video installation that shows the present as if it were already a distant past.",
    text: [
      "Everything is still here imagines nostalgia for 2026, showing the present as if it were already a distant past. Everyday footage becomes dreamlike memory through visual distortion and an intimate voice-over, building on research into internet aesthetics such as dreamcore, weirdcore and nostalgiacore.",
      "The work asks how digital images shape, distort and replace our memories, moving from a constructed, mediated nostalgia toward a gamified and monetised one: nostalgia as a commodity. Nothing on screen tells you what to feel; the critique sits in the form.",
      "An interactive video installation, watched with headphones. There is no fixed start: walk in whenever you like and stay as long as you want.",
      "Shown at Mutation Festival, 20–22 November 2026. Still in development."
    ],
    links: [{ label: "Mutation Festival", url: "https://www.mutationfest.be/nl/program/e5a99ceb-3137-45e8-accb-3bdd50a63883" }]
  },
  {
    slug: "21-ways",
    title: "21 Ways to Make Housing Affordable 4 Ever",
    year: 2026,
    with: "corpo ration incoöperated",
    award: "Prize winner · DEMOT counter-competition",
    type: ["video", "research"],
    image: "21-ways-poster.webp",
    focus: "top",
    summary: "A video essay on the largest property sale in Belgian history, and 21 ways to make housing affordable forever. One of four prize winners of the DEMOT counter-competition.",
    text: [
      "A 13-minute video essay on the 2023 sale of 21 former European Commission buildings in Brussels, the largest property sale in Belgian history. The film argues that unaffordable housing is not an unfortunate crisis but the result of deliberate political choices in policy, markets and law.",
      "It was made for the DEMOT Affordable Housing Plan, a counter-competition by 21 Buildings that asked how two of those buildings, Rue de Mot 24 and 28, could become permanently affordable housing. Our entry sets out 21 strategies, some political, some impossible, including a renovation plan that would finance vacant buildings through the future stabilised rents of social tenants. At its centre is a lectern on wheels shaped like the building, displaced from its institutional setting.",
      "Out of 53 entries from eight countries, the project was one of four prize winners (€2,000 each, unranked). The jury (Thomas Bellinck, Arno Brandlhuber, Geert De Pauw, Lisa De Visscher and Tamino Kuny) noted how it turns the question back on the room, and how it opens a reflection on political will and public debate."
    ],
    quote: { text: "One of the most realistic proposals and certainly the funniest.", by: "DEMOT jury report, 2026" },
    credits: "Thessa Krüger, Eimi Leggett, Vittorio Romieri, Ferre Vander Elst, Vincent Vergote, Mumtaaz Viaene, Cesar Vromman",
    vimeo: "1212019691",
    links: [
      { label: "Jury report (PDF)", url: "https://freight.cargo.site/m/D3126527017824562479362702870261/016_DEMOT_JuryReport_UPLOAD.pdf" },
      { label: "Project on 21 Buildings", url: "https://21.brussels/moth-by-vittorio-romieri,-thessa-kr%C3%BCger,-mumtaaz-viaene,-cesar-vromman,-ferre-vander-elst,-eimi-leggett" },
      { label: "corpo ration incoöperated", url: "https://corpo-ration.online/21ways/" },
      { label: "@corpo_ration_inc on Instagram", url: "https://www.instagram.com/corpo_ration_inc/" }
    ]
  },
  {
    slug: "hors-service",
    title: "Hors Service",
    year: 2026,
    with: "corpo ration incoöperated",
    type: ["video"],
    image: "hors-service.webp",
    focus: "top",
    summary: "Two reporters wander a European Commission building kept running by its staff in the middle of the largest property sale in Brussels' history.",
    text: [
      "Amidst the largest property sale in Brussels' history, one of the European Commission buildings involved was kept operational by a dedicated staff of star-collared workers. As two reporters wander its corridors in search of a manager, they guide us through this isolated world where self-organised routines and roles are laid bare.",
      "Hors Service explores how institutional spaces are performed, sustained, and quietly reshaped by those who occupy them. What happens if bureaucracy transforms workers into NPCs?"
    ],
    images: ["hors-service-premiere-1.webp"],
    links: [{ label: "corpo ration inc. on Instagram", url: "https://www.instagram.com/corpo_ration_inc/" }]
  },
  {
    slug: "kopergietery-workshop",
    title: "Kopergietery workshop",
    year: 2026,
    type: ["workshop"],
    image: "kopergietery.webp",
    summary: "Three days of workshops with teenagers on digital roleplay and text-based chat improvisation.",
    text: [
      "Three days of workshops given to teenagers at the Kopergietery. We worked on digital roleplay and text-based chat improvisations.",
      "Two groups of five made a small performance at the end of the workshop days, based on the written chat improvisations. The image is a small capture of one of their chats."
    ]
  },
  {
    slug: "anxiety-loop",
    title: "Anxiety Loop",
    year: 2026,
    type: ["research"],
    image: "anxiety-chat.webp",
    summary: "Two friends try to talk about their anxiety. The chat is an endless loop, an anxiety that never gets solved.",
    text: ["Two friends try to talk about their anxiety. The chat is an endless loop, an anxiety that never gets solved."],
    chat: "anxiety-loop"
  },
  {
    slug: "balcony-talk",
    title: "Balcony Talk",
    year: 2026,
    with: "Quinten Vanagt",
    type: ["video"],
    image: "balcony.webp",
    summary: "Two avatars who appear to be businessmen have a long conversation about the state of the future.",
    text: ["Two avatars who appear to be businessmen have a long conversation about the state of the future. They seem disappointed and confused, but maybe the future has always been disappointing and confusing?"],
    video: "6dAnsOn4aAE"
  },
  {
    slug: "cabaret-ferme",
    title: "Cabaret Fermé",
    year: 2025,
    with: "TransfoCollect",
    type: ["performance"],
    image: "cabaret-ferme.webp",
    summary: "Power has gone off the rails. Time for a show! TransfoCollect opens a cabaret with its own stubborn rules and shady characters.",
    text: ["Power has gone off the rails. People are worn out and burnt out. Time for a show! TransfoCollect opens a cabaret with its own stubborn rules and shady characters. Real-time devils, exorcism and knights without a round table. Don't shoot the pianist!"],
    links: [{ label: "TransfoCollect", url: "https://www.transfocollect.com/projecten/cabaret-ferme" }]
  },
  {
    slug: "werfplaats",
    title: "Werfplaats, Festival Cement",
    year: 2025,
    type: ["research"],
    image: "werfplaats.webp",
    summary: "A week of sharing practices and trying out research: Chat Conversations at the End of the World.",
    text: ["Collective research programme hosted by Festival Cement: a week of sharing practices and trying out research. I worked on Chat Conversations at the End of the World."],
    links: [
      { label: "Festival Cement", url: "https://www.festivalcement.nl/dit-was-werfplaats-9" }
    ]
  },
  {
    slug: "how-does-the-weather-affect-you",
    title: "How Does the Weather Affect You",
    year: 2024,
    with: "Quinten Vanagt",
    type: ["video"],
    image: "annual-weather-report.webp",
    summary: "A diptych on the emotional impact of a dystopian weather forecast. Shown at Pilar for Bye Bye Humans.",
    text: [
      "How Does the Weather Affect You is a diptych exploring the emotional impact of a dystopian fantasy weather forecast. The installation simulates a futuristic waiting room: a large screen shows a weather report, while a smartphone offers a glimpse into an endless chat conversation between two friends.",
      "Shown at Pilar (Brussels) as part of Bye Bye Humans, 2024."
    ],
    quote: {
      text: "The chat conversation examines contemporary trends such as emotional numbing, self-care, anxiety and individualism. The emotions of the two friends are a direct consequence of the world they inhabit, a world reflected in the weather forecast: a hyper-weather report that magnifies the most unsettling aspects of our present: the climate catastrophe, rising authoritarianism and the mental health crisis.",
      by: ""
    },
    images: ["pilar-installation.webp"],
    video: "7mBToA89wEI",
    links: [
      { label: "Pilar: Bye Bye Humans", url: "https://pilar.brussels/nl/events/bye-bye-humans" },
      { label: "Instagram", url: "https://www.instagram.com/p/C3-B66CN4_r/?img_index=1" }
    ]
  },
  {
    slug: "kunsthumaniora-workshop",
    title: "Theatrical workshop on chat conversations",
    year: 2024,
    with: "Quinten Vanagt",
    type: ["workshop"],
    image: "kunsthumaniora-brussels-workshop.webp",
    summary: "A workshop in Ghent for students of Kunsthumaniora Brussels on the theatrical potential of chat conversations.",
    text: ["A workshop in Ghent for students of Kunsthumaniora Brussels, exploring the theatrical potential of chat conversations. Through interactive exercises we guided participants aged 13 to 18 in turning digital dialogue into performance."],
    links: [{ label: "LinkedIn post", url: "https://www.linkedin.com/posts/quinten-vanagt-75601026b_last-week-i-swapped-my-office-in-brussels-activity-7244360488078258176-EG61" }]
  },
  {
    slug: "asmr-apocalypse",
    title: "ASMR Apocalypse",
    year: 2024,
    with: "Quinten Vanagt",
    type: ["video"],
    image: "asmr.webp",
    summary: "Two video installations in a group exhibition curated by Lorenzo Csontos at Mercerie.",
    text: ["Two video installations shown in a group exhibition curated by Lorenzo Csontos at Mercerie."],
    links: [{ label: "Rundgang", url: "https://rundgang.io/?page=asmr-apocalypse" }]
  },
  {
    slug: "fest",
    title: "FEST",
    year: 2024,
    with: "TransfoCollect",
    role: "Dramaturgy and production",
    type: ["performance"],
    image: "fest.webp",
    summary: "A three-day festival in Brussels. I contributed to dramaturgy and production.",
    text: ["FEST questions, explores, challenges, plays, provokes and celebrates, connecting people, artistic practices and organisations in a new city each year. The 2024 edition was a three-day festival in Brussels, where I contributed to dramaturgy and production."],
    links: [{ label: "TransfoCollect", url: "https://www.transfocollect.com/be-nl/projecten/fest" }]
  },
  {
    slug: "urgenza-big-band",
    title: "Urgenza Big Band",
    year: 2023,
    with: "TransfoCollect",
    role: "Artistic and social team",
    type: ["performance"],
    image: "urgenza-big-band.webp",
    summary: "A cultural prophetic emergency centre, made with the residents of the Ukrainian emergency village in Mechelen.",
    text: ["TransfoCollect worked with the residents of the Ukrainian emergency village in Mechelen to create a cultural prophetic emergency centre. I was part of the artistic and social team."],
    links: [{ label: "TransfoCollect", url: "https://www.transfocollect.com/be-nl/projecten/urgenza-big-band" }]
  },
  {
    slug: "als-reuzen-sterven",
    title: "Als Reuzen Sterven",
    year: 2022,
    with: "Jan Vromman",
    type: ["video"],
    image: "als-reuzen-sterven.webp",
    summary: "A film by Jan Vromman: three generations of Vrommans and the street life around Flemish festivities.",
    text: ["In Als Reuzen Sterven (When Giants Die), director Jan Vromman tells the intimate story of three generations of Vrommans, and through it the universal story of the street life around the many festivities and parades in Flanders."],
    links: [{ label: "More info", url: "https://pleasereleaseme.be/als-reuzen-sterven-december" }]
  },
  {
    slug: "futures-lost",
    title: "Futures Lost",
    year: 2022,
    with: "Quinten Vanagt",
    type: ["performance"],
    image: "futures-lost.webp",
    summary: "A performance blending storytelling, interactive 3D environments and digital art. Master's project at KASK.",
    text: ["A theatre performance blending storytelling, interactive 3D environments and digital art, exploring the paradigm shifts and dualities of digital media and human existence. Master's project at KASK & Conservatorium."],
    links: [{ label: "CAMPO", url: "https://www.campo.nu/nl/production/23289/futures_lost_masterproef_van_cesar_vromman_quinten_vanagt" }]
  },
  {
    slug: "all-watched-over",
    title: "All Watched Over by Machines of Loving Grace",
    year: 2022,
    with: "Ezra Veldhuis & Bosse Provoost",
    role: "Dramaturgy intern",
    type: ["performance"],
    image: "allwatchedoverbymachinesoflovinggrace.webp",
    summary: "Ezra Veldhuis and Bosse Provoost on freedom and constraint in relation to technology.",
    text: ["In All Watched Over by Machines of Loving Grace, Ezra Veldhuis and Bosse Provoost explore freedom and constraint in relation to technology. I took part in the production as a dramaturgy intern."],
    links: [{ label: "Hiros", url: "https://hiros.be/en/project/all-watched-over-by-machines-of-loving-grace/" }]
  },

  /* ---- Quinten's own work: kept here, hidden from the site ---- */
  {
    slug: "master-media-art-installation",
    hidden: true,
    title: "Master project: media art installation",
    year: 2023,
    with: "Quinten Vanagt",
    type: ["video"],
    image: "master-quinten.webp",
    summary: "How digital images and information influence and transform our perception.",
    links: [{ label: "School of Arts Ghent", url: "https://schoolofartsgent.be/en/read-watch-listen/futures-lost" }]
  },
  {
    slug: "rebooted-continuum",
    hidden: true,
    title: "Rebooted Continuum",
    year: 2022,
    with: "Quinten Vanagt",
    type: ["video"],
    image: "rebooted.webp",
    summary: "Animated film selected for Junk Dump Film Festival 2022, New York."
  },
  {
    slug: "unreal-engine-workshop",
    hidden: true,
    title: "Unreal Engine workshop",
    year: 2021,
    with: "Quinten Vanagt",
    type: ["workshop"],
    image: "unreal-workshop.webp",
    summary: "A three-day workshop on interactive 3D world-building.",
    links: [{ label: "Mediakunst", url: "https://intern.mediakunst.be/projecten-en-events/unreal" }]
  }
];

/* =====================================================================
   WORK IN PROGRESS: same idea, newest first.
   ===================================================================== */
window.WIP = [
  {
    title: "Desert",
    subtitle: "Chat Conversations at the End of the World",
    featured: true,
    year: "2026",
    type: "Theatre, in development · looking for production",
    text: [
      "Desert (working title) is a theatre piece in development, set in a landscape shaped by climate change and desertification. But the desert is not only a place of scarcity. It can also be a territory where the habits and structures of the old world begin to lose their authority. What can grow among the cultural relics of the past?",
      "The piece starts from a tension: an outside world that is becoming harder to inhabit, and the technologies we use to escape, understand or manage it, from heating and cooling to video calls and digital media. Like the wasteland in J.G. Ballard's Concrete Island, this desert is made of concrete: not untouched nature, but a landscape produced by human systems and slipping out of their control.",
      "The stage becomes a theatrical playground, somewhere between sandbox, chatroom and desert. Five figures live there, some performed, some projected like mirages: the Scientist, the Student, the Child, the Anarchist and the Desert Fox, with the Sun as cosmic narrator. Their texts shift between chats, scientific reports, memes, therapy sessions, political debates, fairy tales and elegies.",
      "The chat is not a decorative medium here but a dramaturgical condition. The characters try to help each other with the language available today (coping mechanisms, motivational speech, therapeutic advice) and keep colliding with something larger than individual psychology. The conversations become moving, absurd and political at once.",
      "The work is developed through studio residencies with two performers, with chat improvisation as the central method. The performers chat with each other from inside the fiction; those conversations are spoken aloud, projected, rewritten, slowed down, translated into movement or taken apart. How does a body move when it speaks in notifications?"
    ],
    quote: { text: "YOU ARE THE DESERT. Or you are becoming the desert.", by: "The Sun, opening monologue" },
    // trailer: add  vimeo: "<id>"  or  videoFile: "<file in assets/video/>"  here when it's ready
    steps: [
      "Autumn 2026: residency at De Figuranten",
      "Now: looking for production partners"
    ],
    credits: "With performer Eimi Leggett and digital scenographer Lars Boelaerts",
    links: [
      { label: "Dossier (PDF)", url: "assets/docs/desert-dossier.pdf" },
      { label: "Residency at De Figuranten", url: "https://www.defiguranten.be/residenties/" }
    ]
  },
  {
    title: "Everything is still here",
    year: 2026,
    image: "eish-installation-2.webp",
    text: "Nostalgia for 2026, still in development. After a first work-in-progress setup at Mutation Festival (November 2026), I'm deepening the dramaturgy, pushing it from a constructed, mediated nostalgia toward a gamified, monetised one, and developing the installation further.",
    links: [{ label: "See the project", url: "everything-is-still-here.html" }]
  },
  {
    title: "Le parti du rêve du logement",
    year: 2026,
    type: "Participatory theatre, workshop phase",
    text: [
      "A participatory theatre trajectory with the group Alarm in Brussels, about housing and the right to dream of a home. The participants are not actors: the piece grows out of regular workshops (ateliers) where we play, improvise and build the material together.",
      "We watch films about collective struggles and talk about the strategies in them, and from there we are starting to invent the characters the participants want to play."
    ],
    steps: [
      "2026: workshops with the group",
      "Next: building characters and scenes"
    ]
  },
];
