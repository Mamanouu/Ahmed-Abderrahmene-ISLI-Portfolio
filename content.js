/* =====================================================================
   CONTENT — the only file you edit to add projects and proofs.
   ---------------------------------------------------------------------
   HOW TO ADD A PROOF (PDF, photo, video, link)
   1. Drop the file in the right folder:
        assets/projects/  → renders, photos, GIFs, short MP4s, project reports
        assets/certs/     → certificate PDFs (or JPG/PNG scans)
        assets/cursus/    → diplomas, transcripts (relevé de notes)
        assets/cv.pdf     → your CV
      Use simple names: lowercase, no spaces, no accents
      (e.g. certs/toeic-2027.pdf, projects/wing-rib-render.jpg).
   2. Copy an entry below, fill it in, and set the file path.
   3. Commit + push. GitHub Pages updates in about a minute.

   Rules
   - Text in [brackets] is shown on the site as a red placeholder.
   - { en: '…', fr: '…' } follows the EN/FR switch. A plain '…' is the same in both.
   - Leave file: '' (empty) until you have the proof: the button shows
     "proof to add" instead of a broken link.
   - Delete the placeholder entries you don't need. An empty list [ ]
     shows a short "coming soon" line.
   - Never put private documents here (ID, full grade sheets with your
     student number…): everything in this repo is public.
   ===================================================================== */
window.CONTENT = {

  /* ---------- 01 · MISSIONS (full case studies) ----------
     One object per FINISHED project (or status 'live' while you work on it).
     domain: 'AIR' | 'TRACK' | 'AIR × TRACK'
     status: 'planned' | 'live' (in progress) | 'done'                       */
  projects: [
    {
      domain: 'AIR',
      cat: { en: 'Embedded · Telemetry · Ground station', fr: 'Embarqué · Télémesure · Station sol' },
      status: 'done',
      image: 'assets/projects/rocket-avionics-bay.png',
      title: { en: 'Competition rocket avionics & ground station', fr: 'Avionique et station sol pour fusée de compétition' },
      outcome: { en: 'Built the onboard flight computer software (C++) and the ground control station (Python/C++) of a competition scientific rocket.', fr: 'Logiciel du calculateur de vol embarqué (C++) et station de contrôle au sol (Python/C++) d\'une fusée scientifique de compétition.' },
      readout: [
        { k: { en: 'Period', fr: 'Période' }, v: { en: 'Sep 2024 – Jun 2025', fr: 'Sept. 2024 – juin 2025' } },
        { k: { en: 'Onboard', fr: 'Embarqué' }, v: 'C++' },
        { k: { en: 'Ground', fr: 'Sol' }, v: 'Python · C++' }
      ],
      stack: ['C++', 'Python', 'Embedded', 'Telemetry', 'IMU', 'GPS'],
      sectors: {
        brief: { en: 'Design a complete avionics system and a ground control station for a competition scientific rocket: onboard flight computer software, data acquisition, wireless link to the ground, mission monitoring. [Competition name, team size and my role]', fr: 'Concevoir un système avionique complet et une station de contrôle au sol pour une fusée scientifique de compétition : logiciel du calculateur de vol, acquisition de données, liaison sans fil vers le sol, suivi de mission. [Nom de la compétition, taille de l\'équipe et mon rôle]' },
        method: { en: 'Embedded C++ on the flight computer for telemetry acquisition, real-time sensor processing (IMU, GPS), flight state estimation and wireless communication. Python/C++ ground station for mission monitoring and live data visualisation, housed in a dedicated box.', fr: 'C++ embarqué sur le calculateur pour l\'acquisition de télémesure, le traitement temps réel des capteurs (IMU, GPS), l\'estimation de l\'état de vol et la communication sans fil. Station sol Python/C++ pour le suivi de mission et la visualisation des données en direct, intégrée dans un boîtier dédié.' },
        results: { en: '[Flight / test results: data rate, link range, apogee, what worked]', fr: '[Résultats de vol / essais : débit, portée de la liaison, apogée, ce qui a marché]' },
        next: { en: '[What I would improve next time]', fr: '[Ce que j\'améliorerais la prochaine fois]' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/Mamanouu/Scientific-Rokcet-Ground-Control-Station' }
      ]
    },
    {
      domain: 'AIR',
      cat: { en: 'Simulation · Flight dynamics', fr: 'Simulation · Mécanique du vol' },
      status: 'live',
      image: 'assets/projects/flight-sim.png',
      title: { en: '3D flight simulator with atmospheric model', fr: 'Simulateur de vol 3D avec modèle atmosphérique' },
      outcome: { en: 'A 3D flight simulator with atmosphere and wind models, built as a test bench for aerodynamic parameters and future autopilot gain tuning.', fr: 'Un simulateur de vol 3D avec modèles d\'atmosphère et de vent, conçu comme banc d\'essai des paramètres aérodynamiques et du futur réglage des gains d\'autopilote.' },
      readout: [
        { k: { en: 'Since', fr: 'Depuis' }, v: { en: 'Feb 2024', fr: 'Févr. 2024' } },
        { k: { en: 'Atmosphere', fr: 'Atmosphère' }, v: 'ISA' },
        { k: { en: 'Language', fr: 'Langage' }, v: 'Python' }
      ],
      stack: ['Python', 'Pygame', 'NumPy', 'Flight dynamics', 'Control'],
      sectors: {
        brief: { en: 'Build a realistic 3D flight simulator to test and adjust aerodynamic parameters, as a platform for autopilot development and PID gain tuning.', fr: 'Construire un simulateur de vol 3D réaliste pour tester et ajuster les paramètres aérodynamiques, comme plateforme de développement d\'autopilote et de réglage de gains PID.' },
        method: { en: 'Rigid-body flight dynamics with an ISA atmosphere model, wind and turbulence effects, customisable aircraft parameters and real-time 3D visualisation (based on Small Unmanned Aircraft: Theory and Practice).', fr: 'Mécanique du vol corps rigide avec modèle d\'atmosphère ISA, effets de vent et de turbulence, paramètres avion personnalisables et visualisation 3D temps réel (d\'après Small Unmanned Aircraft: Theory and Practice).' },
        results: { en: '[What the simulator can do today, validation against reference data]', fr: '[Ce que le simulateur sait faire aujourd\'hui, validation par rapport à des données de référence]' },
        next: { en: 'Autopilot development and gain tuning.', fr: 'Développement de l\'autopilote et réglage des gains.' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/Mamanouu/Small-unmanned-aircraft-theory-and-practice/tree/main' }
      ]
    },
    {
      domain: 'AIR',
      cat: { en: 'Machine learning · Aeroacoustics', fr: 'Apprentissage automatique · Aéroacoustique' },
      status: 'done',
      image: 'assets/projects/mission-03.svg',
      title: { en: 'Airfoil self-noise prediction', fr: 'Prédiction du bruit propre de profils' },
      outcome: { en: 'Machine learning models that predict the scaled sound pressure level of an airfoil from its geometry and flow conditions (NASA / UCI dataset, 1052 samples).', fr: 'Modèles d\'apprentissage automatique qui prédisent le niveau de pression acoustique d\'un profil à partir de sa géométrie et des conditions d\'écoulement (jeu NASA / UCI, 1052 échantillons).' },
      readout: [
        { k: { en: 'Samples', fr: 'Échantillons' }, v: '1052' },
        { k: { en: 'Date', fr: 'Date' }, v: { en: 'Dec 2025', fr: 'Déc. 2025' } },
        { k: { en: 'Best R²', fr: 'Meilleur R²' }, v: '[x]' }
      ],
      stack: ['Python', 'scikit-learn', 'Pandas', 'Matplotlib'],
      sectors: {
        brief: { en: 'Predict the scaled sound pressure level (dB) of airfoils from aeroacoustic data: frequency, angle of attack, chord, free-stream velocity, displacement thickness.', fr: 'Prédire le niveau de pression acoustique (dB) de profils à partir de données aéroacoustiques : fréquence, incidence, corde, vitesse, épaisseur de déplacement.' },
        method: { en: 'Feature engineering, then several regression models (Random Forest, Gradient Boosting, neural networks) with hyperparameter optimisation.', fr: 'Ingénierie des variables, puis plusieurs modèles de régression (Random Forest, Gradient Boosting, réseaux de neurones) avec optimisation des hyperparamètres.' },
        results: { en: '[Best model and its score (R², RMSE in dB) on the test set]', fr: '[Meilleur modèle et son score (R², RMSE en dB) sur le jeu de test]' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/Mamanouu/Airfoil-Noise-Prediction-ML' },
        { label: { en: 'UCI dataset', fr: 'Jeu de données UCI' }, href: 'https://archive.ics.uci.edu/ml/datasets/Airfoil+Self-Noise' }
      ]
    },
    {
      domain: 'AIR',
      cat: { en: 'CAD · Reverse engineering', fr: 'CAO · Rétro-ingénierie' },
      status: 'done',
      image: 'assets/projects/cad-shahid.png',
      title: { en: 'CAD & reverse engineering', fr: 'CAO et rétro-ingénierie' },
      outcome: { en: 'Mechanical parts designed in CAD, and aircraft and drones reverse-engineered from photos.', fr: 'Pièces mécaniques conçues en CAO, et avions et drones reconstitués à partir de photos.' },
      readout: [
        { k: { en: 'Date', fr: 'Date' }, v: { en: 'Sep 2024', fr: 'Sept. 2024' } },
        { k: { en: 'Tools', fr: 'Outils' }, v: 'SolidWorks · CATIA V5' },
        { k: { en: 'Models', fr: 'Modèles' }, v: { en: 'Drone, Cessna, rod, shaft', fr: 'Drone, Cessna, bielle, arbre' } }
      ],
      stack: ['SolidWorks', 'CATIA V5', 'Reverse engineering'],
      sectors: {
        brief: { en: 'Model mechanical parts (connecting rod, shaft) and rebuild aircraft and drones in 3D from photos only.', fr: 'Modéliser des pièces mécaniques (bielle, arbre) et reconstruire des avions et drones en 3D à partir de photos uniquement.' },
        method: { en: '[How you scaled the photos, sketched the main sections and built the surfaces]', fr: '[Comment tu as mis les photos à l\'échelle, esquissé les sections principales et construit les surfaces]' },
        results: { en: '[What was produced: parts, assemblies, renders, animation]', fr: '[Ce qui a été produit : pièces, assemblages, rendus, animation]' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: []
    }
  ],

  /* ---------- 02 · SHOWROOM (photos, renders, videos, links) ----------
     A visual wall. Several items can belong to the same project.
     type: 'image' (JPG/PNG/GIF/SVG) | 'video' (MP4 in assets/projects) | 'link' (YouTube, GrabCAD, Onshape…)
     src:  file path for image/video, URL for link
     mission: number of the related mission (1, 2, 3…) or null           */
  showroom: [
    { type: 'image', src: 'assets/projects/rocket-avionics-bay.png', mission: 1,
      title: { en: 'Avionics bay', fr: 'Baie avionique' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-avionics-bay-2.png', mission: 1,
      title: { en: 'Avionics bay, second view', fr: 'Baie avionique, seconde vue' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-flight-computer.png', mission: 1,
      title: { en: 'Flight computer', fr: 'Calculateur de vol' }, caption: '' },
    { type: 'video', src: 'assets/projects/rocket-imu-test.mp4', mission: 1,
      title: { en: 'IMU test', fr: 'Essai IMU' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-box.png', mission: 1,
      title: { en: 'Ground station box', fr: 'Boîtier de la station sol' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-box-2.png', mission: 1,
      title: { en: 'Ground station box, second view', fr: 'Boîtier de la station sol, seconde vue' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-gui.png', mission: 1,
      title: { en: 'Ground station interface', fr: 'Interface de la station sol' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-gui-2.png', mission: 1,
      title: { en: 'Ground station interface, second view', fr: 'Interface de la station sol, seconde vue' }, caption: '' },
    { type: 'video', src: 'assets/projects/rocket-gcs-demo.mp4', mission: 1,
      title: { en: 'Ground station demo', fr: 'Démo de la station sol' }, caption: '' },
    { type: 'image', src: 'assets/projects/flight-sim.png', mission: 2,
      title: { en: 'Flight simulator', fr: 'Simulateur de vol' }, caption: '' },
    { type: 'video', src: 'assets/projects/flight-sim-demo.mp4', mission: 2,
      title: { en: 'Flight simulator demo', fr: 'Démo du simulateur de vol' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-shahid.png', mission: 4,
      title: { en: 'Drone rebuilt from photos', fr: 'Drone reconstitué à partir de photos' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-shahid-2.png', mission: 4,
      title: { en: 'Drone, second view', fr: 'Drone, seconde vue' }, caption: '' },
    { type: 'video', src: 'assets/projects/cad-cessna.mp4', mission: 4,
      title: { en: 'Cessna rebuilt from photos', fr: 'Cessna reconstitué à partir de photos' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-connecting-rod.png', mission: 4,
      title: { en: 'Connecting rod', fr: 'Bielle' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-shaft.png', mission: 4,
      title: { en: 'Shaft', fr: 'Arbre' }, caption: '' }
  ],

  /* ---------- CERTIFICATIONS ----------
     status: 'obtained' | 'in-progress' | 'planned'
     file:   PDF/scan in assets/certs/  ·  verify: official verification URL (if the issuer has one) */
  certifications: [
    { title: { en: 'Data Science & Machine Learning', fr: 'Data Science et Machine Learning' }, issuer: 'Udemy', date: '08/2023 – 11/2025', score: '',
      status: 'obtained', file: '', verify: '' },                               // e.g. file: 'assets/certs/udemy-ml.pdf'
    { title: 'TOEIC Listening & Reading', issuer: 'ETS', date: '[MM/YYYY]', score: '[xxx] / 990',
      status: 'planned', file: '', verify: '' },
    { title: '[CATIA V5 course name]', issuer: '[Dassault Systèmes / university]', date: '[MM/YYYY]', score: '',
      status: 'planned', file: '', verify: '' },
    { title: 'PIX', issuer: { en: 'French digital skills certification', fr: 'Certification des compétences numériques' }, date: '[MM/YYYY]', score: '[xxx] pts',
      status: 'planned', file: '', verify: '' }
  ],

  /* ---------- LANGUAGES ----------
     level: 'native' or a CEFR level 'A1'…'C2'  ·  proof: optional file/link */
  languages: [
    { name: { en: 'Arabic', fr: 'Arabe' }, level: 'native', note: { en: 'Native speaker', fr: 'Langue maternelle' }, proof: '' },
    { name: { en: 'French', fr: 'Français' }, level: 'C1', note: { en: 'Fluent · studies in France', fr: 'Courant · études en France' }, proof: '' },
    { name: { en: 'English', fr: 'Anglais' }, level: 'B2', note: { en: 'Technical reading and writing · TOEIC [xxx]', fr: 'Lecture et rédaction technique · TOEIC [xxx]' }, proof: '' },
    { name: { en: 'Spanish', fr: 'Espagnol' }, level: '[A1]', note: { en: 'Beginner, learning', fr: 'Débutant, en apprentissage' }, proof: '' },
    { name: { en: 'German', fr: 'Allemand' }, level: '[A1]', note: { en: 'Beginner, learning', fr: 'Débutant, en apprentissage' }, proof: '' }
  ],

  /* ---------- CURSUS (education path) ----------
     status: 'done' | 'live' (current) | 'next'
     proof:  diploma / transcript in assets/cursus/ (optional)              */
  cursus: [
    { years: '[20XX]', title: { en: 'Baccalaureate · Experimental sciences', fr: 'Baccalauréat · Sciences expérimentales' },
      school: '[High school], Algeria', status: 'done',
      details: { en: 'Distinction: Very good (16.75/20)', fr: 'Mention Très bien (16,75/20)' }, proof: '' },
    { years: '2021–25', title: { en: 'Bachelor\'s in Mechanical Engineering (Aeronautics)', fr: 'Licence Génie Mécanique (Aéronautique)' },
      school: '[University], Algeria', status: 'done',
      details: { en: '[Main subjects]', fr: '[Matières principales]' }, proof: '' },
    { years: '2025–27', title: { en: 'Bachelor\'s in Aeronautical Mechanical Engineering', fr: 'Licence Génie Mécanique en Aéronautique' },
      school: 'Université de Toulouse', status: 'live',
      details: { en: 'CATIA V5 · Strength of materials · Intro to FEA · ISO GPS · Manufacturing · Python', fr: 'CATIA V5 · RDM · Initiation EF · ISO GPS · Fabrication · Python' }, proof: '' },
    { years: '2027', title: { en: 'Work-study / internship', fr: 'Alternance / stage' },
      school: '[Company]', status: 'next',
      details: { en: '[Structure design or stress]', fr: '[Conception ou calcul de structures]' }, proof: '' },
    { years: '2027–29', title: { en: 'Master\'s in Mechanical Engineering', fr: 'Master Génie Mécanique' },
      school: '[Track], Toulouse', status: 'next', details: '', proof: '' }
  ]
};
