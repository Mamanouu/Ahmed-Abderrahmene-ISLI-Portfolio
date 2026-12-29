/* =====================================================================
   CONTENT — the only file you edit to add projects and proofs.
   ---------------------------------------------------------------------
   HOW TO ADD A PROOF (PDF, photo, video, link)
   1. Drop the file in the right folder:
        assets/projects/  → renders, photos, short MP4s, project reports (shown inside each project)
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

  /* ---------- 01 · PROJECTS (full case studies) ----------
     domain: short label shown above the title
     status: 'planned' | 'live' (in progress) | 'done'
     hidden: true keeps a project in this file without showing it (put hidden ones LAST,
     so the media 'mission' numbers below stay right)                      */
  projects: [
    {
      domain: 'AIR',
      cat: { en: 'Flight dynamics · Simulation', fr: 'Dynamique du vol · Simulation' },
      status: 'live',
      image: 'assets/projects/flight-sim.png',
      title: { en: '6-DOF flight dynamics simulator of a fixed-wing aircraft', fr: 'Simulateur de dynamique du vol à 6 DDL d\'un aéronef à voilure fixe' },
      outcome: { en: 'A 6-degree-of-freedom dynamic model: Newton-Euler equations, quaternion attitude, atmospheric disturbances and an RK4 integrator.', fr: 'Un modèle dynamique à 6 degrés de liberté : équations de Newton-Euler, attitude par quaternions, perturbations atmosphériques et intégrateur RK4.' },
      readout: [
        { k: { en: 'Degrees of freedom', fr: 'Degrés de liberté' }, v: '6' },
        { k: { en: 'Integrator', fr: 'Intégrateur' }, v: 'Runge-Kutta 4' },
        { k: { en: 'Attitude', fr: 'Attitude' }, v: { en: 'Quaternions', fr: 'Quaternions' } }
      ],
      stack: ['Python', 'NumPy', { en: 'Flight dynamics', fr: 'Dynamique du vol' }, 'RK4'],
      sectors: {
        brief: { en: 'Model and simulate the flight of a fixed-wing aircraft with 6 degrees of freedom, as a base for an autopilot.', fr: 'Modéliser et simuler le vol d\'un aéronef à voilure fixe à 6 degrés de liberté, comme base pour un pilote automatique.' },
        method: { en: 'Newton-Euler equations of motion, quaternion attitude representation and atmospheric disturbances. Aerodynamic and propulsive force models, integrated with a 4th-order Runge-Kutta scheme.', fr: 'Équations de Newton-Euler, représentation de l\'attitude par quaternions et perturbations atmosphériques. Modèles des forces aérodynamiques et propulsives, intégrés par un schéma de Runge-Kutta d\'ordre 4.' },
        results: { en: '[What the simulator can do today]', fr: '[Ce que le simulateur sait faire aujourd\'hui]' },
        next: { en: 'In progress: design and integration of an autopilot.', fr: 'En cours : conception et intégration d\'un système de pilotage automatique.' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/Mamanouu/Small-unmanned-aircraft-theory-and-practice/tree/main' }
      ]
    },
    {
      domain: 'AIR',
      cat: { en: 'Embedded · Telemetry · Ground station', fr: 'Embarqué · Télémesure · Station sol' },
      status: 'done',
      image: 'assets/projects/rocket-avionics-bay.png',
      title: { en: 'Scientific rocket avionics & ground station · Vega Aerospace Team', fr: 'Avionique et station sol d\'une fusée scientifique · Vega Aerospace Team' },
      outcome: { en: 'Preliminary design of the rocket and its recovery system, onboard C++ software and a Python ground station.', fr: 'Conception préliminaire de la fusée et de son système de récupération, logiciel embarqué C++ et station sol Python.' },
      readout: [
        { k: { en: 'Period', fr: 'Période' }, v: { en: 'Sep 2024 – Jun 2025', fr: 'Sept. 2024 – juin 2025' } },
        { k: { en: 'Onboard', fr: 'Embarqué' }, v: 'C++' },
        { k: { en: 'Ground', fr: 'Sol' }, v: 'Python' }
      ],
      stack: ['C++', 'Python', 'Telemetry', 'GPS', 'IMU'],
      sectors: {
        brief: { en: 'Preliminary design and sizing of a scientific rocket and its recovery system, with its avionics and a ground station.', fr: 'Conception et dimensionnement préliminaires d\'une fusée scientifique et de son système de récupération, avec son avionique et une station sol.' },
        method: { en: 'Onboard C++ software (rocket / nano-sat): telemetry, apogee detection, parachute deployment and data logging. Python ground station: real-time 3D attitude, altitude and GPS, plus manual commands for emergencies.', fr: 'Logiciel embarqué C++ (fusée / nano-sat) : télémétrie, apogée, parachutes, enregistrement. Station sol Python : attitude 3D, altitude et GPS en temps réel, et commandes manuelles en cas d\'urgence.' },
        results: { en: '[Flight / test results]', fr: '[Résultats de vol / d\'essais]' },
        next: { en: '[What I would improve next time]', fr: '[Ce que j\'améliorerais la prochaine fois]' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/Mamanouu/Scientific-Rokcet-Ground-Control-Station' }
      ]
    },
    {
      domain: 'AIR',
      cat: { en: 'Machine learning · Aeroacoustics', fr: 'Machine learning · Aéroacoustique' },
      status: 'done',
      image: 'assets/projects/airfoil-pred-vs-measured.png',
      imageFit: 'contain',
      title: { en: 'Airfoil noise prediction with machine learning', fr: 'Prédiction du bruit de profils d\'aile par machine learning' },
      outcome: { en: 'A Random Forest trained on NASA wind-tunnel tests cuts the error from 4.6 to 1.9 dB RMSE versus a linear regression, and explains 92% of the variance (R² = 0.92).', fr: 'Un Random Forest entraîné sur des essais en soufflerie NASA réduit l\'erreur de 4,6 à 1,9 dB RMSE par rapport à une régression linéaire, et explique 92 % de la variance (R² = 0,92).' },
      readout: [
        { k: { en: 'Measurements', fr: 'Mesures' }, v: '1 503' },
        { k: 'RMSE', v: '4.6 → 1.9 dB' },
        { k: 'R²', v: '0.55 → 0.92' }
      ],
      stack: ['Python', 'scikit-learn', 'Pandas', 'Seaborn', 'Random Forest'],
      sectors: {
        brief: { en: 'Predict the scaled sound pressure level (dB) of NACA 0012 airfoil sections from 5 wind-tunnel parameters: frequency, angle of attack, chord length, free-stream velocity and suction-side displacement thickness. Data: NASA tests, 1 503 measurements (UCI Airfoil Self-Noise).', fr: 'Prédire le niveau de pression acoustique (dB) de profils NACA 0012 à partir de 5 paramètres de soufflerie : fréquence, incidence, corde, vitesse de l\'écoulement et épaisseur de déplacement côté extrados. Données : essais NASA, 1 503 mesures (UCI Airfoil Self-Noise).' },
        method: { en: 'Exploratory plots of each parameter against noise, then a 70/30 train/test split (1 052 / 451 points). Linear regression as the baseline, then a Random Forest whose number of trees was swept from 1 to 99 (final model: 96 trees).', fr: 'Graphiques exploratoires de chaque paramètre face au bruit, puis découpage apprentissage/test 70/30 (1 052 / 451 points). Régression linéaire comme référence, puis un Random Forest dont le nombre d\'arbres a été balayé de 1 à 99 (modèle final : 96 arbres).' },
        results: { en: 'On the 451 test points: linear regression MAE 3.51 dB, RMSE 4.61 dB, R² 0.55. Random Forest MAE 1.36 dB, RMSE 1.9 to 2.0 dB, R² 0.92 (10 random seeds re-run, spread ±0.03 dB). Checked again with 5-fold cross-validation: R² 0.93, RMSE 1.77 dB. Displacement thickness (44%) and frequency (38%) drive most of the prediction.', fr: 'Sur les 451 points de test : régression linéaire MAE 3,51 dB, RMSE 4,61 dB, R² 0,55. Random Forest MAE 1,36 dB, RMSE 1,9 à 2,0 dB, R² 0,92 (relancé avec 10 graines aléatoires, écart ±0,03 dB). Vérifié aussi en validation croisée à 5 plis : R² 0,93, RMSE 1,77 dB. L\'épaisseur de déplacement (44 %) et la fréquence (38 %) pèsent le plus dans la prédiction.' },
        next: { en: 'Pick the number of trees with cross-validation instead of the test set, fix the random seed, and compare with gradient boosting.', fr: 'Choisir le nombre d\'arbres par validation croisée plutôt que sur le jeu de test, fixer la graine aléatoire, et comparer avec du gradient boosting.' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/Mamanouu/Airfoil-Noise-Prediction-ML' },
        { label: { en: 'UCI dataset', fr: 'Jeu de données UCI' }, href: 'https://archive.ics.uci.edu/dataset/291/airfoil+self+noise' }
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
      stack: ['SolidWorks', 'CATIA V5', { en: 'Reverse engineering', fr: 'Rétro-ingénierie' }],
      sectors: {
        brief: { en: 'Model mechanical parts (connecting rod, shaft) and rebuild aircraft and drones in 3D from photos only.', fr: 'Modéliser des pièces mécaniques (bielle, arbre) et reconstruire des avions et drones en 3D à partir de photos uniquement.' },
        method: { en: '[How you scaled the photos, sketched the main sections and built the surfaces]', fr: '[Comment tu as mis les photos à l\'échelle, esquissé les sections principales et construit les surfaces]' },
        results: { en: '[What was produced: parts, assemblies, renders, animation]', fr: '[Ce qui a été produit : pièces, assemblages, rendus, animation]' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: []
    },
    {
      domain: { en: 'MECH', fr: 'MÉCA' },
      cat: { en: 'CAM · CNC machining · Process planning', fr: 'FAO · Usinage CN · Gamme' },
      status: 'done',
      image: 'assets/projects/rotor-cam-finish.jpg',
      title: { en: 'CNC machining of a Wankel turbine rotor (CAM)', fr: 'Usinage CN du rotor d\'une turbine Wankel (FAO)' },
      outcome: { en: 'Process plan in 2 phases and Sinumerik 840D sl programs for an aluminium 2017A rotor, from an 80×80×25 blank to a 14 mm part, simulated in SinuTrain.', fr: 'Gamme en 2 phases et programmes Sinumerik 840D sl pour un rotor en aluminium 2017A, d\'un brut 80×80×25 à une pièce de 14 mm d\'épaisseur, simulés sous SinuTrain.' },
      readout: [
        { k: { en: 'Phases', fr: 'Phases' }, v: '2' },
        { k: { en: 'Operations', fr: 'Opérations' }, v: '19' },
        { k: { en: 'Key fit', fr: 'Ajustement clé' }, v: 'Ø26 H7' }
      ],
      stack: ['Sinumerik 840D sl', 'SinuTrain', { en: '3-axis milling', fr: 'Fraisage 3 axes' }, { en: 'Phase sheets', fr: 'Contrats de phase' }],
      sectors: {
        brief: { en: 'Machine the rotor of a Wankel turbine in aluminium 2017A from an 80×80×25 mm blank, following the drawing (ISO 8015, ISO 2768-mK): Ø26 H7 bore, Ø44 H10 pocket, three M8 tapped holes, flatness 0.03 and position tolerances to datums A and B.', fr: 'Usiner le rotor d\'une turbine Wankel en aluminium 2017A à partir d\'un brut 80×80×25 mm, selon le plan (ISO 8015, ISO 2768-mK) : alésage Ø26 H7, poche Ø44 H10, trois taraudages M8, planéité 0,03 et tolérances de position par rapport aux références A et B.' },
        method: { en: 'Phase 10 (17 operations): blank on parallels in a vice, part origin at the centre of the Ø26 H7 bore. Face milling, outer contour (R80) roughing and finishing, chamfers, centre drilling, Ø6.75 drilling and M8×1.25 tapping, Ø21 drilling, Ø26 H7 and Ø22 circular pockets, Ø44 H10 pocket with R10. Phase 20 (2 operations): part flipped onto face A, bottom face milled in 2 passes of 5 mm to bring it to 14 mm. Cutting data set for each tool (e.g. Ø66 face mill Vc 300 m/min, N 1447 rpm, fz 0.15 mm/tooth).', fr: 'Phase 10 (17 opérations) : brut sur parallèles en étau, origine pièce au centre de l\'alésage Ø26 H7. Surfaçage, contour extérieur (R80) ébauche et finition, chanfreins, centrages, perçage Ø6,75 et taraudage M8×1,25, perçage Ø21, poches circulaires Ø26 H7 et Ø22, poche Ø44 H10 avec R10. Phase 20 (2 opérations) : pièce retournée sur la face A, surfaçage de la face inférieure en 2 passes de 5 mm pour la mise à 14 mm. Conditions de coupe fixées pour chaque outil (ex. fraise à surfacer Ø66 : Vc 300 m/min, N 1447 tr/min, fz 0,15 mm/dt).' },
        results: { en: 'Two phase sheets and the CNC programs, checked by full 3D simulation in SinuTrain (video).', fr: 'Deux contrats de phase et les programmes CN, vérifiés par simulation 3D complète sous SinuTrain (vidéo).' },
        next: { en: '[Machining on the real machine, measurements of the H7 bore]', fr: '[Usinage sur machine réelle, contrôle de l\'alésage H7]' }
      },
      links: [
        { label: { en: 'Phase 10 sheet (PDF)', fr: 'Contrat de phase 10 (PDF)' }, href: 'assets/projects/rotor-contrat-phase-10.pdf' },
        { label: { en: 'Phase 20 sheet (PDF)', fr: 'Contrat de phase 20 (PDF)' }, href: 'assets/projects/rotor-contrat-phase-20.pdf' },
        { label: { en: 'Drawing (PDF)', fr: 'Plan (PDF)' }, href: 'assets/projects/rotor-plan.pdf' }
      ]
    },
    {
      domain: { en: 'MECH', fr: 'MÉCA' },
      cat: { en: 'CAD · Sizing · L3 project', fr: 'CAO · Dimensionnement · Projet de L3' },
      hidden: true, // hidden for now: set to false (or delete this line) to show it again
      status: 'done',
      image: '',
      title: { en: 'Gripper system designed in CATIA V5', fr: 'Conception d\'un système préhenseur sous CATIA V5' },
      outcome: { en: 'Sized a timing-belt drive and its bearings, and delivered the 3D digital mock-up, assembly drawing, bill of materials and dynamics calculation note.', fr: 'Dimensionnement d\'une transmission par courroie synchrone et des roulements, avec maquette numérique 3D, plan d\'ensemble, nomenclature et notice de calcul de la dynamique.' },
      readout: [
        { k: { en: 'Year', fr: 'Année' }, v: '2026' },
        { k: { en: 'Tool', fr: 'Outil' }, v: 'CATIA V5' },
        { k: { en: 'Deliverables', fr: 'Livrables' }, v: { en: 'Mock-up · drawing · BOM', fr: 'Maquette · plan · nomenclature' } }
      ],
      stack: ['CATIA V5', { en: 'Timing belt', fr: 'Courroie synchrone' }, { en: 'Bearings', fr: 'Roulements' }],
      sectors: {
        brief: { en: 'L3 CAD project: design a gripper system.', fr: 'Projet de CAO de L3 : concevoir un système préhenseur.' },
        method: { en: 'Sizing of the timing-belt transmission and of the bearings, then 3D digital mock-up in CATIA V5.', fr: 'Dimensionnement de la transmission par courroie synchrone et des roulements, puis maquette numérique 3D sous CATIA V5.' },
        results: { en: 'Digital mock-up, assembly drawing, bill of materials and a calculation note on the dynamics.', fr: 'Maquette numérique, plan d\'ensemble, nomenclature et notice de calcul de la dynamique.' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: []
    },
    {
      domain: { en: 'MECH', fr: 'MÉCA' },
      cat: { en: 'Strength of materials · Test', fr: 'RDM · Essais' },
      hidden: true, // hidden for now: set to false (or delete this line) to show it again
      status: 'done',
      image: '',
      title: { en: 'Bending study of a jib bracket', fr: 'Étude d\'une potence en flexion' },
      outcome: { en: 'Displacements under 400 N from hand calculation, RDM7 and Python (matching results), then compared with test-bench measurements.', fr: 'Déplacements sous 400 N par calcul analytique, RDM7 et Python (résultats concordants), puis comparés aux mesures sur banc d\'essai.' },
      readout: [
        { k: { en: 'Load', fr: 'Charge' }, v: '400 N' },
        { k: { en: 'Methods', fr: 'Méthodes' }, v: { en: 'Hand calc · RDM7 · Python', fr: 'Analytique · RDM7 · Python' } },
        { k: { en: 'Check', fr: 'Validation' }, v: { en: 'Test bench', fr: 'Banc d\'essai' } }
      ],
      stack: [{ en: 'Strength of materials', fr: 'RDM' }, 'RDM7', 'Python'],
      sectors: {
        brief: { en: 'Strength of materials lab (2026): find the displacements of a jib bracket loaded in bending with 400 N.', fr: 'Travaux pratiques de RDM (2026) : déterminer les déplacements d\'une potence chargée en flexion à 400 N.' },
        method: { en: 'Same case solved three ways: analytical calculation, RDM7 software and a Python script.', fr: 'Même cas résolu de trois façons : calcul analytique, logiciel RDM7 et script Python.' },
        results: { en: 'The three methods agree. They were then compared with test-bench measurements and the gaps were analysed.', fr: 'Les trois méthodes concordent. Elles ont ensuite été comparées aux mesures sur banc d\'essai, avec analyse des écarts.' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: []
    }
  ],

  /* ---------- PROJECT MEDIA (photos and videos shown inside each project) ----------
     type: 'image' (JPG/PNG/GIF/SVG) | 'video' (MP4 in assets/projects)
     src:  file path
     mission: number of the related project (1, 2, 3… in the list above)   */
  showroom: [
    { type: 'image', src: 'assets/projects/rocket-avionics-bay.png', mission: 2,
      title: { en: 'Avionics bay', fr: 'Baie avionique' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-avionics-bay-2.png', mission: 2,
      title: { en: 'Avionics bay, second view', fr: 'Baie avionique, seconde vue' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-flight-computer.png', mission: 2,
      title: { en: 'Flight computer', fr: 'Calculateur de vol' }, caption: '' },
    { type: 'video', src: 'assets/projects/rocket-imu-test.mp4', mission: 2,
      title: { en: 'IMU test', fr: 'Essai IMU' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-box.png', mission: 2,
      title: { en: 'Ground station box', fr: 'Boîtier de la station sol' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-box-2.png', mission: 2,
      title: { en: 'Ground station box, second view', fr: 'Boîtier de la station sol, seconde vue' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-gui.png', mission: 2,
      title: { en: 'Ground station interface', fr: 'Interface de la station sol' }, caption: '' },
    { type: 'image', src: 'assets/projects/rocket-gcs-gui-2.png', mission: 2,
      title: { en: 'Ground station interface, second view', fr: 'Interface de la station sol, seconde vue' }, caption: '' },
    { type: 'video', src: 'assets/projects/rocket-gcs-demo.mp4', mission: 2,
      title: { en: 'Ground station demo', fr: 'Démo de la station sol' }, caption: '' },
    { type: 'image', src: 'assets/projects/flight-sim.png', mission: 1,
      title: { en: 'Flight simulator', fr: 'Simulateur de vol' }, caption: '' },
    { type: 'video', src: 'assets/projects/flight-sim-demo.mp4', mission: 1,
      title: { en: 'Flight simulator demo', fr: 'Démo du simulateur de vol' }, caption: '' },
    { type: 'image', src: 'assets/projects/airfoil-pred-vs-measured.png', mission: 3,
      title: { en: 'Predicted vs measured noise (test set)', fr: 'Bruit prédit vs mesuré (jeu de test)' }, caption: '' },
    { type: 'image', src: 'assets/projects/airfoil-feature-importance.png', mission: 3,
      title: { en: 'Feature importance', fr: 'Importance des paramètres' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-shahid.png', mission: 4,
      title: { en: 'Drone rebuilt from photos', fr: 'Drone reconstitué à partir de photos' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-shahid-2.png', mission: 4,
      title: { en: 'Drone, second view', fr: 'Drone, seconde vue' }, caption: '' },
    { type: 'video', src: 'assets/projects/cad-cessna.mp4', mission: 4,
      title: { en: 'Cessna rebuilt from photos', fr: 'Cessna reconstitué à partir de photos' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-connecting-rod.png', mission: 4,
      title: { en: 'Connecting rod', fr: 'Bielle' }, caption: '' },
    { type: 'image', src: 'assets/projects/cad-shaft.png', mission: 4,
      title: { en: 'Shaft', fr: 'Arbre' }, caption: '' },
    { type: 'video', src: 'assets/projects/rotor-sinutrain-sim.mp4', mission: 5,
      title: { en: 'SinuTrain machining simulation', fr: 'Simulation d\'usinage SinuTrain' }, caption: '' },
    { type: 'image', src: 'assets/projects/rotor-cam-3d.png', mission: 5,
      title: { en: 'Finished part, 3D simulation view', fr: 'Pièce finie, vue 3D de la simulation' }, caption: '' },
    { type: 'image', src: 'assets/projects/rotor-drawing.png', mission: 5,
      title: { en: 'Part drawing', fr: 'Plan de la pièce' }, caption: '' }
  ],

  /* ---------- DIPLOMAS & CERTIFICATIONS (scrolling carousel) ----------
     kind:   'diploma' | 'cert' | 'test'
     status: 'obtained' | 'in-progress' | '' (no badge)
     image:  preview (JPG/PNG) · file: PDF/scan · verify: official verification URL */
  credentials: [
    { kind: 'diploma', status: 'in-progress',
      title: { en: 'Bachelor\'s in Aeronautical Mechanical Engineering', fr: 'Licence Génie mécanique en aéronautique' },
      issuer: { en: 'Université de Toulouse (ex Paul Sabatier) · L2 then L3', fr: 'Université de Toulouse (ex Paul Sabatier) · L2 puis L3' },
      date: { en: 'Sep 2025 – Jun 2027', fr: 'Sept. 2025 – juin 2027' }, score: '', image: '', file: '', verify: '' },
    { kind: 'diploma', status: '',
      title: { en: 'Bachelor\'s in Aeronautical Engineering & Light Aviation Mechanics', fr: 'Licence en Génie aéronautique et mécanique de l\'aviation légère' },
      issuer: { en: 'University of Science and Technology, Oran, Algeria', fr: 'Université des sciences et technologies, Oran, Algérie' },
      date: { en: 'Sep 2021 – Jun 2025 (incl. 1 gap year)', fr: 'Sept. 2021 – juin 2025 (dont 1 année de césure)' }, score: '', image: '', file: '', verify: '' },
    { kind: 'diploma', status: 'obtained',
      title: { en: 'Baccalaureate · Experimental sciences', fr: 'Baccalauréat · Sciences expérimentales' },
      issuer: 'Oran, Algérie',
      date: { en: 'July 2021', fr: 'Juillet 2021' },
      score: { en: 'Highest honours · 16.75/20', fr: 'Mention très bien · 16,75/20' },
      image: 'assets/cursus/bac-diplome-traduit.jpg', file: 'assets/cursus/bac-diplome-traduit.pdf', verify: '' },
    { kind: 'diploma', status: 'obtained',
      title: { en: 'Baccalaureate · Transcript', fr: 'Baccalauréat · Relevé de notes' },
      issuer: { en: 'Office national des examens et concours · certified translation', fr: 'Office national des examens et concours · traduction certifiée' },
      date: { en: 'July 2021', fr: 'Juillet 2021' },
      score: { en: 'Average 16.75/20 · Maths 16.5 · Physics 16.5', fr: 'Moyenne 16,75/20 · Maths 16,5 · Physique 16,5' },
      image: 'assets/cursus/bac-releve-notes-traduit.jpg', file: 'assets/cursus/bac-releve-notes-traduit.pdf', verify: '' },
    { kind: 'cert', status: 'obtained',
      title: 'Python for Machine Learning & Data Science Masterclass',
      issuer: 'Udemy · Jose Portilla, Pierian Training',
      date: { en: 'Aug 2025 · 44 h', fr: 'Août 2025 · 44 h' }, score: '',
      image: 'assets/certs/udemy-python-ml-ds.jpg', file: 'assets/certs/udemy-python-ml-ds.pdf',
      verify: 'https://ude.my/UC-7edf9678-533a-412a-82d8-224251a9ec0a' },
    { kind: 'cert', status: 'obtained',
      title: 'MATLAB Onramp', issuer: 'MathWorks',
      date: { en: '31 July 2026', fr: '31 juillet 2026' }, score: '',
      image: 'assets/certs/matlab-onramp.jpg', file: 'assets/certs/matlab-onramp.pdf', verify: '' },
    { kind: 'cert', status: 'obtained',
      title: 'Simulink Onramp', issuer: 'MathWorks',
      date: { en: '2 August 2026', fr: '2 août 2026' }, score: '',
      image: 'assets/certs/simulink-onramp.jpg', file: 'assets/certs/simulink-onramp.pdf', verify: '' },
    { kind: 'test', status: 'obtained',
      title: 'TOEIC', issuer: 'ETS', date: '',
      score: { en: '935 / 990 · English B2', fr: '935 / 990 · anglais B2' }, image: '', file: '', verify: '' },
    { kind: 'test', status: 'obtained',
      title: 'TCF', issuer: 'France Éducation international', date: '',
      score: { en: '531 / 699 · French C1', fr: '531 / 699 · français C1' }, image: '', file: '', verify: '' }
  ],

  /* ---------- LANGUAGES ----------
     level: 'native' or a CEFR level 'A1'…'C2'  ·  proof: optional file/link */
  languages: [
    { name: { en: 'Arabic', fr: 'Arabe' }, level: 'native', note: { en: 'Native speaker', fr: 'Langue maternelle' }, proof: '' },
    { name: { en: 'French', fr: 'Français' }, level: 'C1', note: 'TCF 531 / 699', proof: '' },
    { name: { en: 'English', fr: 'Anglais' }, level: 'B2', note: 'TOEIC 935 / 990', proof: '' }
  ],

  /* ---------- PATH (education and experience) ----------
     status: 'done' | 'live' (current) | 'next'
     proof:  diploma / transcript in assets/cursus/ (optional)              */
  cursus: [
    { years: '2021', title: { en: 'Baccalaureate · Experimental sciences', fr: 'Baccalauréat · Sciences expérimentales' },
      school: 'Oran, Algérie', status: 'done',
      details: { en: 'Highest honours (16.75/20)', fr: 'Mention très bien (16,75/20)' }, proof: '' },
    { years: '2021–25', title: { en: 'Bachelor\'s in Aeronautical Engineering & Light Aviation Mechanics', fr: 'Licence en Génie aéronautique et mécanique de l\'aviation légère' },
      school: { en: 'University of Science and Technology, Oran', fr: 'Université des sciences et technologies, Oran' }, status: 'done',
      details: { en: 'Including 1 gap year', fr: 'Dont 1 année de césure' }, proof: '' },
    { years: '2024', title: { en: 'Volunteer organiser · ICAS international aeronautical sciences conference', fr: 'Organisateur bénévole · Conférence internationale des sciences aéronautiques ICAS' },
      school: 'Oran', status: 'done',
      details: { en: 'Technical room set-up, welcoming speakers, organising future student workshops', fr: 'Préparation technique des salles, accueil des conférenciers, organisation de futurs ateliers étudiants' }, proof: '' },
    { years: '2024–25', title: { en: 'Avionics & ground station · Vega Aerospace Team', fr: 'Avionique et station sol · Vega Aerospace Team' },
      school: { en: 'Scientific rocket project', fr: 'Projet de fusée scientifique' }, status: 'done', details: '', proof: '' },
    { years: '2025–27', title: { en: 'Bachelor\'s in Aeronautical Mechanical Engineering (L2, then L3 in progress)', fr: 'Licence Génie mécanique en aéronautique (L2, puis L3 en cours)' },
      school: 'Université de Toulouse (ex Paul Sabatier)', status: 'live',
      details: { en: 'CATIA V5 · Strength of materials · FEA basics · ISO GPS · CNC machining · Python', fr: 'CATIA V5 · RDM · Notions d\'éléments finis · ISO GPS · Usinage CN · Python' }, proof: '' },
    { years: '2026', title: { en: 'Front-desk officer · Student guidance service (SCUIO)', fr: 'Chargé d\'accueil · Service orientation (SCUIO)' },
      school: 'Université de Toulouse', status: 'live',
      details: { en: 'Welcoming the public, analysing requests, directing students to the right contacts', fr: 'Accueil du public, analyse des demandes, orientation des étudiants vers les bons interlocuteurs' }, proof: '' },
    { years: '2026', title: { en: 'Crew member · Fast food', fr: 'Équipier polyvalent · Restauration rapide' },
      school: 'G LA DALLE, Toulouse', status: 'live',
      details: { en: 'Orders at peak times, teamwork, hygiene and safety standards', fr: 'Commandes en forte affluence, travail en équipe, normes d\'hygiène et de sécurité' }, proof: '' },
    { years: { en: 'Now', fr: 'Dès maint.' }, title: { en: 'Internship', fr: 'Stage' },
      school: { en: 'Available now', fr: 'Disponible dès maintenant' }, status: 'next', details: '', proof: '' },
    { years: '2027', title: { en: 'Work-study (alternance)', fr: 'Alternance' },
      school: { en: 'From September 2027', fr: 'À partir de septembre 2027' }, status: 'next', details: '', proof: '' }
  ]
};
