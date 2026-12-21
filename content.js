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
      cat: { en: 'Mechanism · CAD · Strength', fr: 'Mécanisme · CAO · RDM' },
      status: 'planned',
      image: 'assets/projects/mission-01.svg',
      title: { en: '[Project title]', fr: '[Titre du projet]' },
      outcome: { en: '[One sentence with a number. e.g. Sized a [part] for [x] kN with MS = [x].]', fr: '[Une phrase avec un chiffre. ex. Dimensionné une [pièce] pour [x] kN avec MS = [x].]' },
      readout: [
        { k: { en: 'Mass', fr: 'Masse' }, v: '[x] g' },
        { k: { en: 'Min. margin', fr: 'Marge min.' }, v: '[x]' },
        { k: { en: 'Max load', fr: 'Charge max' }, v: '[x] kN' }
      ],
      stack: ['[CATIA V5]', '[Python]', '[RDM]'],
      sectors: {
        brief: { en: '[Requirements: what had to be designed, load cases, space, mass, material, standards.]', fr: '[Cahier des charges : quoi concevoir, cas de charge, encombrement, masse, matériau, normes.]' },
        method: { en: '[Method and governing equations: e.g. σ = M·y / I, MS = σ_allow / σ − 1.]', fr: '[Méthode et équations : ex. σ = M·y / I, MS = σ_adm / σ − 1.]' },
        results: { en: '[Key results and how you checked them (hand calc vs FEA, etc.).]', fr: '[Résultats clés et comment ils ont été vérifiés (calcul main vs EF, etc.).]' },
        next: { en: '[What you would improve next time.]', fr: '[Ce que tu améliorerais la prochaine fois.]' }
      },
      links: [
        { label: 'GitHub', href: 'https://github.com/your-username/your-repo' },
        { label: { en: 'Calc note (PDF)', fr: 'Note de calcul (PDF)' }, href: '' } // e.g. 'assets/projects/p1-calc-note.pdf'
      ]
    },
    {
      domain: 'TRACK',
      cat: { en: 'Structure · FEA · Lightweighting', fr: 'Structure · EF · Allègement' },
      status: 'planned',
      image: 'assets/projects/mission-02.svg',
      title: { en: '[Project title]', fr: '[Titre du projet]' },
      outcome: { en: '[Result] by [x]% using [method]', fr: '[Résultat] de [x] % grâce à [méthode]' },
      readout: [
        { k: { en: 'Mass saved', fr: 'Masse gagnée' }, v: '−[x] %' },
        { k: { en: 'Stiffness', fr: 'Rigidité' }, v: '[x] N/mm' },
        { k: { en: 'Max stress', fr: 'Contrainte max' }, v: '[x] MPa' }
      ],
      stack: ['[FEA]', '[CATIA V5]'],
      sectors: {
        brief: { en: '[Requirements]', fr: '[Cahier des charges]' },
        method: { en: '[Method]', fr: '[Méthode]' },
        results: { en: '[Results]', fr: '[Résultats]' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: [{ label: 'GitHub', href: 'https://github.com/your-username/your-repo' }]
    },
    {
      domain: 'AIR × TRACK',
      cat: { en: 'Simulation · Python', fr: 'Simulation · Python' },
      status: 'planned',
      image: 'assets/projects/mission-03.svg',
      title: { en: '[Project title]', fr: '[Titre du projet]' },
      outcome: { en: '[Result] by [x]% using [method]', fr: '[Résultat] de [x] % grâce à [méthode]' },
      readout: [
        { k: { en: 'Metric', fr: 'Indicateur' }, v: '[x]' },
        { k: { en: 'Metric', fr: 'Indicateur' }, v: '[x]' },
        { k: { en: 'Metric', fr: 'Indicateur' }, v: '[x]' }
      ],
      stack: ['[Python]', '[NumPy]'],
      sectors: {
        brief: { en: '[Requirements]', fr: '[Cahier des charges]' },
        method: { en: '[Method]', fr: '[Méthode]' },
        results: { en: '[Results]', fr: '[Résultats]' },
        next: { en: '[Next iteration]', fr: '[Prochaine itération]' }
      },
      links: [{ label: 'GitHub', href: 'https://github.com/your-username/your-repo' }]
    }
  ],

  /* ---------- 02 · SHOWROOM (photos, renders, videos, links) ----------
     A visual wall. Several items can belong to the same project.
     type: 'image' (JPG/PNG/GIF/SVG) | 'video' (MP4 in assets/projects) | 'link' (YouTube, GrabCAD, Onshape…)
     src:  file path for image/video, URL for link
     mission: number of the related mission (1, 2, 3…) or null           */
  showroom: [
    { type: 'image', src: '', mission: 1,
      title: { en: '[CATIA render of the part]', fr: '[Rendu CATIA de la pièce]' },
      caption: { en: '[What we see + one number]', fr: '[Ce qu\'on voit + un chiffre]' } },      // e.g. src: 'assets/projects/p1-render.jpg'
    { type: 'image', src: '', mission: 1,
      title: { en: '[Drawing / mise en plan]', fr: '[Mise en plan]' },
      caption: { en: '[Sheet, scale, GPS callouts]', fr: '[Planche, échelle, cotation GPS]' } },  // e.g. 'assets/projects/p1-drawing.png'
    { type: 'video', src: '', mission: 2,
      title: { en: '[Mechanism animation]', fr: '[Animation du mécanisme]' },
      caption: { en: '[Short MP4, < 10 MB]', fr: '[MP4 court, < 10 Mo]' } },                     // e.g. 'assets/projects/p2-kinematics.mp4'
    { type: 'link', src: '', mission: null,
      title: { en: '[Workshop / prototype photo album]', fr: '[Album photos atelier / prototype]' },
      caption: { en: '[Google Drive, GrabCAD or YouTube link]', fr: '[Lien Google Drive, GrabCAD ou YouTube]' } }
  ],

  /* ---------- CERTIFICATIONS ----------
     status: 'obtained' | 'in-progress' | 'planned'
     file:   PDF/scan in assets/certs/  ·  verify: official verification URL (if the issuer has one) */
  certifications: [
    { title: 'TOEIC Listening & Reading', issuer: 'ETS', date: '[MM/YYYY]', score: '[xxx] / 990',
      status: 'planned', file: '', verify: '' },                                // e.g. file: 'assets/certs/toeic.pdf'
    { title: '[CATIA V5 course name]', issuer: '[Dassault Systèmes / university]', date: '[MM/YYYY]', score: '',
      status: 'planned', file: '', verify: '' },
    { title: 'PIX', issuer: { en: 'French digital skills certification', fr: 'Certification des compétences numériques' }, date: '[MM/YYYY]', score: '[xxx] pts',
      status: 'planned', file: '', verify: '' },
    { title: '[Online course, e.g. Python for engineers]', issuer: '[Coursera / edX / …]', date: '[MM/YYYY]', score: '',
      status: 'planned', file: '', verify: '' }
  ],

  /* ---------- LANGUAGES ----------
     level: 'native' or a CEFR level 'A1'…'C2'  ·  proof: optional file/link */
  languages: [
    { name: { en: 'French', fr: 'Français' }, level: '[C2]', note: { en: '[Native / daily use]', fr: '[Langue maternelle / usage quotidien]' }, proof: '' },
    { name: { en: 'English', fr: 'Anglais' }, level: '[B2]', note: { en: 'Technical reading and writing · TOEIC [xxx]', fr: 'Lecture et rédaction technique · TOEIC [xxx]' }, proof: '' }, // e.g. 'assets/certs/toeic.pdf'
    { name: '[Language]', level: '[…]', note: '[…]', proof: '' }
  ],

  /* ---------- CURSUS (education path) ----------
     status: 'done' | 'live' (current) | 'next'
     proof:  diploma / transcript in assets/cursus/ (optional)              */
  cursus: [
    { years: '[20XX]', title: { en: 'Baccalauréat · [track]', fr: 'Baccalauréat · [spécialités]' },
      school: '[High school], [city]', status: 'done',
      details: { en: '[Mention / specialties]', fr: '[Mention / spécialités]' }, proof: '' },
    { years: '[20XX–XX]', title: { en: '[Previous studies: L1–L2 / BUT / BTS …]', fr: '[Études précédentes : L1–L2 / BUT / BTS …]' },
      school: '[School], [city]', status: 'done',
      details: { en: '[Main subjects]', fr: '[Matières principales]' }, proof: '' },
    { years: '2026–27', title: { en: 'L3 Aeronautical Mechanical Engineering', fr: 'L3 Génie Mécanique en Aéronautique' },
      school: 'Université de Toulouse', status: 'live',
      details: { en: 'CATIA V5 · Strength of materials · Intro to FEA · ISO GPS · Manufacturing · Python', fr: 'CATIA V5 · RDM · Initiation EF · ISO GPS · Fabrication · Python' }, proof: '' },
    { years: '2027', title: { en: 'Work-study / internship', fr: 'Alternance / stage' },
      school: '[Company]', status: 'next',
      details: { en: '[Structure design or stress]', fr: '[Conception ou calcul de structures]' }, proof: '' },
    { years: '2027–29', title: { en: 'Master\'s in Mechanical Engineering', fr: 'Master Génie Mécanique' },
      school: '[Track], Toulouse', status: 'next', details: '', proof: '' }
  ]
};
