/**
 * Real work history from the interactive CV. Each role shows the capability
 * it added — the through-line that makes the ThermoSight build credible.
 */
export const roles = [
  {
    date: '2026.10 — 2026.11',
    role: 'Digital Twin Developer',
    org: 'Changsha University of Science & Technology · Bucket-wheel Reclaimer',
    detail: 'Built a digital-twin HMI binding a 3D model to six motion channels — travel, slew, luff, wheel, belt and tripper — and audited axes and limits so the animation matched the real machine. Delivered the node-binding spec and Blender model for the client’s FStudio component.',
    tags: ['3D / HMI', 'Blender', 'FStudio', 'Systems audit'],
    link: { label: 'Explore the 3D model', href: '#work', work: 'twin' }
  },
  {
    date: '2026.09 — 2026.12',
    role: 'Teaching Assistant',
    org: 'Xi’an Jiaotong-Liverpool University · Suzhou',
    detail: 'TA for Mathematics for AI & Data Science, Networking & Distributed Computing and Technology Fundamentals — 5 classes, about 150 students. Mentored lab sessions on debugging and problem-solving.',
    tags: ['Teaching', 'Mentoring', 'Communication'],
    link: { label: 'See mentorship work', href: '#work', work: 'mentorship' }
  },
  {
    date: '2026.07 — 2026.09',
    role: 'AI Algorithm Intern',
    org: 'Hunan Water Planning & Design Institute',
    detail: 'Crawled every water-resource tender on Hunan’s public bidding portal since machine-led tendering. Fitted a logistic regression to learn the quote bands companies favour and derived the winning-probability quote for the institute; a DeepSeek layer scored company–project fit.',
    tags: ['Crawler', 'Logistic regression', 'DeepSeek'],
    link: { label: 'View the tender model', href: '#work', work: 'tender' }
  },
  {
    date: '2026.06',
    role: 'Simultaneous Interpreter & Technical Translator',
    org: 'Oecusse Reservoir Project · Timor-Leste',
    detail: 'Interpreted high-level negotiation and bidding meetings and translated a large body of water-engineering documents. Also built an interactive flood visualisation for the Governor of Oecusse: real drone-surveyed terrain with a rainfall slider that floods the valley.',
    tags: ['Interpretation', 'Water engineering', 'Web visualisation'],
    link: { label: 'Explore the flood model', href: '#work', work: 'flood' }
  },
  {
    date: '2025.06 — 2025.09',
    role: 'Edge Computing R&D Intern',
    org: 'Hunan Water Planning & Design Institute',
    detail: 'Proposed migrating legacy RTUs from MCUs to high-performance CPUs so the board can run an on-device vision model that reads water level at the edge and sends only the result — with the final gate decision kept by staff.',
    tags: ['Edge AI', 'RTU', 'CV at the edge', 'Human-in-the-loop'],
    link: { label: 'Explore the RTU board', href: '#work', work: 'rtu' }
  },
  {
    date: '2025.02 — 2025.06',
    role: 'AI + Drone Research Intern',
    org: 'Zhicheng Huishang Info Tech · Dam Safety Center',
    detail: 'Used infrared temperature differences to find seepage and piping invisible in visible light. Fused RGB to filter vegetation and water, read RTK coordinates from drone imagery and plotted them on maps so crews could navigate straight to each problem point. This is where ThermoSight began.',
    tags: ['Thermal imaging', 'RGB fusion', 'RTK geo', 'Origin of ThermoSight'],
    link: { label: 'See the infrared work', href: '#work', work: 'drone' }
  },
  {
    date: '2024.06 — 2024.08',
    role: 'Software Architecture & UI Design Intern',
    org: 'Zhongxiang Intelligent Construction · Middle Platform',
    detail: 'The company wanted one ERP across every business line; vendor demos looked ugly and felt stiff, so the team designed the component interactions in-house — eight-dot loading, wave validation, triple-petal expansion, folder drop and card stack.',
    tags: ['UI / UX', 'Design systems', 'Prototyping'],
    link: { label: 'View the micro-interactions', href: '#work', work: 'ux' }
  },
  {
    date: '2023.06 — 2023.08',
    role: 'Embedded Systems Intern',
    org: 'Zhicheng Huishang Information Technology',
    detail: 'Hands-on STM32 work: developed and debugged stepper-motor control logic by reading the motor as stator windings, rotor and bearings rather than a black box.',
    tags: ['STM32', 'Embedded C', 'Motor control'],
    link: { label: 'Inside the motor', href: '#work', work: 'motor' }
  }
];
