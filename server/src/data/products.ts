import { Product } from '../types.js';

export const SEEDED_PRODUCTS: Product[] = [
  // Developer Gear
  {
    id: 'prod-dev-01',
    name: 'Keychron Q1 Pro Wireless Custom Mechanical Keyboard',
    brand: 'Keychron',
    category: 'Developer Gear',
    price: 199.99,
    originalPrice: 219.99,
    rating: 4.8,
    reviewsCount: 342,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
    summary: 'Full CNC aluminum 75% wireless mechanical keyboard with hot-swappable switches and QMK/VIA support.',
    description: 'Engineered for software engineers and mechanical keyboard enthusiasts. Features aircraft-grade CNC aluminum body, double-gasket acoustic dampening, hot-swappable sockets, and seamless multi-device Bluetooth 5.1 / Type-C connectivity.',
    specs: {
      'Layout': '75% Compact (81 Keys)',
      'Connectivity': 'Bluetooth 5.1 / Type-C Wired',
      'Battery Life': 'Up to 300 Hours (RGB Off)',
      'Switches': 'K Pro Red (Linear / Pre-lubed)',
      'Body Material': 'Full CNC Machined Aluminum',
      'Programmability': 'QMK / VIA Web App Support',
      'Weight': '1820g'
    },
    tags: ['Mechanical', 'Wireless', 'Hot-Swappable', 'Developer Favorite'],
    pros: [
      'Superb acoustic dampening and build rigidity',
      'Cross-platform macOS & Windows keycaps included',
      'Instant QMK key remapping without installing proprietary bloatware'
    ],
    cons: [
      'Heavy chassis designed for desktop placement only',
      'Keycaps are non-shine-through PBT'
    ],
    inStock: true,
    stockCount: 18,
    isFeatured: true,
    valueScore: 92
  },
  {
    id: 'prod-dev-02',
    name: 'Dell UltraSharp 32" 4K USB-C Hub Monitor (U3223QE)',
    brand: 'Dell',
    category: 'Developer Gear',
    price: 689.99,
    originalPrice: 799.99,
    rating: 4.7,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    summary: 'IPS Black technology display with 2000:1 contrast ratio and built-in 90W USB-C hub with RJ45 Ethernet.',
    description: 'Transform your development workspace. IPS Black technology brings deep blacks and true 4K color reproduction. Connect your laptop with a single USB-C cable for 90W charging, 4K video, dual-monitor daisy chaining, and gigabit ethernet.',
    specs: {
      'Resolution': '3840 x 2160 (4K UHD) at 60Hz',
      'Panel': 'IPS Black 2000:1 Contrast',
      'Color Gamut': '100% sRGB, 98% DCI-P3',
      'Power Delivery': '90W USB-C PD Charging',
      'Ports': 'HDMI 2.1, DP 1.4, 5x USB 3.2, RJ45 Gigabit LAN',
      'KVM Switch': 'Auto KVM for dual PC workstation',
      'Stand Adjustment': 'Height, Tilt, Swivel, Pivot 90°'
    },
    tags: ['4K Monitor', 'USB-C Hub', 'IPS Black', 'KVM Switch'],
    pros: [
      'IPS Black delivers deep blacks rivaling budget OLEDs without burn-in risk',
      'Built-in 90W PD and RJ45 eliminates desktop cable clutter',
      'Auto KVM seamlessly shares keyboard and mouse between two laptops'
    ],
    cons: [
      'Limited to 60Hz refresh rate (not for high-FPS gaming)',
      'Premium price point requiring spending rule approval'
    ],
    inStock: true,
    stockCount: 7,
    isFeatured: true,
    valueScore: 88
  },
  {
    id: 'prod-dev-03',
    name: 'Logitech MX Master 3S Performance Wireless Ergonomic Mouse',
    brand: 'Logitech',
    category: 'Developer Gear',
    price: 99.99,
    originalPrice: 119.99,
    rating: 4.9,
    reviewsCount: 1840,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    summary: 'Quiet-click ergonomic productivity mouse with 8K DPI glass-tracking sensor and MagSpeed electromagnetic scroll wheel.',
    description: 'The industry benchmark mouse for engineers, designers, and power users. Scrolls 1,000 lines per second in hyper-fast mode, tracks on any surface including clear glass, and features whisper-quiet clicks.',
    specs: {
      'Sensor': 'Darkfield High Precision (200 - 8000 DPI)',
      'Scroll Wheel': 'MagSpeed Electromagnetic with SmartShift',
      'Battery': '500 mAh Li-Po (Up to 70 days per charge)',
      'Connectivity': 'Bluetooth Low Energy & Logi Bolt USB Receiver',
      'Buttons': '7 buttons with customizable thumb gesture pad',
      'Multi-Device': 'Logitech Flow across 3 computers'
    },
    tags: ['Ergonomic Mouse', 'Silent Click', 'Multi-Device', 'Best Seller'],
    pros: [
      'MagSpeed scroll allows lightning navigation through massive source code files',
      '90% quieter clicks compared to predecessors',
      'Flawless ergonomic thumb rest and side thumb wheel for horizontal scroll'
    ],
    cons: [
      'Right-handed sculpted shape only',
      'Slightly heavier than lightweight gaming mice (141g)'
    ],
    inStock: true,
    stockCount: 42,
    isFeatured: false,
    valueScore: 96
  },
  {
    id: 'prod-dev-04',
    name: 'CalDigit TS4 Thunderbolt 4 Docking Station (18 Ports)',
    brand: 'CalDigit',
    category: 'Developer Gear',
    price: 399.99,
    originalPrice: 429.99,
    rating: 4.8,
    reviewsCount: 290,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    summary: 'The ultimate 18-port Thunderbolt 4 dock delivering 98W host charging and 2.5GbE high-speed networking.',
    description: 'Designed for high-performance developer setups. Powers dual 6K Apple Pro Display XDR or dual 4K 144Hz monitors. Packed with 2.5 Gigabit Ethernet, UHS-II SD card readers, front/back USB-C 10Gbps ports, and 98W certified USB-PD charging.',
    specs: {
      'Interface': 'Thunderbolt 4 / USB4 (40Gbps)',
      'Total Ports': '18 Ports (3x TB4, 5x USB-A 3.2, 3x USB-C 10G, 2.5GbE, DP 1.4)',
      'Power Delivery': '98W Certified to Host Laptop',
      'Networking': '2.5 Gigabit Ethernet (2.5GbE)',
      'Audio': 'Front 3.5mm combo + Rear 3.5mm in/out',
      'Compatibility': 'macOS Monterey or later, Windows 10/11'
    },
    tags: ['Thunderbolt 4', 'Docking Station', 'Dual Monitor', 'Pro Workflow'],
    pros: [
      'Industry-leading 18 ports with true Thunderbolt 4 bandwidth',
      'Full 98W power delivery reliably charges 16-inch MacBook Pro under load',
      'Integrated 2.5GbE for blazing LAN file transfers and NAS connectivity'
    ],
    cons: [
      'Substantial aluminum housing gets warm under heavy dock usage',
      'Requires external high-wattage power brick'
    ],
    inStock: true,
    stockCount: 9,
    valueScore: 86
  },

  // Audio & Sound
  {
    id: 'prod-aud-01',
    name: 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
    brand: 'Sony',
    category: 'Audio & Sound',
    price: 349.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    summary: 'Flagship active noise canceling with Auto NC Optimizer, 8 microphones, and 30-hour battery life.',
    description: 'The premier headphones for deep focus in open-plan offices and remote coffee shops. Dual processors and 8 microphones attenuate ambient speech and low-frequency aircraft rumble with surgical precision. Supports Sony LDAC high-res audio.',
    specs: {
      'ANC System': 'Dual Processor V1 + HD QN1 with 8 Microphones',
      'Driver': '30mm Carbon Fiber Composite Dome',
      'Battery': '30 Hours (ANC On) / 40 Hours (ANC Off)',
      'Quick Charge': '3 min charge gives 3 hours playback',
      'Weight': '250g Ultra-lightweight',
      'Codecs': 'LDAC, AAC, SBC with DSEE Extreme AI Audio Upscaling'
    },
    tags: ['Noise Canceling', 'LDAC High-Res', '30hr Battery', 'Top Rated'],
    pros: [
      'Unmatched active noise cancellation against vocal chatter and office background noise',
      'Crystal-clear call microphones using 4 beamforming mics and AI voice pickup',
      'Extremely comfortable pressure-relieving synthetic leather headband'
    ],
    cons: [
      'Earcups do not fold inwards into a compact clamshell shape',
      'Touch controls can trigger accidentally when adjusting on head'
    ],
    inStock: true,
    stockCount: 22,
    isFeatured: true,
    valueScore: 94
  },
  {
    id: 'prod-aud-02',
    name: 'Bose QuietComfort Ultra Wireless Headphones',
    brand: 'Bose',
    category: 'Audio & Sound',
    price: 379.99,
    originalPrice: 429.99,
    rating: 4.7,
    reviewsCount: 880,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    summary: 'World-class spatial audio with Bose Immersive Sound and legendary QuietComfort active noise cancellation.',
    description: 'Experience audio that sounds like it is playing right in front of you without external speakers. Bose CustomTune technology measures your unique ear canal shape to calibrate frequency response and acoustic isolation in real time.',
    specs: {
      'Spatial Tech': 'Bose Immersive Audio (Still & Motion tracking modes)',
      'Battery': '24 Hours (Standard ANC) / 18 Hours (Immersive Audio)',
      'Bluetooth': '5.3 with Snapdragon Sound (aptX Adaptive)',
      'Design': 'Fold-flat cast aluminum hinges with protective travel case',
      'Weight': '252g'
    },
    tags: ['Spatial Audio', 'Foldable', 'CustomTune', 'Travel Friendly'],
    pros: [
      'Folds flat for compact packing in executive backpacks',
      'Immersive audio creates a convincing soundstage for acoustic tracks and movies',
      'Physical volume slider strip with haptic feedback'
    ],
    cons: [
      'Slightly shorter battery life when Immersive Audio mode is active (18h)',
      'Price sits at upper bracket of office expense limits'
    ],
    inStock: true,
    stockCount: 14,
    valueScore: 87
  },
  {
    id: 'prod-aud-03',
    name: 'Shure MV7+ Podcast & Streaming XLR/USB Microphone',
    brand: 'Shure',
    category: 'Audio & Sound',
    price: 279.99,
    originalPrice: 299.99,
    rating: 4.9,
    reviewsCount: 460,
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    summary: 'Hybrid USB-C and XLR broadcast dynamic microphone with onboard DSP, digital popper stopper, and LED touch strip.',
    description: 'Broadcast studio vocal clarity for remote executive meetings, podcasting, and technical presentations. Dynamic capsule ignores room echo and keyboard clicks. Connects directly to USB-C or pro XLR audio interfaces.',
    specs: {
      'Capsule': 'Dynamic (Cardioid Polar Pattern)',
      'Outputs': 'USB-C (24-bit/48kHz) and XLR Dual Outputs',
      'DSP Features': 'Auto Level Mode, Digital Popper Stopper, Real-time Denoiser',
      'Lighting': 'Customizable multi-color LED Touch Strip with Mute',
      'Headphone Out': '3.5mm Zero-latency direct monitoring'
    },
    tags: ['Broadcast Mic', 'USB & XLR', 'Onboard DSP', 'Noise Rejection'],
    pros: [
      'Cardioid dynamic design rejects mechanical keyboard clicks and room echoes',
      'Dual USB and XLR allows starting with USB now and upgrading to XLR mixer later',
      'MOTIV Mix desktop app provides automatic leveling and compression'
    ],
    cons: [
      'Desk stand or boom arm required (not included in baseline box)',
      'Requires close proximity (2-4 inches) for rich proximity bass effect'
    ],
    inStock: true,
    stockCount: 12,
    valueScore: 91
  },
  {
    id: 'prod-aud-04',
    name: 'Sennheiser Momentum True Wireless 4 Earbuds',
    brand: 'Sennheiser',
    category: 'Audio & Sound',
    price: 249.99,
    originalPrice: 299.99,
    rating: 4.6,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    summary: 'Audiophile-grade 7mm TrueResponse transducers with lossless Auracast and adaptive noise cancellation.',
    description: 'Pristine acoustic fidelity in an everyday carry form factor. Features Qualcomm Snapdragon Sound, Bluetooth 5.4 with LE Audio Auracast, Qi wireless charging fabric case, and 30-hour total playback.',
    specs: {
      'Driver': '7mm TrueResponse Dynamic Transducer',
      'Connectivity': 'Bluetooth 5.4, Auracast, aptX Lossless, LC3',
      'Battery': '7.5 Hours per charge, 30 Hours with Qi Case',
      'Water Resistance': 'IP54 splash and dust resistant',
      'Microphones': '6-mic array with automatic wind noise reduction'
    },
    tags: ['Audiophile Earbuds', 'Lossless Audio', 'Auracast', 'IP54'],
    pros: [
      'Best-in-class sonic balance and treble separation for in-ear monitors',
      'Future-proof Auracast and LC3 Bluetooth codec support',
      'Premium tactile fabric woven charging case'
    ],
    cons: [
      'ANC is slightly less aggressive than Sony or Bose top-tier buds',
      'Requires custom tip sizing for secure gym fit'
    ],
    inStock: true,
    stockCount: 19,
    valueScore: 89
  },

  // Ergonomics & Workspace
  {
    id: 'prod-erg-01',
    name: 'Herman Miller Embody Ergonomic Office Chair (Graphite)',
    brand: 'Herman Miller',
    category: 'Ergonomics',
    price: 1395.00,
    originalPrice: 1595.00,
    rating: 4.9,
    reviewsCount: 940,
    image: 'https://images.unsplash.com/photo-1580481077195-c3a821a506cb?auto=format&fit=crop&w=800&q=80',
    summary: 'Designed with 30+ medical physicians to stimulate blood and oxygen flow during 12+ hour coding sprints.',
    description: 'The pinnacle of ergonomics. The pixelated support matrix backrest automatically adapts to your micro-movements, distributing weight evenly and reducing spinal pressure. 12-year 24/7 warranty included.',
    specs: {
      'Backrest': 'Dynamic Pixelated Support Matrix with Spine Alignment',
      'Seat': 'Four-layer breathable suspension seat',
      'Armrests': 'Fully adjustable height and width',
      'Warranty': '12-Year Official Manufacturer Warranty (3-Shift Rated)',
      'Max Weight': '300 lbs (136 kg)',
      'Assembly': 'Shipped fully assembled in crate'
    },
    tags: ['Ergonomic Chair', 'Executive Grade', '12-Year Warranty', 'Spine Health'],
    pros: [
      'Eliminates lower-back fatigue and sciatic nerve tension during long sessions',
      'Pixelated matrix flexes synchronously with natural posture changes',
      'Legendary 12-year warranty covers all structural and mechanical components'
    ],
    cons: [
      'Significant capital investment exceeding standard individual transaction limits',
      'No built-in neck rest (requires third-party attachment)'
    ],
    inStock: true,
    stockCount: 4,
    valueScore: 84
  },
  {
    id: 'prod-erg-02',
    name: 'Branch Ergonomic Chair Pro with Adjustable Lumbar',
    brand: 'Branch',
    category: 'Ergonomics',
    price: 349.00,
    originalPrice: 389.00,
    rating: 4.7,
    reviewsCount: 1150,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80',
    summary: 'High-performance ergonomic task chair with 8 points of adjustment and double-woven breathable mesh.',
    description: 'Engineered to bring premium ergonomic support within standard corporate and personal stipends. Features adjustable lumbar pad, synchronized tilt with 3 lock positions, 3D armrests, and high-density supportive foam cushion.',
    specs: {
      'Adjustment Points': '8 Points (Lumbar, Tilt Tension, Seat Depth, 3D Arms)',
      'Materials': 'Italian-designed double woven nylon mesh & high-density foam',
      'Certifications': 'BIFMA Level 3 Certified, GreenGuard Gold',
      'Height Range': 'Optimal for individuals 5\'2" to 6\'3"',
      'Weight Capacity': '275 lbs'
    },
    tags: ['Ergonomic Chair', 'Best Value', 'BIFMA Certified', 'Within Budget'],
    pros: [
      'Optimal price-to-ergonomics ratio under standard $500 company stipends',
      'Breathable double-woven mesh stays cool throughout humid days',
      'Firm lumbar support pad provides immediate lower spine relief'
    ],
    cons: [
      'Requires 20 minutes self-assembly with included hex keys',
      'Foam seat cushion is firmer than plush executive recliners'
    ],
    inStock: true,
    stockCount: 28,
    isFeatured: true,
    valueScore: 98
  },
  {
    id: 'prod-erg-03',
    name: 'Ergotron LX Heavy-Duty Desk Mount Single Monitor Arm',
    brand: 'Ergotron',
    category: 'Ergonomics',
    price: 189.99,
    originalPrice: 209.99,
    rating: 4.8,
    reviewsCount: 710,
    image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80',
    summary: 'Patented Constant Force lift-and-pivot technology tested to 10,000 cycles for effortless screen repositioning.',
    description: 'Free up valuable desk surface and position your display at eye level to prevent cervical neck strain. Supports monitors up to 34 inches and 25 lbs with smooth fingertip elevation and 360-degree rotation.',
    specs: {
      'Capacity': 'Displays up to 34" and 7 to 25 lbs (3.2 to 11.3 kg)',
      'VESA Mount': '75x75mm and 100x100mm compatible',
      'Lift Range': '13 inches (33 cm) vertical elevation',
      'Tilt / Pan': '75° Tilt, 360° Pan, 360° Portrait-Landscape Rotation',
      'Mount Type': 'Heavy-duty 2-piece desk clamp and grommet bracket'
    },
    tags: ['Monitor Arm', 'Constant Force', 'Desk Organization', 'Neck Relief'],
    pros: [
      'Constant Force mechanism stays in position without drifting or sagging',
      'Integrated cable routing channels hide HDMI and power cords cleanly',
      'Solid polished aluminum and steel construction backed by 10-year warranty'
    ],
    cons: [
      'Clamp requires desk edge overhang of at least 1.5 inches',
      'Not rated for ultra-wide 49-inch curved monitors (requires HX model)'
    ],
    inStock: true,
    stockCount: 16,
    valueScore: 93
  },
  {
    id: 'prod-erg-04',
    name: 'Grovemade Solid Walnut & Merino Wool Executive Desk Pad',
    brand: 'Grovemade',
    category: 'Ergonomics',
    price: 140.00,
    originalPrice: 160.00,
    rating: 4.9,
    reviewsCount: 380,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    summary: 'Handcrafted German merino wool felt desk pad with solid American walnut leather accent band.',
    description: 'Defines your creative workspace with tactile warmth, acoustic dampening, and wrist comfort. German merino wool felt naturally repels stains and protects your desktop from keyboard abrasions and mouse friction.',
    specs: {
      'Dimensions': 'Extra Large: 38" x 16" (96.5 x 40.6 cm)',
      'Materials': '100% German Merino Wool Felt (3mm thick) & Solid American Walnut',
      'Backing': 'Non-slip natural cork underlayment',
      'Origin': 'Handcrafted in Portland, Oregon'
    },
    tags: ['Desk Pad', 'Merino Wool', 'Solid Walnut', 'Aesthetic Luxury'],
    pros: [
      'Warm natural texture cushions forearms during intensive typing',
      'Dense wool felt dampens hollow mechanical keyboard bottoming sound',
      'Understated minimalist aesthetic elevates any workstation'
    ],
    cons: [
      'Optical mouse gliding is higher resistance than hard speed-cloth gaming mats',
      'Requires occasional lint-roller maintenance'
    ],
    inStock: true,
    stockCount: 25,
    valueScore: 89
  },

  // Smart Productivity
  {
    id: 'prod-smt-01',
    name: 'reMarkable 2 Paper Tablet with Marker Plus & Folio',
    brand: 'reMarkable',
    category: 'Smart Productivity',
    price: 499.00,
    originalPrice: 579.00,
    rating: 4.7,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    summary: 'The world’s thinnest digital notebook (4.7mm) with paper-like Canvas display and digital handwriting conversion.',
    description: 'Replace notebooks and printouts with an ultra-focused digital paper tablet. Zero notifications, zero blue-light fatigue, and 2-week battery life. Includes the Marker Plus stylus with integrated eraser and Book Folio cover.',
    specs: {
      'Display': '10.3" Monochrome Canvas Display (1872 x 1404, 226 DPI)',
      'Thickness': '4.7 mm (World\'s Thinnest Tablet)',
      'Battery': 'Up to 2 Weeks continuous active usage',
      'Stylus': 'Marker Plus with built-in top eraser (No charging needed)',
      'Storage': '8 GB Internal Storage (100,000 pages of notes)',
      'Sync': 'Seamless cloud sync to Mac, Windows, iOS, and Android'
    },
    tags: ['Paper Tablet', 'Distraction Free', 'Handwriting AI', 'Executive Gift'],
    pros: [
      'Tactile surface friction authentically replicates pen on luxury paper',
      'Distraction-free OS prevents social media and notification interruptions',
      'Handwriting-to-text AI converts rough meeting notes to typed documents'
    ],
    cons: [
      'No screen front-light (requires ambient room lighting like real paper)',
      'Monochrome display not suited for color diagrams or media consumption'
    ],
    inStock: true,
    stockCount: 11,
    isFeatured: true,
    valueScore: 90
  },
  {
    id: 'prod-smt-02',
    name: 'BenQ ScreenBar Halo Wireless Monitor Light Bar',
    brand: 'BenQ',
    category: 'Smart Productivity',
    price: 179.00,
    originalPrice: 199.00,
    rating: 4.8,
    reviewsCount: 650,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    summary: 'Zero screen glare asymmetrical optical monitor lamp with wireless rotary controller and ambient back-light.',
    description: 'Eliminate screen glare and ocular fatigue. Asymmetrical optical design directs 500 lux illumination purely onto your keyboard and desk area without hitting the display glass. Ambient rear lighting balances contrast ratios.',
    specs: {
      'Optics': 'Asymmetrical Optical Design (Zero Screen Glare)',
      'Controller': 'Wireless 2.4GHz Smart Rotary Dial with Haptic Ring',
      'Color Temp': '2700K Warm to 6500K Cool White (Stepless)',
      'Illuminance': 'Center illuminance 800 Lux (45cm height)',
      'Rear Light': 'Built-in backlight for balanced room contrast',
      'Mount': 'Patented counterweight clamp fits curved & flat monitors'
    },
    tags: ['Monitor Light Bar', 'Eye Care', 'Zero Glare', 'Wireless Dial'],
    pros: [
      'Asymmetrical hood ensures zero light reflects off glossy or matte monitors',
      'Wireless rotary dial allows adjusting brightness and warmth from mouse hand',
      'Rear backlight mode prevents eye strain in dimly lit programming sessions'
    ],
    cons: [
      'Dial controller requires 3x AAA batteries rather than USB-C recharge',
      'Top mount clamp may block clip-on webcams without adapter'
    ],
    inStock: true,
    stockCount: 20,
    valueScore: 92
  },
  {
    id: 'prod-smt-03',
    name: 'Yubico YubiKey 5C NFC Security Key (Dual Pack)',
    brand: 'Yubico',
    category: 'Smart Productivity',
    price: 110.00,
    originalPrice: 120.00,
    rating: 4.9,
    reviewsCount: 1530,
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80',
    summary: 'Hardware-backed FIDO2 / WebAuthn dual USB-C and NFC multi-factor authentication keys.',
    description: 'Eliminate account takeover risk with phishing-resistant hardware cryptographic authentication. Supports FIDO2, WebAuthn, U2F, Smart Card (PIV), and OpenPGP across Google, GitHub, AWS, and enterprise identity providers.',
    specs: {
      'Protocols': 'FIDO2, WebAuthn, FIDO U2F, Smart Card (PIV), OTP, OpenPGP',
      'Connectors': 'USB-C and Contactless NFC',
      'Durability': 'Crush-resistant, IP68 water resistant, no battery required',
      'Packaging': 'Two-pack (One for primary keychain, one for safe-deposit backup)'
    },
    tags: ['Security Key', 'FIDO2 / WebAuthn', 'Zero Trust', 'Must Have'],
    pros: [
      'Unbreachable defense against sophisticated phishing and SIM-swap attacks',
      'Works instantly on iPhone/Android via NFC and laptop via USB-C',
      'Near-indestructible reinforced fiberglass casing'
    ],
    cons: [
      'Requires initial configuration across your critical developer services',
      'Very compact form factor requires tethering to prevent misplacement'
    ],
    inStock: true,
    stockCount: 35,
    valueScore: 97
  },
  {
    id: 'prod-smt-04',
    name: 'Anker Prime 27,650mAh Power Bank (250W) with Smart App',
    brand: 'Anker',
    category: 'Smart Productivity',
    price: 169.99,
    originalPrice: 189.99,
    rating: 4.8,
    reviewsCount: 780,
    image: 'https://images.unsplash.com/photo-1609592424109-dd9892f1b177?auto=format&fit=crop&w=800&q=80',
    summary: 'FAA airline-approved 99.54Wh powerhouse with 250W multi-device fast charge and real-time smart screen.',
    description: 'Keep your MacBook Pro, iPad, and phone charged anywhere in the world. Delivers up to 140W from a single USB-C port to recharge a 16-inch MacBook Pro to 50% in 28 minutes. Features dynamic color display and Bluetooth companion app.',
    specs: {
      'Capacity': '27,650 mAh / 99.54 Wh (Airline Approved TSA Compliant)',
      'Total Output': '250W Max across 2x USB-C and 1x USB-A',
      'Single Port Max': '140W USB-PD 3.1 Extended Power Range',
      'Recharge Time': 'Recharges to full in 37 minutes with 170W dual-input',
      'Display': 'Digital TFT screen showing wattage, health, and battery cycle count',
      'Weight': '665g'
    },
    tags: ['Power Bank', '140W PD 3.1', 'Airline Safe', 'Smart Display'],
    pros: [
      'Powers power-hungry development laptops during cross-country flights',
      'Color TFT screen displays live per-port voltage, wattage, and battery temp',
      'Recharges itself in just over half an hour with dual USB-C charging'
    ],
    cons: [
      'Noticeable heft (1.46 lbs) best carried in backpack rather than pocket',
      'Fast-charging generates slight internal fan warmth'
    ],
    inStock: true,
    stockCount: 15,
    valueScore: 91
  }
];
