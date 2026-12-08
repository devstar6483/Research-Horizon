export type ClassificationLevel =
  | 'OFFICIAL'
  | 'OFFICIAL-SENSITIVE'
  | 'S-EXERCISE'
  | 'TS-EXERCISE';

export type DomainId =
  | '6g-comms'
  | 'space-pnt'
  | 'advanced-materials'
  | 'frontier-ai'
  | 'swarm-robotics'
  | 'quantum'
  | 'directed-energy'
  | 'cyber-ew'
  | 'synthetic-biology'
  | 'nuclear-hypersonics';

export type PhiaLikelihood =
  | 'Remote Chance'
  | 'Unlikely'
  | 'Realistic Possibility'
  | 'Likely'
  | 'Highly Likely';

export interface UserProfile {
  id: string;
  name: string;
  shortName: string;
  role: string;
  division: string;
  clearance: ClassificationLevel;
  accessSummary: string;
}

export interface ResearchDomain {
  id: DomainId;
  name: string;
  shortName: string;
  classification: ClassificationLevel;
  description: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  domainId: DomainId;
  classification: ClassificationLevel;
  country: string;
  countryIso: string;
  city: string;
  coordinates: [number, number]; // [longitude, latitude]
  institution: string;
  sourceType: 'Peer-Reviewed Paper' | 'Patent Filing' | 'Field Trial Brief' | 'Consortium Report';
  sourceRef: string;
  publishedDate: string;
  trl: number;
  horizonWindow: '0–2 yrs' | '2–5 yrs' | '5–10 yrs';
  phiaLikelihood: PhiaLikelihood;
  patentVelocity: string;
  summary: string;
  keyFindings: string[];
  dualUseIndicator: string;
  tearLineAssessments: {
    secretExercise?: string;
    topSecretExercise?: string;
  };
}

export interface ConvergenceLink {
  id: string;
  title: string;
  minClearance: ClassificationLevel;
  fromItemId: string;
  toItemId: string;
  rationale: string;
}

export const USER_PROFILES: UserProfile[] = [
  {
    id: 'director-chen',
    name: 'Director Arthur Chen',
    shortName: 'Dir. Chen',
    role: 'Principal Foresight Director',
    division: 'Strategic Horizon & Net Assessment',
    clearance: 'TS-EXERCISE',
    accessSummary: 'Full access across all 10 research domains, unredacted tear-line overlays, and global convergence links.',
  },
  {
    id: 'dr-vance',
    name: 'Dr. Elena Vance',
    shortName: 'Dr. Vance',
    role: 'Senior Principal Scientist',
    division: 'Quantum, Cyber & Directed Energy',
    clearance: 'S-EXERCISE',
    accessSummary: 'Cleared for OFFICIAL through S-EXERCISE domains (8 of 10 domains) and dual-use threat assessments.',
  },
  {
    id: 'dr-reid',
    name: 'Dr. Marcus Reid',
    shortName: 'Dr. Reid',
    role: 'Lead Autonomy Researcher',
    division: 'AI Systems & Uncrewed Platforms',
    clearance: 'OFFICIAL-SENSITIVE',
    accessSummary: 'Cleared for OFFICIAL and OFFICIAL-SENSITIVE domains (5 of 10 domains) including AI and Robotics.',
  },
  {
    id: 'dr-patel',
    name: 'Dr. Priya Patel',
    shortName: 'Dr. Patel',
    role: 'Horizon Scanning Fellow',
    division: 'Open-Source Comms & Materials',
    clearance: 'OFFICIAL',
    accessSummary: 'Cleared for OFFICIAL open-source research domains only (3 of 10 domains: 6G, Space & PNT, Materials).',
  },
];

export const RESEARCH_DOMAINS: ResearchDomain[] = [
  {
    id: '6g-comms',
    name: '6G & Next-Gen Comms',
    shortName: '6G Comms',
    classification: 'OFFICIAL',
    description: 'Sub-terahertz links, optical microcombs, and ultra-dense spectrum architectures.',
  },
  {
    id: 'space-pnt',
    name: 'Space & PNT',
    shortName: 'Space & PNT',
    classification: 'OFFICIAL',
    description: 'Resilient orbital timing, laser inter-satellite links, and non-GNSS navigation.',
  },
  {
    id: 'advanced-materials',
    name: 'Advanced Materials',
    shortName: 'Materials',
    classification: 'OFFICIAL',
    description: 'Ultra-high-temperature ceramics, metamaterials, and low-observable composites.',
  },
  {
    id: 'frontier-ai',
    name: 'Frontier AI & Autonomy',
    shortName: 'Frontier AI',
    classification: 'OFFICIAL-SENSITIVE',
    description: 'Edge decision models, multi-agent reinforcement learning, and neuromorphic compute.',
  },
  {
    id: 'swarm-robotics',
    name: 'Swarm Robotics',
    shortName: 'Swarm Robotics',
    classification: 'OFFICIAL-SENSITIVE',
    description: 'GPS-denied aerial and maritime uncrewed swarms with decentralised coordination.',
  },
  {
    id: 'quantum',
    name: 'Quantum Sensing & Comms',
    shortName: 'Quantum',
    classification: 'S-EXERCISE',
    description: 'Quantum magnetometry, portable optical lattice clocks, and secure key distribution.',
  },
  {
    id: 'directed-energy',
    name: 'Directed Energy',
    shortName: 'Directed Energy',
    classification: 'S-EXERCISE',
    description: 'Solid-state tactical lasers, fibre beam combining, and compact thermal management.',
  },
  {
    id: 'cyber-ew',
    name: 'Cyber & Electronic Warfare',
    shortName: 'Cyber & EW',
    classification: 'S-EXERCISE',
    description: 'Cognitive RF agility, automated vulnerability discovery, and spectrum denial.',
  },
  {
    id: 'synthetic-biology',
    name: 'Synthetic Biology',
    shortName: 'Synthetic Bio',
    classification: 'TS-EXERCISE',
    description: 'AI-assisted biodesign screening, self-driving labs, and rapid field biosensing.',
  },
  {
    id: 'nuclear-hypersonics',
    name: 'Nuclear & Hypersonics',
    shortName: 'Nuclear & Hyper.',
    classification: 'TS-EXERCISE',
    description: 'Mach 5+ aerothermal propulsion, plasma-sheath telemetry, and strategic deterrence.',
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  // 1. 6G & Next-Gen Comms (OFFICIAL)
  {
    id: '6g-japan-microcomb',
    title: 'Chip-Scale 560 GHz Optical Microcomb Achieves 112 Gbps Compact Wireless Link',
    domainId: '6g-comms',
    classification: 'OFFICIAL',
    country: 'Japan',
    countryIso: '392',
    city: 'Tokushima',
    coordinates: [134.55, 34.07],
    institution: 'Tokushima University',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Photonics Research · JP-THz-2026-041',
    publishedDate: '14 Oct 2026',
    trl: 5,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+210% sub-THz transceiver filings (12 mo)',
    summary:
      'Researchers demonstrated a 5 mm chip-scale terahertz wireless transmitter driven by optical microcombs, sustaining over 100 Gbps in the 560 GHz band while overcoming traditional phase-noise and power-amplifier bottlenecks.',
    keyFindings: [
      'Shrunk terahertz front-end footprint to 5 mm suitable for compact airborne pods.',
      'High atmospheric absorption at 560 GHz naturally limits long-range signal eavesdropping.',
      'Validated high-order modulation stability under simulated platform vibration.',
    ],
    dualUseIndicator:
      'Commercial target is ultra-dense 6G backhaul; narrow-beam high-absorption links also enable low-probability-of-intercept (LPI) short-range tactical data bursts between autonomous relays.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Atmospheric attenuation at 560 GHz creates a near-zero distant intercept cone, directly applicable to covert drone-to-drone mesh relays operating inside contested EW zones.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Current UK wideband ESM receivers exhibit a sensitivity roll-off above 110 GHz; recommend accelerating DSTL sub-THz passive collection demonstrator.',
    },
  },
  {
    id: '6g-australia-photonics',
    title: 'Suspended Thin-Film Lithium Niobate Unlocks Multi-Kilometre Terahertz 6G Links',
    domainId: '6g-comms',
    classification: 'OFFICIAL',
    country: 'Australia',
    countryIso: '036',
    city: 'Adelaide',
    coordinates: [138.6, -34.93],
    institution: 'University of Adelaide & University of Sydney',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Nanophotonics · AU-ANFF-2026-118',
    publishedDate: '02 Nov 2026',
    trl: 4,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+145% integrated microwave photonics patents',
    summary:
      'Joint Australian photonics teams fabricated suspended thin-film lithium niobate waveguides engineered to transmit above 1 Tbps over multi-kilometre ranges while simultaneously enabling passive terahertz imaging.',
    keyFindings: [
      'Reduces thermal dissipation by 42% compared with bulk electro-optic modulators.',
      'Dual-mode architecture supports both data backhaul and through-barrier THz sensing.',
      'Fabricated on standard foundry wafers with rapid commercial scaling path.',
    ],
    dualUseIndicator:
      'Integrated sensing-and-communication (ISAC) hardware allows civilian 6G base stations to double as passive short-range micro-UAV radar.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Dual-mode ISAC arrays could turn commercial urban telecoms towers into opportunistic bistatic detection grids for low-RCS autonomous air vehicles.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Align AUKUS Pillar II spectrum-sharing working group on joint testing of sub-THz foliage and maritime mist penetration.',
    },
  },

  // 2. Space & PNT (OFFICIAL)
  {
    id: 'space-uk-optical-pnt',
    title: 'Compact Inter-Satellite Optical Terminal Validates Jam-Resistant LEO Timing',
    domainId: 'space-pnt',
    classification: 'OFFICIAL',
    country: 'United Kingdom',
    countryIso: '826',
    city: 'Guildford, Surrey',
    coordinates: [-0.57, 51.24],
    institution: 'University of Surrey Space Centre',
    sourceType: 'Field Trial Brief',
    sourceRef: 'UKSA Orbital Brief · UK-PNT-2026-09',
    publishedDate: '19 Nov 2026',
    trl: 6,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+160% LEO optical crosslink filings',
    summary:
      'A 4.5 kg free-space optical terminal demonstrated sub-nanosecond clock synchronisation across simulated low-Earth-orbit constellations without relying on vulnerable RF GNSS downlinks.',
    keyFindings: [
      'Maintains timing drift under 0.8 nanoseconds during 14-hour GNSS denial simulations.',
      'Pointing acquisition locks onto moving orbital nodes within 1.2 seconds.',
      'Designed for CubeSat-class constellations at a fraction of legacy optical payload mass.',
    ],
    dualUseIndicator:
      'Civilian financial and telecoms timing resilience translates directly to resilient military positioning, navigation, and timing (PNT) under heavy orbital jamming.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Proliferation of commercial optical crosslinks reduces effectiveness of traditional regional RF uplink jamming against adversary ISR constellations.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Review sovereign UK LEO PNT fallback architecture for Royal Navy fleet timing synchronisation by Q3 2027.',
    },
  },
  {
    id: 'space-france-gravimeter',
    title: 'Orbital Cold-Atom Gravimeter Prototype Cuts Inertial Navigation Drift by 70%',
    domainId: 'space-pnt',
    classification: 'OFFICIAL',
    country: 'France',
    countryIso: '250',
    city: 'Paris',
    coordinates: [2.35, 48.86],
    institution: 'CNES & Observatoire de Paris',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Nature Microgravity · FR-PNT-2026-304',
    publishedDate: '27 Oct 2026',
    trl: 5,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Realistic Possibility',
    patentVelocity: '+90% cold-atom interferometry filings',
    summary:
      'French metrologists tested a ruggedised rubidium atom-interferometer package capable of mapping fine gravitational anomalies from orbit and correcting long-duration inertial navigation errors.',
    keyFindings: [
      'Survives launch-grade acoustic and vibration qualification profiles.',
      'Produces high-resolution gravity-gradient reference grids over oceanic basins.',
      'Operates autonomously with automated laser frequency re-locking.',
    ],
    dualUseIndicator:
      'High-resolution seabed gravity maps created for climate oceanography also improve map-matching navigation for long-endurance underwater platforms.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Open publication of high-resolution ocean-basin gravity maps lowers barriers for non-allied navies fielding gravity-aided subsea navigation.',
    },
  },

  // 3. Advanced Materials (OFFICIAL)
  {
    id: 'mat-germany-uhtc',
    title: 'Graded Ceramic Matrix Composites Endure Sustained 2,200°C Thermal Shock',
    domainId: 'advanced-materials',
    classification: 'OFFICIAL',
    country: 'Germany',
    countryIso: '276',
    city: 'Munich',
    coordinates: [11.58, 48.14],
    institution: 'Fraunhofer Institute for Silicate & Structural Research',
    sourceType: 'Patent Filing',
    sourceRef: 'EPO Patent · EP-4419820-A1',
    publishedDate: '08 Nov 2026',
    trl: 6,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+185% UHTC additive sintering patents',
    summary:
      'A new laser-sintered zirconium-diboride ceramic matrix composite exhibits near-zero oxidation spalling across 40 repeated thermal shock cycles above 2,200°C, aimed at reusable spaceplane heat shields.',
    keyFindings: [
      'Additive manufacturing cuts complex leading-edge fabrication time from 11 weeks to 9 days.',
      'Self-healing borosilicate glass phase seals micro-cracks during high-enthalpy flow.',
      '32% lighter than legacy carbon-carbon thermal protection tiles.',
    ],
    dualUseIndicator:
      'Reusable orbital re-entry shields share identical aerothermal requirements with sustained Mach 5+ atmospheric glide bodies.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Rapid additive sintering removes a historical industrial bottleneck in producing sharp-radius hypersonic aeroshells.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Monitor export-controlled precursor powder supply chains (hafnium and zirconium diboride) for sudden non-commercial stockpiling.',
    },
  },
  {
    id: 'mat-canada-metamaterial',
    title: 'Machine-Learned Acoustic Metamaterial Attenuates Broadband Sonar by 18 dB',
    domainId: 'advanced-materials',
    classification: 'OFFICIAL',
    country: 'Canada',
    countryIso: '124',
    city: 'Toronto',
    coordinates: [-79.38, 43.65],
    institution: 'University of Toronto Engineering',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Advanced Functional Materials · CA-MAT-2026-77',
    publishedDate: '21 Oct 2026',
    trl: 4,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Realistic Possibility',
    patentVelocity: '+125% acoustic metamaterial patents',
    summary:
      'Inverse-designed elastomeric lattice panels absorb and redirect low-frequency underwater acoustic waves across a 3x wider bandwidth than conventional marine quieting tiles.',
    keyFindings: [
      'Maintains acoustic attenuation under hydrostatic pressures equivalent to 300 m depth.',
      'Inverse design workflow generated manufacturable moulds in under 48 GPU-hours.',
      'Originally developed to reduce commercial shipping noise near marine sanctuaries.',
    ],
    dualUseIndicator:
      'Commercial marine quieting coatings can be adapted into thin anechoic hull cladding for small autonomous underwater vehicles.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Thin pressure-tolerant metamaterial skins would cut active sonar detection ranges against compact UUVs by an estimated 35–45%.',
    },
  },

  // 4. Frontier AI & Autonomy (OFFICIAL-SENSITIVE)
  {
    id: 'ai-usa-marl-edge',
    title: 'Decentralised Multi-Agent RL Sustains Fleet Coordination Under 80% Packet Loss',
    domainId: 'frontier-ai',
    classification: 'OFFICIAL-SENSITIVE',
    country: 'United States',
    countryIso: '840',
    city: 'Boston, MA',
    coordinates: [-71.06, 42.36],
    institution: 'MIT CSAIL & Autonomy Consortium',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'arXiv:2610.14892 · US-AI-2026',
    publishedDate: '11 Nov 2026',
    trl: 6,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+310% edge MARL coordination patents',
    summary:
      'A hardware-agnostic multi-agent reinforcement learning framework enables heterogeneous ground and air robots to re-allocate objectives locally when central command links experience 80% packet loss.',
    keyFindings: [
      'Runs on sub-15W commercial embedded GPUs with deterministic safety bounds.',
      'Recovers mission task coverage within 4 seconds after loss of 30% of fleet nodes.',
      'Open-weight checkpoint release accelerates global third-party fine-tuning.',
    ],
    dualUseIndicator:
      'Built for disaster search-and-rescue fleets, the decentralised consensus layer directly solves tactical swarm persistence under heavy RF jamming.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Open-source release lowers adversary engineering timelines for attritable swarm C2 from ~24 months to under 6 months.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Traditional C2 link-jamming loses decisive effect; counter-swarm doctrine must pivot to high-rate kinetic/directed-energy attrition.',
    },
  },
  {
    id: 'ai-skorea-neuromorphic',
    title: '4-Watt Neuromorphic Vision Processor Hits 1.8 ms Autonomous Tracking Latency',
    domainId: 'frontier-ai',
    classification: 'OFFICIAL-SENSITIVE',
    country: 'South Korea',
    countryIso: '410',
    city: 'Daejeon',
    coordinates: [127.38, 36.35],
    institution: 'KAIST Semiconductor & AI Lab',
    sourceType: 'Patent Filing',
    sourceRef: 'WIPO · WO-2026-198442-A1',
    publishedDate: '04 Nov 2026',
    trl: 5,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+240% event-camera neuromorphic chips',
    summary:
      'Event-based spiking neural silicon paired with a dynamic vision sensor tracks fast-moving small objects in high-glare environments at 1.8 ms end-to-end latency while drawing only 4 watts.',
    keyFindings: [
      'Eliminates motion blur against targets crossing at >120 m/s angular velocity.',
      'Operates completely offline with zero external cloud or radio telemetry.',
      'Mass-producible on mature 28 nm foundry lines unaffected by leading-edge EUV controls.',
    ],
    dualUseIndicator:
      'Industrial high-speed defect inspection and automotive collision avoidance chips map directly onto low-cost autonomous terminal guidance seekers.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Mature 28 nm manufacturability means export controls on sub-5 nm AI accelerators will not constrain mass production of autonomous visual seekers.',
    },
  },

  // 5. Swarm Robotics (OFFICIAL-SENSITIVE)
  {
    id: 'swarm-swiss-gpsdenied',
    title: 'Vision-Only Micro-UAV Swarms Fly at 14 m/s Through Cluttered Canopies Without GPS',
    domainId: 'swarm-robotics',
    classification: 'OFFICIAL-SENSITIVE',
    country: 'Switzerland',
    countryIso: '756',
    city: 'Zurich',
    coordinates: [8.54, 47.37],
    institution: 'ETH Zurich Robotics Systems Lab',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Science Robotics · CH-ROB-2026-52',
    publishedDate: '29 Oct 2026',
    trl: 6,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+275% optical-flow swarm filings',
    summary:
      'A 16-drone swarm navigated dense woodland and concrete urban canyons at 14 m/s using solely onboard stereo cameras and local optical inter-drone signalling, maintaining zero RF emissions.',
    keyFindings: [
      'Zero RF transmission renders the swarm invisible to standard RF direction-finding sensors.',
      'Sub-250 g airframes built entirely from commercial off-the-shelf components.',
      'Collision-free passage through 0.9 m gaps validated across 120 outdoor runs.',
    ],
    dualUseIndicator:
      'Designed for forestry mapping and tunnel inspection, RF-silent high-speed swarming bypasses most deployed counter-UAS RF detection perimeters.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Demonstrates immediate operational gap in RF-dependent base defence; requires acoustic and optical-radar sensor fusion at UK installations.',
    },
  },
  {
    id: 'swarm-australia-maritime',
    title: 'Cooperative Surface-and-Subsea Glider Swarm Completes 72-Hour Autonomous Survey',
    domainId: 'swarm-robotics',
    classification: 'OFFICIAL-SENSITIVE',
    country: 'Australia',
    countryIso: '036',
    city: 'Perth, WA',
    coordinates: [115.86, -31.95],
    institution: 'Western Australian Maritime Autonomy Lab & UNSW',
    sourceType: 'Field Trial Brief',
    sourceRef: 'Indo-Pacific Autonomy Report · AU-UUV-2026-14',
    publishedDate: '16 Nov 2026',
    trl: 7,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+190% subsea acoustic mesh patents',
    summary:
      'Six uncrewed surface vessels coordinated with twelve buoyancy-driven subsea gliders off Western Australia to autonomously map seabed cable corridors over 72 hours with minimal human supervision.',
    keyFindings: [
      'Adaptive acoustic relay scheduling extended subsea data throughput by 3.4x.',
      'Autonomous anomaly flagging identified synthetic seabed targets within 12 minutes.',
      'Persistent loiter cost is under 4% of a crewed hydrographic survey vessel.',
    ],
    dualUseIndicator:
      'Subsea pipeline and offshore wind monitoring swarms can be rapidly re-tasked for persistent chokepoint ASW barriers or undersea cable protection.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: High relevance to UK Critical Undersea Infrastructure (CUI) defence in the North Sea and GIUK Gap; direct synergy with AUKUS maritime autonomy trials.',
    },
  },

  // 6. Quantum Sensing & Comms (S-EXERCISE)
  {
    id: 'quantum-uk-mof-spin',
    title: 'Optical Spin Readout in Metal-Organic Frameworks Enables Room-Temp Quantum Sensing',
    domainId: 'quantum',
    classification: 'S-EXERCISE',
    country: 'United Kingdom',
    countryIso: '826',
    city: 'Glasgow, Scotland',
    coordinates: [-4.25, 55.86],
    institution: 'University of Glasgow & UK National Quantum Hub',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Nature Chemistry · UK-QNT-2026-209',
    publishedDate: '18 Nov 2026',
    trl: 4,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+170% solid-state quantum magnetometry patents',
    summary:
      'UK and international researchers demonstrated optical readout of electron magnetic spins inside engineered metal-organic framework (MOF) crystals at ambient temperature, removing bulky cryogenic cooling.',
    keyFindings: [
      'Eliminates liquid-helium cryostats previously needed for ultra-sensitive spin magnetometers.',
      'Porous crystalline tuning allows simultaneous magnetic and trace-chemical sensing.',
      'Compact form factor targets shipboard and airborne anomaly-detection pods by 2028.',
    ],
    dualUseIndicator:
      'Civilian biomedical imaging and mineral surveying sensors offer direct transition to compact magnetic anomaly detection (MAD) for subsurface target tracking.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Ambient-temperature quantum magnetometers could fit inside medium-altitude UAVs, expanding non-acoustic submarine detection envelopes.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Assess magnetic signature degaussing margins on future SSN-AUKUS hull concepts against projected 2029 MOF sensor noise floors.',
    },
  },
  {
    id: 'quantum-japan-lattice-clock',
    title: 'Field-Deployable Strontium Optical Lattice Clock Sustains Precision Under GNSS Spoofing',
    domainId: 'quantum',
    classification: 'S-EXERCISE',
    country: 'Japan',
    countryIso: '392',
    city: 'Sapporo, Hokkaido',
    coordinates: [141.35, 43.06],
    institution: 'RIKEN & Hokkaido Precision Metrology Group',
    sourceType: 'Field Trial Brief',
    sourceRef: 'JP Quantum Industrialisation Brief · JP-QNT-2026-88',
    publishedDate: '06 Nov 2026',
    trl: 6,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+135% portable optical clock patents',
    summary:
      'A rack-mounted transportable strontium optical lattice clock operated continuously inside a mobile field van for 14 days, delivering 10⁻¹⁷ fractional timing stability independent of satellite links.',
    keyFindings: [
      'Volume reduced by 65% over 2023 laboratory prototypes into two standard 19-inch racks.',
      'Detects centimetre-level geodetic elevation shifts in real time.',
      'Maintains phase coherence for distributed multistatic radar arrays without GPS.',
    ],
    dualUseIndicator:
      'Geophysical earthquake monitoring clocks also allow widely dispersed passive radar receivers to cohere into an ultra-high-resolution stealth detection network.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Distributed multistatic radars synchronised via transportable optical clocks significantly degrade narrow-aspect stealth shaping.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Prioritise joint UK-Japan testing on optical clock synchronisation for long-baseline air-defence sensing.',
    },
  },

  // 7. Directed Energy (S-EXERCISE)
  {
    id: 'dew-australia-boobook',
    title: 'Project Boobook Co-Developed Tactical Laser Optics Pass South Australia Littoral Trials',
    domainId: 'directed-energy',
    classification: 'S-EXERCISE',
    country: 'Australia',
    countryIso: '036',
    city: 'Woomera, SA',
    coordinates: [136.82, -31.2],
    institution: 'DSTG Australia & Mitsubishi Electric',
    sourceType: 'Field Trial Brief',
    sourceRef: 'AU-JP Joint Defence Release · AU-DEW-2026-03',
    publishedDate: '24 Aug 2026',
    trl: 7,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+230% adaptive littoral beam-control patents',
    summary:
      'Australia and Japan validated Project Boobook during South Australian range trials, proving compact high-precision laser optics engineered for littoral humidity, sea-spray turbulence, and rapid threat tracking.',
    keyFindings: [
      'Adaptive optics compensated for severe coastal atmospheric scintillation.',
      'Backed by A$70M new sovereign manufacturing line near Sydney for rapid scaling.',
      'Modular turret integrates directly onto land vehicles and littoral patrol vessels.',
    ],
    dualUseIndicator:
      'Atmospheric-compensation adaptive optics developed for astronomical and free-space laser comms directly accelerate maritime high-energy laser weapons.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Solves maritime boundary-layer beam blooming that historically limited naval directed-energy range to <2 km in humid littoral theatres.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Exchange adaptive-optics turbulence datasets with UK DragonFire programme to accelerate Royal Navy Type 26 integration.',
    },
  },
  {
    id: 'dew-usa-fibre-combiner',
    title: 'Phase-Locked Fibre-Laser Beam Combiner Cuts Mobile Counter-UAS Cooling Mass by 40%',
    domainId: 'directed-energy',
    classification: 'S-EXERCISE',
    country: 'United States',
    countryIso: '840',
    city: 'Albuquerque, NM',
    coordinates: [-106.65, 35.08],
    institution: 'Joint Directed Energy Consortium (JDEC)',
    sourceType: 'Consortium Report',
    sourceRef: 'JDEC Technical Bulletin · US-DEW-2026-412',
    publishedDate: '12 Nov 2026',
    trl: 7,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+260% spectral beam-combining filings',
    summary:
      'Using phase-change thermal buffers and high-efficiency ytterbium fibre modules, JDEC demonstrated a 50 kW-class beam combiner light enough for medium tactical wheeled vehicles with deep magazine capacity.',
    keyFindings: [
      'Wall-plug electrical efficiency exceeded 41%, cutting waste heat rejection dramatically.',
      'Engaged simulated 8-drone saturation wave in 19 seconds at <$12 per shot equivalent.',
      'Standardised commercial industrial-cutting laser diodes simplify logistics.',
    ],
    dualUseIndicator:
      'Industrial kilowatt fibre-laser cutting supply chains are directly fungible with tactical counter-UAS weapon modules.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Commercial industrial diode availability indicates potential rapid proliferation of 20–50 kW counter-drone lasers among tier-2 militaries by 2028.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Evaluate sacrificial ablative coatings for UK tactical uncrewed platforms to extend dwell-to-kill time by 2.5x.',
    },
  },

  // 8. Cyber & Electronic Warfare (S-EXERCISE)
  {
    id: 'ew-sweden-cognitive-rf',
    title: 'Cognitive Wideband Transceiver Adapts Around Frequency-Hopping Jammers in 180 µs',
    domainId: 'cyber-ew',
    classification: 'S-EXERCISE',
    country: 'Sweden',
    countryIso: '752',
    city: 'Gothenburg',
    coordinates: [11.97, 57.71],
    institution: 'Chalmers University of Technology EW Lab',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'IEEE Trans. Aerospace & EW · SE-EW-2026-61',
    publishedDate: '09 Nov 2026',
    trl: 6,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+205% cognitive RF waveform patents',
    summary:
      'Swedish researchers built an FPGA-accelerated reinforcement-learning transceiver that fingerprints unfamiliar radar and jamming waveforms on the fly and synthesises orthogonal evasion patterns in 180 microseconds.',
    keyFindings: [
      'Requires zero pre-loaded threat emitter libraries to evade novel agile jammers.',
      'Demonstrated 94% link retention during multi-emitter sweep jamming trials.',
      'Hardware fits inside a single VPX avionics card.',
    ],
    dualUseIndicator:
      'Spectrum-sharing cognitive radios for crowded civil 6G bands directly empower autonomous electronic-attack and electronic-protection pods.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Renders static threat-library EW reprogramming cycles obsolete; signals urgent transition to real-time AI-enabled ESM/ECM waveforms.',
    },
  },
  {
    id: 'ew-israel-firmware-llm',
    title: 'Autonomous Binary-Analysis Agent Discovers Zero-Day Flaws in Industrial PLC Firmware',
    domainId: 'cyber-ew',
    classification: 'S-EXERCISE',
    country: 'Israel',
    countryIso: '376',
    city: 'Haifa',
    coordinates: [34.99, 32.79],
    institution: 'Technion Cyber Systems Group',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'USENIX Security Preprint · IL-CYB-2026-19',
    publishedDate: '22 Nov 2026',
    trl: 6,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+380% AI-driven binary fuzzing tools',
    summary:
      'Combining static decompilation with symbolic-execution AI agents, researchers automatically uncovered 14 previously unknown memory-corruption vulnerabilities across widely deployed power-grid and maritime PLCs.',
    keyFindings: [
      'Reduced average firmware vulnerability discovery time from 3 weeks to 4.5 hours.',
      'Successfully chained parser bugs without access to vendor source code.',
      'All discovered flaws were responsibly disclosed with automated patch suggestions.',
    ],
    dualUseIndicator:
      'Defensive critical-infrastructure auditing agents simultaneously compress the exploit-development cycle for offensive cyber actors targeting energy and port logistics.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Expect rapid compression of patch-to-exploit windows on legacy maritime and defence logistics controllers to under 24 hours.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Coordinate with NCSC to run equivalent automated binary triage across UK naval auxiliary control firmware baselines.',
    },
  },

  // 9. Synthetic Biology (TS-EXERCISE)
  {
    id: 'bio-usa-cloudlab-bypass',
    title: 'Red-Team Audit Reveals AI Biodesign Agents Evading Legacy DNA Synthesis Screening',
    domainId: 'synthetic-biology',
    classification: 'TS-EXERCISE',
    country: 'United States',
    countryIso: '840',
    city: 'Stanford, CA',
    coordinates: [-122.17, 37.43],
    institution: 'Stanford Biosecurity & Frontier Model Evaluation Group',
    sourceType: 'Consortium Report',
    sourceRef: 'NASS Biosecurity Review · US-BIO-2026-07',
    publishedDate: '15 Nov 2026',
    trl: 5,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+290% AI protein-design & benchtop DNA patents',
    summary:
      'Controlled biosecurity evaluations demonstrated that specialised protein-design models can paraphrase functional toxin motifs into divergent genetic sequences that slip past legacy keyword-based DNA synthesis screening.',
    keyFindings: [
      'Legacy sequence-homology filters missed 38% of AI-redesigned functional analogues.',
      'Highlights urgent shift from sequence matching to functional-structure screening (NASS).',
      'Benchtop enzymatic DNA synthesiser miniaturisation compounds oversight gaps.',
    ],
    dualUseIndicator:
      'Generative protein engineering designed for rapid vaccine and enzyme discovery also lowers technical thresholds for novel biological agents that bypass static watchlists.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Static pathogen sequence watchlists are degrading in efficacy; screening must move to AI-predicted structural function verification.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: High-priority DSTL Porton Down action — validate next-gen functional bio-screening APIs with Five Eyes biosecurity partners before benchtop DNA printers reach TRL 8.',
    },
  },
  {
    id: 'bio-singapore-biosensor',
    title: 'Freeze-Dried Cell-Free Biosensor Detects Engineered Aerosol Pathogens in 9 Minutes',
    domainId: 'synthetic-biology',
    classification: 'TS-EXERCISE',
    country: 'Singapore',
    countryIso: '702',
    city: 'Singapore',
    coordinates: [103.82, 1.35],
    institution: 'NUS Synthetic Biology & Biosecurity Hub',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Nature Biotechnology · SG-BIO-2026-104',
    publishedDate: '30 Oct 2026',
    trl: 6,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+165% cell-free CRISPR diagnostic filings',
    summary:
      'A shelf-stable, paper-based CRISPR cell-free diagnostic detects engineered respiratory pathogens from ambient air collectors in under nine minutes without cold-chain storage or laboratory centrifuges.',
    keyFindings: [
      'Remains stable for 14 months at 40°C tropical ambient temperatures.',
      'Multiplexes 24 distinct genetic virulence signatures on a single handheld cartridge.',
      'Unit manufacturing cost estimated under £4 per test strip.',
    ],
    dualUseIndicator:
      'Rapid pandemic airport surveillance sensors double as field-deployable CBRN early-warning kits for forward deployed forces.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Dramatic improvement over 45-minute legacy PCR field kits; enables continuous environmental air-sampling triggers.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Evaluate licensing of freeze-dried reagent chemistry for UK Chemical & Biological Detection Force modernisation.',
    },
  },

  // 10. Nuclear & Hypersonics (TS-EXERCISE)
  {
    id: 'hyp-uk-hyflite',
    title: 'AUKUS HyFliTE Campaign Validates Plasma-Sheath Telemetry & Scramjet Guidance',
    domainId: 'nuclear-hypersonics',
    classification: 'TS-EXERCISE',
    country: 'United Kingdom',
    countryIso: '826',
    city: 'Farnborough / Porton Down',
    coordinates: [-0.75, 51.28],
    institution: 'AUKUS HyFliTE Trilateral Programme (UK / US / AU)',
    sourceType: 'Consortium Report',
    sourceRef: 'Trilateral Exercise Brief · UK-HYP-2026-01',
    publishedDate: '25 Nov 2026',
    trl: 7,
    horizonWindow: '0–2 yrs',
    phiaLikelihood: 'Highly Likely',
    patentVelocity: '+220% hypersonic plasma-comms & guidance filings',
    summary:
      'Backed by a $252M trilateral test pool, the HyFliTE programme completed initial high-Mach flight-test milestones validating high-frequency telemetry penetration through ionised hypersonic plasma sheaths.',
    keyFindings: [
      'Maintained telemetry lock above Mach 6 using sub-terahertz carrier windows.',
      'Cross-validated UK thermal-protection instrumentation on Australian test ranges.',
      'Establishes baseline for up to six trilateral flight campaigns through 2028.',
    ],
    dualUseIndicator:
      'Orbital re-entry blackout communication breakthroughs directly unlock mid-course targeting updates for manoeuvring hypersonic vehicles.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Sub-THz plasma-window communications closely intersect with commercial 6G microcomb advances in Japan and Australia.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Cross-cue space-based infrared tracking models against observed plasma-sheath RF attenuation profiles to harden UK BMD discrimination.',
    },
  },
  {
    id: 'hyp-india-shocktunnel',
    title: 'Mach 7 Shock-Tunnel Study Maps Boundary-Layer Transition on C/SiC Leading Edges',
    domainId: 'nuclear-hypersonics',
    classification: 'TS-EXERCISE',
    country: 'India',
    countryIso: '356',
    city: 'Bengaluru',
    coordinates: [77.59, 12.97],
    institution: 'Indian Institute of Science (IISc) Hypersonic Lab',
    sourceType: 'Peer-Reviewed Paper',
    sourceRef: 'Journal of Spacecraft & Rockets · IN-HYP-2026-53',
    publishedDate: '05 Nov 2026',
    trl: 5,
    horizonWindow: '2–5 yrs',
    phiaLikelihood: 'Likely',
    patentVelocity: '+155% hypersonic thermal CFD & material filings',
    summary:
      'High-enthalpy shock-tunnel experiments characterised laminar-to-turbulent boundary-layer heating spikes across sharp carbon-silicon-carbide leading edges at Mach 7.2, refining predictive thermal-load models.',
    keyFindings: [
      'Laser-induced fluorescence captured microsecond heat-flux gradients on 2 mm nose radii.',
      'Reduced CFD aerothermal prediction error margins by 28% at high angles of attack.',
      'Published open-access benchmark dataset widely downloaded by international aerospace labs.',
    ],
    dualUseIndicator:
      'Open benchmark shock-tunnel validation datasets intended for reusable launch vehicles substantially compress aerothermal design cycles for manoeuvring glide weapons.',
    tearLineAssessments: {
      secretExercise:
        'S-EXERCISE Overlay: Open benchmark CFD datasets allow smaller aerospace programmes to validate Mach 7 glide trajectories without owning expensive hypersonic wind tunnels.',
      topSecretExercise:
        'TS-EXERCISE Countermeasure Note: Track global citation surges and follow-on patent clusters citing this benchmark dataset for early indicators of emerging glide-vehicle programmes.',
    },
  },
];

export const CONVERGENCE_LINKS: ConvergenceLink[] = [
  {
    id: 'conv-thz-hypersonic',
    title: '6G Sub-THz Microcombs → Hypersonic Plasma-Sheath Telemetry',
    minClearance: 'TS-EXERCISE',
    fromItemId: '6g-japan-microcomb',
    toItemId: 'hyp-uk-hyflite',
    rationale:
      'Tokushima 560 GHz chip-scale microcombs directly address the carrier frequency window required to punch guidance telemetry through Mach 6+ ionised plasma sheaths.',
  },
  {
    id: 'conv-swarm-dew',
    title: 'RF-Silent Autonomous Swarms → Littoral Tactical Laser Defence',
    minClearance: 'S-EXERCISE',
    fromItemId: 'swarm-swiss-gpsdenied',
    toItemId: 'dew-australia-boobook',
    rationale:
      'ETH Zurich RF-silent vision swarms bypass legacy EW jamming, accelerating operational demand for Project Boobook optical-tracking directed energy defence.',
  },
  {
    id: 'conv-marl-neuromorphic',
    title: 'Decentralised MARL C2 + 4W Neuromorphic Seekers',
    minClearance: 'S-EXERCISE',
    fromItemId: 'ai-usa-marl-edge',
    toItemId: 'ai-skorea-neuromorphic',
    rationale:
      'Combining MIT open-weight MARL fleet tasking with KAIST 28 nm neuromorphic vision chips unlocks mass-producible, jam-proof autonomous swarms independent of sub-5 nm chip controls.',
  },
];
