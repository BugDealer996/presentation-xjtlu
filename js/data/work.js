/**
 * Selected work — the real projects behind the CV's glass cards.
 * Copy and imagery come from the interactive CV; images are local webp exports.
 */
export const workCards = [
  {
    id: 'twin',
    kicker: 'DIGITAL TWIN · 2026',
    title: 'Six axes. One machine.',
    blurb: 'The actual delivered Blender model of a bucket-wheel reclaimer, bound live to travel, slew, luff, wheel, belt and tripper.',
    cover: '',
    scene: 'twin',
    tags: ['3D / HMI', 'Blender', 'FStudio', 'Systems audit'],
    steps: [
      {
        label: 'The binding',
        role: 'SIX MOTION CHANNELS · ONE MODEL',
        text: 'This is the real GLB delivered for the client’s FStudio component. Six named nodes — travel, slew, luff, wheel, belt and tripper — are bound to the HMI, with the axes and limits audited so the animation follows the actual machine rather than a decorative mock-up.',
        stack: ['Blender', 'GLB', 'Node binding', 'FStudio']
      },
      {
        label: 'Inspect it',
        role: 'YOUR HANDS · THREE.JS VIEWER',
        text: 'Drag to orbit the model. Switch between the overview, bucket-wheel close-up and side elevation, or run the slew and luff mechanisms to see how the binding drives each part. The conveyor belt texture and its cleats move with the wheel.',
        stack: ['three.js', 'OrbitControls', 'Camera presets', 'Mechanism demos']
      }
    ]
  },
  {
    id: 'mentorship',
    kicker: 'MENTORSHIP / 2026',
    title: 'What I built for students',
    blurb: 'Five real course projects — knowledge search, analysis coaching, submission systems and a study planner.',
    cover: 'assets/cards/ta-knowledge.webp',
    tags: ['Flask', 'PostgreSQL', 'DeepSeek API', 'Full-stack'],
    steps: [
      {
        label: 'Knowledge Hub',
        role: 'FULL-STACK · FLASK + POSTGRESQL',
        image: 'assets/cards/ta-knowledge.webp',
        text: 'A knowledge-point search system for four courses. Students type a question, get the exact courseware file and page where a topic is covered, and can generate AI summaries. I designed the normalized SQL schema, fuzzy + semantic search, an admin upload flow and the bilingual UI.',
        stack: ['Flask', 'PostgreSQL', 'DeepSeek API', 'SQLAlchemy']
      },
      {
        label: 'Data Analysis',
        role: 'DATA ANALYSIS · MACHINE LEARNING',
        image: 'assets/cards/ta-analysis.webp',
        text: 'Guided a student through a classification coursework: feature-space visualisation, RBF-SVM training and held-out evaluation with confusion matrices. Helped interpret the scatter structure and read the per-class errors, turning raw results into an explainable write-up.',
        stack: ['Python', 'scikit-learn', 'SVM', 'Matplotlib']
      },
      {
        label: 'SubmitCheck · Student',
        role: 'FULL-STACK · FLASK + SQLITE',
        image: 'assets/cards/ta-student.webp',
        text: 'Built a coursework submission system with a student workspace: each assignment shows live deadlines, file requirements and draft/final status at a glance. I designed the requirement-validation rules, late-submission handling and the clean card-based interface.',
        stack: ['Flask', 'SQLite', 'Validation', 'I18n']
      },
      {
        label: 'SubmitCheck · Teacher',
        role: 'FULL-STACK · FLASK + SQLITE',
        image: 'assets/cards/ta-teacher.webp',
        text: 'The teacher side of the same system: publish assignments with structured file rules, then review submissions with automated checks and AI-assisted feedback. I built the publishing flow, review views and bilingual interface for teaching staff.',
        stack: ['Flask', 'SQLite', 'Review Flow', 'DeepSeek']
      },
      {
        label: 'Clario',
        role: 'FRONT-END · STUDY PLANNER',
        image: 'assets/cards/ta-learning.webp',
        text: 'A minimalist study-planning website: set weekly goals, check in with yourself and get guided reflections. Clean responsive layout, subtle motion and a calm interface designed to make planning feel light rather than heavy.',
        stack: ['HTML', 'CSS', 'JavaScript', 'UX']
      }
    ]
  },
  {
    id: 'tender',
    kicker: 'TENDER INTELLIGENCE / 2026',
    title: 'Modelling the winning quote',
    blurb: 'Hunan “six-random, five-interval” water tenders — 1,284 projects, normalised quotes and a logistic win model.',
    cover: 'assets/cards/bid-logistic.webp',
    tags: ['Scrapy', 'Pandas', 'Logistic regression', 'Decision support'],
    steps: [
      {
        label: 'Quote bands',
        role: 'CRAWLER · 1,284 PROJECTS',
        image: 'assets/cards/bid-bands.webp',
        text: 'Scraped every water-resource tender on the Hunan public bidding portal since machine-led tendering. Each record keeps the scoring weights, every bidder quote and the winning price. Normalising each quote against the control price reveals the bands companies actually bid in — and how those bands differ across reservoirs, embankments, pump stations, irrigation and river works.',
        stack: ['Scrapy', 'Pandas', 'Normalisation', 'EDA']
      },
      {
        label: 'Logistic regression',
        role: 'LOGISTIC REGRESSION · P(WIN)',
        image: 'assets/cards/bid-logistic.webp',
        text: 'A logistic model fits the probability of winning against the quote ratio. Because the quote carries the largest weight in the score, a lower ratio lifts the win probability — the fitted curve crosses 50% around 0.93. The 0.86–0.90 band is where the model expects a win probability above roughly 0.79, balancing competitiveness against an unrealistically low bid.',
        stack: ['scikit-learn', 'Logistic regression', 'Probability', 'Curve fitting']
      },
      {
        label: 'Recommendation',
        role: 'DECISION SUPPORT · INSTITUTE',
        image: 'assets/cards/bid-recommend.webp',
        text: 'For each project category the model recommends a quote ratio, compared here with the historical winning average and the 10th–90th percentile of past wins. The suggestion sits about 1.7 points below the historical average, targeting the highest-scoring band under the five-interval rule — an estimated 18% lift in win rate.',
        stack: ['Inference', 'Recommendation', 'Decision support', 'Reporting']
      }
    ]
  },
  {
    id: 'flood',
    kicker: 'OECUSSE · TIMOR-LESTE / 2026',
    title: 'Seeing the flood before it happens',
    blurb: 'Real drone-surveyed terrain, catchment-based runoff and a rainfall slider built for decision-makers.',
    cover: 'assets/cards/flood-terrain.webp',
    scene: 'flood',
    tags: ['NASADEM', 'GIS layers', 'Runoff model', 'Three.js'],
    steps: [
      {
        label: 'The brief',
        role: 'INTERPRETER · TECHNICAL TRANSLATION',
        image: 'assets/cards/flood-terrain.webp',
        text: 'As interpreter for the Oecusse Reservoir Project I sat in high-level negotiations and bidding meetings, and translated a large body of water-engineering documents — designs, method statements and technical specifications. That work gave me the vocabulary to make complex engineering ideas usable in a decision room.',
        stack: ['Interpretation', 'Technical translation', 'Water engineering']
      },
      {
        label: 'Drone-surveyed terrain',
        role: 'REAL GROUND · NOT INVENTED',
        image: 'assets/cards/flood-terrain.webp',
        text: 'The terrain is built from NASA elevation data and a satellite texture of the actual valley, matching the area surveyed by drone. Five sites — Pante Macassar, Tono Dam, Passabe, Oemanu and Quinat — are marked on the real ground so the Governor could orient himself immediately.',
        stack: ['NASADEM', 'Satellite imagery', 'Drone survey', 'GIS layers']
      },
      {
        label: 'Flood simulation',
        role: 'RUNOFF · INUNDATION',
        image: 'assets/cards/flood-terrain.webp',
        text: 'Rainfall is converted to runoff through the catchment areas of each river reach; water level then propagates downstream and spills across low ground. In the original viewer the inundation overlay grew with a 0–200 mm/day slider, so the same valley could be inspected under a normal storm and a hundred-year event.',
        stack: ['Runoff model', 'Catchment areas', 'Inundation', 'Interactive']
      },
      {
        label: 'For decision-makers',
        role: 'VISUAL STORYTELLING',
        image: 'assets/cards/flood-terrain.webp',
        text: 'Built for a non-technical audience: no spreadsheets, just a terrain you can rotate and a slider you can pull. The point was to let officials see which settlements and farmland sit below the flood line, and to make that judgement in seconds rather than reading a report.',
        stack: ['Three.js', 'Decision support', 'Visual storytelling']
      }
    ]
  },
  {
    id: 'rtu',
    kicker: 'EDGE COMPUTING · RTU / 2025',
    title: 'From remote terminal to edge intelligence',
    blurb: 'Re-architected a legacy water RTU around a high-performance CPU so vision runs on the board.',
    cover: 'assets/cards/rtu-top.webp',
    scene: 'rtu',
    tags: ['Edge AI', 'RTU', 'RK-series CPU', 'Human-in-the-loop'],
    steps: [
      {
        label: 'The architecture',
        role: 'MCU → HIGH-PERFORMANCE CPU',
        image: 'assets/cards/rtu-top.webp',
        text: 'I proposed migrating the legacy RTU from a small MCU to a high-performance CPU so the board itself can run an on-device vision model. The model reads water level at the edge and sends only the result to the control centre — not a raw video stream.',
        stack: ['Edge computing', 'RK-series CPU', 'Architecture proposal']
      },
      {
        label: 'The board',
        role: 'HARDWARE · BOARD REVIEW',
        image: 'assets/cards/rtu-bottom.webp',
        text: 'Working from the real board layout, I traced the signal and power paths around the CPU, memory and interfaces to ground the architecture proposal in what the hardware could actually carry.',
        stack: ['Board inspection', 'Signal paths', 'Interfaces']
      },
      {
        label: 'The safety gate',
        role: 'HUMAN-IN-THE-LOOP',
        image: 'assets/cards/rtu-signal.webp',
        text: 'The vision model produces a reading, not a command. Opening a gate stays with the staff at the control centre — automation narrows the uncertainty, it does not remove the human decision.',
        stack: ['Water level', 'Decision support', 'Operator authority']
      }
    ]
  },
  {
    id: 'drone',
    kicker: 'INFRARED INSPECTION / 2025',
    title: 'Seeing what the eye cannot see',
    blurb: 'The internship where ThermoSight began: RGB fusion, ΔT anomalies and RTK coordinates on a map.',
    cover: 'assets/cards/drone-thermal.webp',
    tags: ['Thermal imaging', 'RGB fusion', 'RTK geo', 'Origin of ThermoSight'],
    steps: [
      {
        label: 'Visible light',
        role: 'VISIBLE LIGHT · BASELINE',
        image: 'assets/cards/drone-visible.webp',
        text: 'The dam looks intact to the naked eye — seepage and piping leave almost no trace in RGB imagery. This is the problem the internship set out to solve: a completely different sensing angle.',
        stack: ['RGB camera', 'Human-eye baseline', 'No visible anomaly']
      },
      {
        label: 'Infrared',
        role: 'THERMAL · TEMPERATURE FIELD',
        image: 'assets/cards/drone-thermal.webp',
        text: 'Infrared turns temperature into colour: the cooler seepage band stands out against the warmer surface. Combined with RGB to filter vegetation and water, and RTK coordinates plotted on a map, a temperature difference becomes a location a crew can visit.',
        stack: ['Thermal camera', 'ΔT anomaly', 'RGB fusion', 'RTK geo']
      }
    ]
  },
  {
    id: 'ux',
    kicker: 'MIDDLE-PLATFORM OPERATIONS / 2024',
    title: 'If the tools look wrong, design them yourself',
    blurb: 'Five component micro-interactions prototyped in-house instead of accepting stiff vendor demos.',
    cover: '',
    tags: ['UI / UX', 'Design systems', 'Prototyping'],
    steps: [
      {
        label: 'Eight Dot Orbit',
        role: '01 / 05 · COMPONENT INTERACTION',
        visual: 'orbit',
        text: 'A calm loading state for the ERP shell — eight dots that gather and release instead of a harsh spinner.',
        stack: ['Loading state', 'Motion design']
      },
      {
        label: 'Wave Scanner',
        role: '02 / 05 · COMPONENT INTERACTION',
        visual: 'wave',
        text: 'Validation that reads as a gentle sweep across the form, not a wall of red error text.',
        stack: ['Form validation', 'Motion design']
      },
      {
        label: 'Triple Petal',
        role: '03 / 05 · COMPONENT INTERACTION',
        visual: 'petal',
        text: 'Three facets unfold from a shared centre, then settle back — one platform built from independent business modules.',
        stack: ['Navigation', 'SVG']
      },
      {
        label: 'Folder Drop',
        role: '04 / 05 · COMPONENT INTERACTION',
        visual: 'folder',
        text: 'Batch upload for the ERP: drag a document in, the folder opens and swallows it with a soft bounce.',
        stack: ['Drag & drop', 'Upload flow']
      },
      {
        label: 'Card Stack',
        role: '05 / 05 · COMPONENT INTERACTION',
        visual: 'stack',
        text: 'Three list cards slide into a new order — one clean drag, and the whole view follows.',
        stack: ['List reordering', 'SVG']
      }
    ]
  },
  {
    id: 'motor',
    kicker: 'EMBEDDED SYSTEMS · STEPPER MOTOR / 2023',
    title: 'Inside the motor I learned to control',
    blurb: 'Stator windings, rotor, bearings and end caps — the hardware behind the STM32 control logic.',
    cover: '',
    scene: 'stepper',
    tags: ['STM32', 'Embedded C', 'Motor control'],
    steps: [
      {
        label: 'Exploded view',
        role: 'HARDWARE · FROM THE INSIDE OUT',
        visual: 'motor',
        text: 'Stator windings, rotor, bearings and end caps slide together into one compact core. I learned the motor as a set of interacting parts — stator windings, rotor and bearings — rather than treating it as a black box.',
        stack: ['Stator', 'Rotor', 'Bearings', 'End caps']
      },
      {
        label: 'Control logic',
        role: 'STM32 · FIRMWARE',
        image: 'assets/cards/rtu-signal.webp',
        text: 'I developed and debugged stepper-motor control logic on STM32, using that mechanical understanding to reason about phase sequence, holding torque and the failure modes that show up on real hardware rather than in a simulation.',
        stack: ['STM32', 'Embedded C', 'Motor control', 'Debugging']
      }
    ]
  }
];
