/* ==========================================================================
   CHAMPION AUTO — Centralized Configuration & Spare Parts Catalog Dataset
   18 Realistic Two-Wheeler Spare Parts across 6 Brands & 6 Categories
   ========================================================================== */

window.CHAMPION_CONFIG = {
  businessName: "CHAMPION AUTO",
  tagline: "Retailer & Wholesaler of All Two-Wheeler Spare Parts",
  phone1Display: "+91 99676 77262",
  phone1Raw: "919967677262",
  phone2Display: "+91 95100 58659",
  phone2Raw: "919510058659",
  address: "Shop No. 14, The Business Point Complex, Opp. Ekta Hotel, Chhapi Highway, N. Gujarat - 385210",
  mapsQuery: "The Business Point Complex Opp Ekta Hotel Chhapi Highway Gujarat 385210",
  hours: "Mon – Sat: 9:00 AM – 8:30 PM | Sun: 10:00 AM – 2:00 PM"
};

window.CHAMPION_CATEGORIES = [
  {
    name: "Engine & Clutch",
    image: "assets/images/cat-engine.jpg",
    shortDesc: "Piston kits, cylinder blocks, clutch plates & gaskets"
  },
  {
    name: "Brakes & Suspension",
    image: "assets/images/cat-brakes.jpg",
    shortDesc: "Disc rotors, brake pads, calipers & rear shockers"
  },
  {
    name: "Electrical & Lighting",
    image: "assets/images/cat-electrical.jpg",
    shortDesc: "LED headlights, spark plugs, CDI & regulator units"
  },
  {
    name: "Body & Fairing",
    image: "assets/images/cat-body.jpg",
    shortDesc: "Side panels, front mudguards, visors & mirror sets"
  },
  {
    name: "Filters & Oils",
    image: "assets/images/cat-filters.jpg",
    shortDesc: "Air filters, oil filters & synthetic engine oils"
  },
  {
    name: "Chains & Sprockets",
    image: "assets/images/cat-chains.jpg",
    shortDesc: "Heavy-duty roller chains, front & rear sprocket kits"
  }
];

window.CHAMPION_BRANDS = [
  {
    name: "Bajaj",
    tagline: "Pulsar, Platina, CT & Discover",
    description: "Complete OEM-grade mechanical, clutch, electrical, and brake spares for commuter and performance Bajaj motorcycles.",
    models: ["Pulsar 125 / 150 / 180", "Pulsar NS160 / NS200", "Platina 100 / 110", "CT 100 / 110X", "Discover 125", "Avenger 160 / 220"]
  },
  {
    name: "TVS",
    tagline: "Apache, Jupiter, Raider & XL100",
    description: "Ready stock of genuine-spec spare parts covering TVS scooters, sports commuters, and heavy-duty mopeds.",
    models: ["Apache RTR 160 / 180 / 200", "Jupiter 110 / 125", "NTORQ 125", "Raider 125", "Sport / Star City+", "XL100 Heavy Duty"]
  },
  {
    name: "Hero",
    tagline: "Splendor, HF Deluxe & Passion",
    description: "Fast-moving daily service parts, engine kits, cables, and body panels for India's highest-selling commuter range.",
    models: ["Splendor+ / Super Splendor", "HF Deluxe / HF 100", "Passion Pro / XTEC", "Glamour 125", "Xtreme 125R / 160R", "Pleasure+ / Destini 125"]
  },
  {
    name: "Honda",
    tagline: "Activa, Shine, SP125 & Unicorn",
    description: "Precision-fit scooter and motorcycle spares for Honda 110cc–160cc engines, variators, brakes, and bodywork.",
    models: ["Activa 3G / 4G / 5G / 6G / 125", "CB Shine / SP 125", "Unicorn 150 / 160", "Dio 110 / 125", "Hornet 2.0", "Livo / CD 110 Dream"]
  },
  {
    name: "Suzuki",
    tagline: "Access, Burgman & Gixxer",
    description: "High-reliability filters, electricals, drive belts, brake discs, and body kits for Suzuki scooters and motorcycles.",
    models: ["Access 125", "Burgman Street 125", "Avenis 125", "Gixxer 155 / SF 155", "Gixxer 250 / SF 250", "V-Strom SX"]
  },
  {
    name: "Yamaha",
    tagline: "FZ, R15, MT-15 & RayZR",
    description: "Performance-grade chain sprockets, disc rotors, LED lighting, and engine parts for Yamaha sports & scooter lineups.",
    models: ["FZ-S V2 / V3 / V4", "YZF-R15 V3 / V4", "MT-15 V2", "Fascino 125 Fi", "RayZR 125 Fi", "FZ-X"]
  }
];

window.CHAMPION_PRODUCTS = [
  {
    id: "ca-001",
    sku: "BJ-ENG-1501",
    name: "Forged Piston & Ring Kit (Standard)",
    brand: "Bajaj",
    category: "Engine & Clutch",
    priceMin: 680,
    priceMax: 850,
    priceSort: 680,
    availability: "Fast Moving",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-engine.jpg",
    compatibility: ["Bajaj Pulsar 150 DTS-i", "Pulsar 150 Twin Disc", "Pulsar 150 Classic"],
    description: "High-compression aluminum alloy piston kit complete with chrome-plated rings, gudgeon pin, and circlips. Engineered to OEM tolerances for smooth thermal dissipation and long engine life.",
    specs: {
      "Part Type": "OEM Replacement Kit",
      "Size": "Standard (58.0 mm)",
      "Material": "Heat-Treated Cast Aluminum",
      "Box Contents": "Piston, Ring Set, Pin, Circlips"
    },
    wholesaleNote: "Special bulk slab pricing available on orders of 5+ kits for mechanics, garages, and sub-dealers."
  },
  {
    id: "ca-002",
    sku: "HR-ENG-1002",
    name: "Heavy-Duty Clutch Plate Set (4-Plate)",
    brand: "Hero",
    category: "Engine & Clutch",
    priceMin: 240,
    priceMax: 320,
    priceSort: 240,
    availability: "Fast Moving",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-engine.jpg",
    compatibility: ["Hero Splendor Plus", "HF Deluxe", "Passion Pro", "CD Deluxe"],
    description: "High-friction cork-composite clutch friction plates built to prevent slipping in stop-and-go city traffic and heavy rural highway loads.",
    specs: {
      "Set Size": "4 Friction Plates",
      "Application": "100cc Commuter Engines",
      "Heat Resistance": "Up to 260°C",
      "Warranty": "Manufacturer Fitment Guarantee"
    },
    wholesaleNote: "Fastest-moving garage consumable. Master carton (50 sets) pricing available on WhatsApp."
  },
  {
    id: "ca-003",
    sku: "HD-ENG-1253",
    name: "Cylinder Block Kit with Piston Assembly",
    brand: "Honda",
    category: "Engine & Clutch",
    priceMin: 1850,
    priceMax: 2200,
    priceSort: 1850,
    availability: "Retail & Wholesale",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-engine.jpg",
    compatibility: ["Honda CB Shine 125", "SP 125 BS4/BS6", "CBF Stunner 125"],
    description: "Complete top-end cylinder block rebuild kit featuring precision-honed cast-iron sleeve, matching piston, ring set, and wrist pin for factory compression restoration.",
    specs: {
      "Displacement": "124.7 cc",
      "Finish": "Cross-Hatched Honed Bore",
      "Includes": "Block, Piston, Rings, Pin, Gasket",
      "Grade": "Premium OEM Spec"
    },
    wholesaleNote: "Workshop partner rates apply for engine overhaul kits ordered directly via call or WhatsApp."
  },
  {
    id: "ca-004",
    sku: "TV-BRK-1601",
    name: "Front Stainless Disc Brake Rotor (270mm)",
    brand: "TVS",
    category: "Brakes & Suspension",
    priceMin: 790,
    priceMax: 980,
    priceSort: 790,
    availability: "Fast Moving",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-brakes.jpg",
    compatibility: ["TVS Apache RTR 160 4V", "Apache RTR 180", "Apache RTR 200 4V"],
    description: "Drilled stainless-steel petal-style brake rotor engineered for rapid heat venting, minimal brake fade, and crisp bite in wet and dry highway conditions.",
    specs: {
      "Diameter": "270 mm",
      "Thickness": "4.0 mm",
      "Material": "Hardened SS420 Steel",
      "Position": "Front Wheel"
    },
    wholesaleNote: "Pair with ceramic brake pads for a complete workshop combo discount."
  },
  {
    id: "ca-005",
    sku: "YM-BRK-1552",
    name: "Front & Rear Ceramic Brake Pad Combo",
    brand: "Yamaha",
    category: "Brakes & Suspension",
    priceMin: 360,
    priceMax: 480,
    priceSort: 360,
    availability: "Retail & Wholesale",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-brakes.jpg",
    compatibility: ["Yamaha R15 V3 / V4", "MT-15 V2", "FZ-S V3 / V4"],
    description: "Low-dust ceramic brake pad set delivering progressive lever feel, quiet braking performance, and reduced disc wear for sporty daily riding.",
    specs: {
      "Compound": "Asbestos-Free Ceramic",
      "Contents": "1 Front Pair + 1 Rear Pair",
      "Noise Rating": "Low-Noise Chamfered",
      "Fitment": "Direct Caliper Fit"
    },
    wholesaleNote: "Dealer pack of 10 combos eligible for extra wholesale margin across North Gujarat."
  },
  {
    id: "ca-006",
    sku: "SZ-BRK-1253",
    name: "Twin Gas-Charged Rear Shock Absorber",
    brand: "Suzuki",
    category: "Brakes & Suspension",
    priceMin: 1150,
    priceMax: 1450,
    priceSort: 1150,
    availability: "New Stock",
    stockStatus: "In Stock — Fresh Arrival",
    image: "assets/images/cat-brakes.jpg",
    compatibility: ["Suzuki Access 125", "Burgman Street 125", "Avenis 125"],
    description: "Progressive-rate coil spring shock absorber offering smoother bump absorption on rough city patches and stable highway cornering with pillion load.",
    specs: {
      "Type": "Hydraulic Coil-Over",
      "Spring Finish": "Powder-Coated Matte Black",
      "Mounting": "Direct OEM Eye-to-Eye",
      "Preload": "Multi-Step Tuned"
    },
    wholesaleNote: "Fresh batch arrived at Chhapi warehouse. Same-day dispatch for Palanpur, Siddhpur & Unjha routes."
  },
  {
    id: "ca-007",
    sku: "BJ-ELC-2001",
    name: "LED Projector Headlight Assembly (DRL)",
    brand: "Bajaj",
    category: "Electrical & Lighting",
    priceMin: 1650,
    priceMax: 2150,
    priceSort: 1650,
    availability: "New Stock",
    stockStatus: "In Stock — Fresh Arrival",
    image: "assets/images/cat-electrical.jpg",
    compatibility: ["Bajaj Pulsar 150 / 180 / 220", "Pulsar NS160 / NS200"],
    description: "Ultra-bright white LED projector headlight housing with signature DRL halo ring, IP67 weather sealing, and plug-and-play coupler wiring.",
    specs: {
      "Power Output": "36W Low / 48W High Beam",
      "Color Temp": "6000K Crisp White",
      "Waterproofing": "IP67 Sealed Housing",
      "Voltage": "12V DC System"
    },
    wholesaleNote: "Bulk box pricing available for bike modification shops and retail dealers."
  },
  {
    id: "ca-008",
    sku: "HD-ELC-1102",
    name: "Regulator Rectifier (RR) Unit + Coupler",
    brand: "Honda",
    category: "Electrical & Lighting",
    priceMin: 390,
    priceMax: 520,
    priceSort: 390,
    availability: "Fast Moving",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-electrical.jpg",
    compatibility: ["Honda Activa 3G / 4G / 5G / 6G", "Dio 110", "Aviator"],
    description: "Die-cast aluminum finned voltage regulator rectifier ensuring steady battery charging and protecting headlamp bulbs and digital clusters from voltage spikes.",
    specs: {
      "Output Voltage": "14.2V – 14.5V Regulated",
      "Heatsink": "Ribbed Aluminum Die-Cast",
      "Connector": "Weather-Tight 4-Pin Socket",
      "Check": "100% Load Tested"
    },
    wholesaleNote: "High-demand scooter electrical item. Request wholesale rate card on WhatsApp."
  },
  {
    id: "ca-009",
    sku: "TV-ELC-1253",
    name: "Ignition Coil & Iridium Spark Plug Kit",
    brand: "TVS",
    category: "Electrical & Lighting",
    priceMin: 420,
    priceMax: 560,
    priceSort: 420,
    availability: "Retail & Wholesale",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-electrical.jpg",
    compatibility: ["TVS Jupiter 110 / 125", "NTORQ 125", "Raider 125", "Apache 160"],
    description: "High-voltage ignition coil paired with fine-wire spark plug for instant cold starts, cleaner fuel combustion, and improved throttle response.",
    specs: {
      "Output": "High-Energy Multi-Spark",
      "Insulation": "Silicone Boot + Resin Core",
      "Plug Type": "Long-Life Resistor Tip",
      "Fitment": "Direct Bolt-On"
    },
    wholesaleNote: "Combo packs available for regular service workshops at discounted trade prices."
  },
  {
    id: "ca-010",
    sku: "YM-BDY-1501",
    name: "Matte Black Side Fairing Panel Set",
    brand: "Yamaha",
    category: "Body & Fairing",
    priceMin: 1280,
    priceMax: 1620,
    priceSort: 1280,
    availability: "Retail & Wholesale",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-body.jpg",
    compatibility: ["Yamaha R15 V3 / V4", "FZ-S V3 (Side Shrouds)"],
    description: "Impact-resistant virgin ABS fairing panels finished in factory-matched matte black with accurate mounting tabs for vibration-free installation.",
    specs: {
      "Material": "Virgin ABS Plastic",
      "Finish": "UV-Protected Matte Black",
      "Set": "Left & Right Pair",
      "Mounting Tabs": "OEM Spec Molded"
    },
    wholesaleNote: "Carefully bubble-packed for damage-free transport across Gujarat highways."
  },
  {
    id: "ca-011",
    sku: "SZ-BDY-1552",
    name: "Aerodynamic Front Mudguard Fender",
    brand: "Suzuki",
    category: "Body & Fairing",
    priceMin: 690,
    priceMax: 890,
    priceSort: 690,
    availability: "New Stock",
    stockStatus: "In Stock — Fresh Arrival",
    image: "assets/images/cat-body.jpg",
    compatibility: ["Suzuki Gixxer 155", "Gixxer SF 155", "Gixxer 250"],
    description: "Flexible ABS front fender designed to deflect mud, gravel, and rainwater effectively while keeping front forks clean and scratch-free.",
    specs: {
      "Material": "High-Impact ABS",
      "Color": "Matte Graphite Black",
      "Finish": "Smooth Satin Coat",
      "Install": "4-Bolt Direct Fit"
    },
    wholesaleNote: "Color-matched body parts available on order for insurance and accidental repair jobs."
  },
  {
    id: "ca-012",
    sku: "HR-BDY-1103",
    name: "Carbon-Texture Rear-View Mirror Pair",
    brand: "Hero",
    category: "Body & Fairing",
    priceMin: 260,
    priceMax: 350,
    priceSort: 260,
    availability: "Fast Moving",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-body.jpg",
    compatibility: ["Hero Splendor Plus", "Glamour 125", "Xtreme 125R / 160R", "Universal 10mm"],
    description: "Wide-angle anti-glare rear-view mirror pair with rigid steel stem and sleek carbon-patterned housing to eliminate vibration blur at highway speeds.",
    specs: {
      "Thread Size": "M10 Standard Thread",
      "Glass": "Convex Anti-Glare Mirror",
      "Housing": "Matte Carbon-Textured ABS",
      "Contents": "Left + Right Pair"
    },
    wholesaleNote: "Minimum 10-pair trade bundles available at aggressive wholesale pricing."
  },
  {
    id: "ca-013",
    sku: "HD-FLT-1101",
    name: "10W-30 4T Synthetic Engine Oil (900ml)",
    brand: "Honda",
    category: "Filters & Oils",
    priceMin: 340,
    priceMax: 420,
    priceSort: 340,
    availability: "Fast Moving",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-filters.jpg",
    compatibility: ["Honda Activa 110 / 125", "CB Shine", "SP 125", "All 4T Scooters"],
    description: "Advanced low-friction synthetic blend 4T lubricant engineered for smoother gear shifts, cleaner pistons, and superior heat protection in Gujarat summers.",
    specs: {
      "Viscosity": "SAE 10W-30 (JASO MB/MA2)",
      "Volume": "900 ml Pack",
      "Base": "Synthetic Blend",
      "Protection": "Anti-Wear & Thermal Stability"
    },
    wholesaleNote: "Case pricing (20 bottles per box) available for service stations and oil dealers."
  },
  {
    id: "ca-014",
    sku: "SZ-FLT-1252",
    name: "Pleated High-Flow Air Filter Element",
    brand: "Suzuki",
    category: "Filters & Oils",
    priceMin: 185,
    priceMax: 245,
    priceSort: 185,
    availability: "Retail & Wholesale",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-filters.jpg",
    compatibility: ["Suzuki Access 125", "Burgman Street 125", "Gixxer 155"],
    description: "Multi-layer pleated cotton-paper air filter that traps fine highway dust while maintaining optimal airflow for steady mileage and crisp pickup.",
    specs: {
      "Media": "Treated Multi-Layer Paper",
      "Seal": "Molded Rubber Gasket Edge",
      "Service Interval": "Every 6,000 – 8,000 km",
      "Grade": "OEM Fitment"
    },
    wholesaleNote: "Keep fast-moving air filters stocked in your garage with our 25-unit wholesale slab."
  },
  {
    id: "ca-015",
    sku: "BJ-FLT-2003",
    name: "Cartridge Oil Filter & O-Ring Service Kit",
    brand: "Bajaj",
    category: "Filters & Oils",
    priceMin: 120,
    priceMax: 165,
    priceSort: 120,
    availability: "Fast Moving",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-filters.jpg",
    compatibility: ["Bajaj Pulsar NS160 / NS200", "RS200", "Dominar 250 / 400", "Avenger 220"],
    description: "High-efficiency metallic bypass oil filter cartridge complete with fresh rubber sealing O-rings to capture microscopic engine wear particles.",
    specs: {
      "Filtration": "High-Capacity Micro-Pleat",
      "Includes": "Oil Filter + Drain O-Ring",
      "Housing": "Corrosion-Resistant Steel",
      "Usage": "Every Engine Oil Change"
    },
    wholesaleNote: "Bulk workshop bundles of 20/50 pieces ready for immediate counter pickup."
  },
  {
    id: "ca-016",
    sku: "YM-CHN-1551",
    name: "Heavy-Duty O-Ring Chain & Sprocket Kit",
    brand: "Yamaha",
    category: "Chains & Sprockets",
    priceMin: 1450,
    priceMax: 1850,
    priceSort: 1450,
    availability: "Fast Moving",
    stockStatus: "In Stock — Ready for Dispatch",
    image: "assets/images/cat-chains.jpg",
    compatibility: ["Yamaha FZ-S V2 / V3 / V4", "FZ-X", "R15 V3 / V4", "MT-15"],
    description: "Precision CNC-hardened front & rear sprockets paired with a pre-lubricated brass-finish O-ring roller chain for quiet, long-life power delivery.",
    specs: {
      "Chain Pitch": "428H O-Ring Sealed",
      "Sprockets": "CNC Hardened Carbon Steel",
      "Coating": "Anti-Rust Gold/Graphite",
      "Kit Includes": "Front, Rear Sprocket & Chain"
    },
    wholesaleNote: "Best-seller in highway touring segment. Dealer pricing starts at 5+ kits."
  },
  {
    id: "ca-017",
    sku: "HR-CHN-1002",
    name: "100cc Complete Chain Sprocket Kit (428)",
    brand: "Hero",
    category: "Chains & Sprockets",
    priceMin: 610,
    priceMax: 760,
    priceSort: 610,
    availability: "Fast Moving",
    stockStatus: "In Stock — Retail & Wholesale",
    image: "assets/images/cat-chains.jpg",
    compatibility: ["Hero Splendor Plus", "HF Deluxe", "Passion Pro", "Super Splendor"],
    description: "Solid-bush heavy-duty chain sprocket kit manufactured from induction-hardened alloy steel for smooth daily commuting and extended adjustment intervals.",
    specs: {
      "Chain Size": "428 Standard Solid Bush",
      "Rear Teeth": "44T Induction Hardened",
      "Front Teeth": "14T Case Hardened",
      "Life Expectancy": "22,000 – 28,000 km"
    },
    wholesaleNote: "Always stocked in high volume at Chhapi Highway store. Bulk orders dispatched same day."
  },
  {
    id: "ca-018",
    sku: "TV-CHN-1603",
    name: "Performance Chain & Sprocket Assembly",
    brand: "TVS",
    category: "Chains & Sprockets",
    priceMin: 1120,
    priceMax: 1380,
    priceSort: 1120,
    availability: "New Stock",
    stockStatus: "In Stock — Fresh Arrival",
    image: "assets/images/cat-chains.jpg",
    compatibility: ["TVS Apache RTR 160 / 160 4V", "Apache RTR 180", "Raider 125"],
    description: "High-tensile roller chain with precision-cut rear sprocket designed to minimize drivetrain slack and deliver crisp acceleration under heavy loads.",
    specs: {
      "Material": "C45 Hardened Steel",
      "Chain Link": "Master Lock Included",
      "Corrosion": "Zinc-Phosphate Treated",
      "Type": "Direct OEM Kit"
    },
    wholesaleNote: "Wholesale rates available for multi-brand retailers across Banaskantha & Patan."
  }
];
