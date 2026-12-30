export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://brahmand.innvt.in';

export const IS_PREVIEW_HOST =
  SITE_URL.includes('dev.') || SITE_URL.includes('staging.') || SITE_URL.includes('localhost');

export const SITE_CONFIG = {
  name: 'Brahmand',
  nativeScripts: 'ബ്രഹ്മാണ്ഡം · ब्रह्माण्ड',
  tagline: 'The Real-Physics 1:1 Spatial Omniverse Engine',
  organization: 'TheBrahmandFoundation',
  ecosystem: 'Innvt',
  githubUrl: 'https://github.com/TheBrahmandFoundation/Brahmand',
  innvtUrl: 'https://innvt.in',
  description:
    'Brahmand is a pure-Rust, wgpu/Metal 1:1 true-scale real-physics AR/VR and 2D spatial metaverse & omniverse engine spanning 29 orders of magnitude — from 10^26 m extragalactic filaments down to 1 mm Earth precision with zero mock scientific data.',
} as const;

export interface CosmicScaleSpec {
  id: string;
  milestone: string;
  scaleLabel: string;
  title: string;
  summary: string;
  datasets: string[];
  physicsHighlights: string[];
}

export const COSMIC_SCALES: CosmicScaleSpec[] = [
  {
    id: 'solar-system',
    milestone: 'Milestone 1',
    scaleLabel: '1:1 AU · 45 AU → LEO',
    title: 'True-Scale Photorealistic Solar System & Live Earth Sky',
    summary:
      'Every planet, moon, ring system, and asteroid renders at exact 1:1 physical radii and live NASA/JPL DE440s positions — with real-time IAU 2006/2000A Earth rotation, live local day/night terminators, Black Marble night city lights, and topocentric sky rendering matched to your real-world location.',
    datasets: [
      'NASA/JPL DE440s SPK + pck00011.tpc + gm_de440.tpc',
      '60,000 numbered NASA/JPL SBDB asteroids (Main Belt & Trojans)',
      'Live JPL CNEOS NEO close approaches & CelesTrak OMM orbits',
      'NASA/USGS triaxial planetary maps & Cassini PDS ring profiles',
    ],
    physicsHighlights: [
      'IAU 2006/2000A ERA(UT1) Earth orientation verified < 0.01° vs JPL Horizons',
      'Live IAS15 (15th-order) + Einstein–Infeld–Hoffmann 1PN GR (+43.02"/cy Mercury precession)',
      'Analytic 3D solar eclipse umbra & Saturn oblate ring shadows',
      'Saemundsson/Bennett refraction & Mallama–Hilton visual magnitudes',
    ],
  },
  {
    id: 'milky-way',
    milestone: 'Milestone 2',
    scaleLabel: '10²¹ m · Galactic',
    title: '3D Milky Way Galaxy & Live Exoplanet Discovery Lab',
    summary:
      'Zoom seamlessly out of the Solar System into a physically grounded 3D Milky Way powered by real ESA Gaia DR3 parallaxes, Reid et al. (2019) VLBI spiral-arm structure, OpenNGC nebulae and clusters, and a genuine transit-folding exoplanet discovery workbench.',
    datasets: [
      '40,001 real 3D ESA Gaia DR3 stars (all-sky bright + <100 pc neighborhood)',
      '13,970 OpenNGC nebulae, open clusters, globular clusters & Messier objects',
      '6,130 NASA Exoplanet Archive confirmed worlds + 8,074 TESS TOIs',
      '1,309 real VizieR XO-1b transit photometry measurements',
    ],
    physicsHighlights: [
      'Reid et al. (2019) BeSSeL 4-arm logarithmic spiral & Galactic Bar',
      'Exact IAU J2000 ICRS ↔ Galactic coordinate matrix & v_c(R₀) = 240 km/s',
      'Box Least Squares (BLS) transit periodogram & Keplerian radial velocity solver',
      'Kopparapu (2013) conservative & optimistic stellar habitable zone boundaries',
    ],
  },
  {
    id: 'cosmic-web',
    milestone: 'Milestone 3',
    scaleLabel: '10²⁶ m · Cosmological',
    title: 'Extragalactic Universe & Large-Scale Cosmic Web',
    summary:
      'Traverse measured extragalactic space across the Local Group, Andromeda (M31), Virgo Supercluster, Laniakea, Great Attractor, Coma, and Shapley filaments on a jitter-free 4-level i128 + f64 coordinate grid.',
    datasets: [
      '25,000 Cosmicflows-4 real galaxy groups (Tully et al. 2023)',
      'Measured Hubble-flow distances out to 417 Mpc',
      'Named Local Group, Virgo M87, Coma, Shapley & Sloan Great Wall landmarks',
    ],
    physicsHighlights: [
      'Planck 2018 flat ΛCDM cosmology (H₀ = 67.4 km/s/Mpc, t₀ = 13.796 Gyr)',
      'Comoving, luminosity & angular-diameter distance integration to high redshift',
      'Dual-frustum Infinite Reverse-Z projection with zero f32 depth collapse',
    ],
  },
  {
    id: 'deep-time',
    milestone: 'Milestone 4',
    scaleLabel: '−13,200 → +17,191 yr',
    title: 'Deep Past & Future Time Corrections',
    summary:
      'Travel across millennia with historically accurate ΔT Earth-rotation corrections, lunisolar axial precession tracing the North Celestial Pole from Thuban to Polaris to Vega, and 3D Gaia proper motion reshaping constellations.',
    datasets: [
      'Morrison–Stephenson–Hohenkerk–Zawilski (2021) & Espenak–Meeus ΔT',
      'Vondrák–Capitaine–Wallace (2011) long-term IAU 2006 precession',
      '3D ESA Gaia DR3 proper motions (pmRA, pmDec, parallax)',
    ],
    physicsHighlights: [
      '25,771-year axial precession verified across −2800 BCE Thuban → +14,000 CE Vega',
      '18.6-year lunar nodal & solar semiannual nutation cycles',
      'GPU-propagated 3D starfield deformation across tens of thousands of years',
    ],
  },
  {
    id: 'earth-xr',
    milestone: 'Milestone 5',
    scaleLabel: '1 m → 1 mm · Earth & XR',
    title: 'Earth Surface Precision, Living History & Engineering Physics',
    summary:
      'Descend continuously to WGS84 surface precision with S2 Level-30 geospatial indexing, primary-source Living History Time-Windows, NIST continuum FEM engineering labs, and native cross-reality spatial rendering.',
    datasets: [
      'Natural Earth 1:110m WGS84 cities & coastlines + S2 Level-30 (< 1 cm²)',
      'OGC 3D Tiles 1.1 screen-space-error refinement',
      'NIST/CODATA 2022 structural & quantum materials constants',
    ],
    physicsHighlights: [
      'Euler–Bernoulli Direct-Stiffness FEM solver verified to 1.21 × 10⁻¹² relative error',
      '1930 Dandi Salt Satyagraha astronomical sunrise reconstruction & archive provenance',
      'Cross-platform 63 mm IPD off-axis Reverse-Z stereo projection for XR headsets',
    ],
  },
];

export interface ArchitecturePillar {
  label: string;
  title: string;
  description: string;
}

export const ARCHITECTURE_PILLARS: ArchitecturePillar[] = [
  {
    label: 'Zero-Mock Scientific Integrity',
    title: 'SHA-256 Verified Public Scientific Provenance',
    description:
      'Every orbital kernel, triaxial planetary radius, asteroid orbit, star parallax, galaxy group, and material constant is cryptographically verified on disk against authoritative NASA, JPL, ESA, IAU, USGS, CelesTrak, and NIST catalogs.',
  },
  {
    label: 'Pure Rust · #![forbid(unsafe_code)]',
    title: 'Memory-Safe Kernel & Native GPU Pipeline',
    description:
      'Built from scratch in Pure Rust on wgpu with Metal, Vulkan, and DX12 backends. No legacy C++ or C# game-engine overhead, no browser WebGL compromises, and deterministic 60–120+ FPS spatial rendering.',
  },
  {
    label: '4-Level i128 + f64 Precision',
    title: '29 Orders of Magnitude Without Jitter',
    description:
      'Hierarchical i128 cosmic-to-terrestrial cell coordinates paired with camera-relative f64 transforms and Reverse-Z depth eliminate floating-point wobble from 10²⁶ m extragalactic space down to 1 mm on Earth.',
  },
  {
    label: 'Local-First & NSA CNSA 2.0 Posture',
    title: 'Offline-Ready Science With Post-Quantum Standards',
    description:
      'Core astronomical simulation runs 100% locally on your device without requiring an Innvt server. Ecosystem release integrity and security governance follow NIST FIPS 203/204/205 (NSA CNSA 2.0) standards.',
  },
];

export interface PlatformRow {
  family: string;
  targets: string;
  backend: string;
  status: string;
}

export const PLATFORM_MATRIX: PlatformRow[] = [
  {
    family: 'Desktop (Mac-First Active)',
    targets: 'macOS (Apple Silicon)',
    backend: 'Native Rust + wgpu Metal + CoreLocation HAL',
    status: 'Active Verification (Build 201)',
  },
  {
    family: 'Desktop (Cross-Platform)',
    targets: 'Windows · Linux · Omega OS',
    backend: 'Native Rust + wgpu DX12 / Vulkan',
    status: 'Shared Kernel Ready · Packaging After Mac Sign-Off',
  },
  {
    family: 'Mobile & Tablet',
    targets: 'iOS · iPadOS · Android · Foldables',
    backend: 'Native Rust + wgpu Metal / Vulkan + ARKit / ARCore',
    status: 'Shared Kernel Ready · Packaging After Mac Sign-Off',
  },
  {
    family: 'Spatial Computing & AR/VR',
    targets: 'Apple Vision Pro · Android XR · Meta Quest · AR Glasses',
    backend: 'CompositorServices · OpenXR 1.1 Reverse-Z Stereo',
    status: 'Stereo HAL Verified · Hardware QA After Mac Sign-Off',
  },
];

export const VERIFIED_METRICS = [
  { value: '29', unit: 'orders of magnitude', detail: '10²⁶ m cosmos → 1 mm Earth precision' },
  { value: '154,861+', unit: 'real catalog records', detail: 'SHA-256 locked NASA/JPL/ESA/USGS data' },
  { value: '< 0.01°', unit: 'Horizons Earth parity', detail: 'IAU 2006/2000A live day/night accuracy' },
  { value: '100%', unit: 'Pure Rust · zero mocks', detail: '#![forbid(unsafe_code)] native GPU engine' },
] as const;
