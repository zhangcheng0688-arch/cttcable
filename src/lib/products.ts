export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  features: string[];
  applications: string[];
  specifications: { label: string; value: string }[];
  image: string;
}

export const products: Product[] = [
  {
    id: "flame-retardant-cable",
    name: "Flame Retardant Cable",
    slug: "flame-retardant-cable",
    category: "Power Cable",
    description: "High-quality flame retardant cable designed to prevent fire propagation, ensuring safety in critical electrical installations. Our flame retardant cables meet international fire safety standards and are ideal for use in buildings, industrial facilities, and public spaces where fire safety is paramount.",
    features: [
      "Self-extinguishing properties prevent fire spread",
      "Complies with IEC 60332-1 and BS 4066 fire standards",
      "Low smoke emission for safe evacuation",
      "Available in copper and aluminum conductors",
      "PVC, XLPE, or LSZH insulation options",
      "Wide range of sizes from 1.5mm² to 400mm²"
    ],
    applications: [
      "Building wiring in high-rise structures",
      "Public buildings and hospitals",
      "Underground tunnels and subways",
      "Industrial power distribution",
      "Emergency circuits and fire alarms"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60332, BS 4066" },
      { label: "Voltage Rating", value: "0.6/1kV, 1.8/3kV" },
      { label: "Conductor", value: "Copper (Class 1/2) or Aluminum" },
      { label: "Insulation", value: "PVC / XLPE / LSZH" },
      { label: "Operating Temp", value: "-20°C to +90°C" },
      { label: "Min Bending Radius", value: "15 x Cable OD" }
    ],
    image: "https://img.cttcable.com/photo/cl18026608-flame_retardant_cable.jpg"
  },
  {
    id: "low-smoke-zero-halogen-cable",
    name: "Low Smoke Zero Halogen Cable",
    slug: "low-smoke-zero-halogen-cable",
    category: "Power Cable",
    description: "LSZH (Low Smoke Zero Halogen) cable manufactured with special halogen-free materials that emit minimal smoke and no toxic gases when exposed to fire. Essential for enclosed spaces where human safety during evacuation is critical.",
    features: [
      "Zero halogen content — no toxic gas emission",
      "Low smoke density for visibility during fire",
      "Flame retardant with self-extinguishing properties",
      "Environmentally friendly and recyclable materials",
      "Excellent electrical and mechanical properties",
      "Complies with IEC 60754, IEC 61034 standards"
    ],
    applications: [
      "Railway and metro systems",
      "Airports and transportation hubs",
      "Data centers and server rooms",
      "Hospitals and healthcare facilities",
      "Residential high-rise buildings"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60754, IEC 61034, BS 6724" },
      { label: "Voltage Rating", value: "0.6/1kV" },
      { label: "Conductor", value: "Stranded Copper (Class 2)" },
      { label: "Insulation", value: "LSZH Compound" },
      { label: "Operating Temp", value: "-20°C to +90°C" },
      { label: "Smoke Density", value: "< 60% (IEC 61034)" }
    ],
    image: "https://img.cttcable.com/photo/cl18026623-low_smoke_zero_halogen_cable.jpg"
  },
  {
    id: "xlpe-insulated-power-cable",
    name: "XLPE Insulated Power Cable",
    slug: "xlpe-insulated-power-cable",
    category: "Power Cable",
    description: "Cross-linked polyethylene (XLPE) insulated power cable offering superior thermal resistance, higher current rating, and excellent dielectric properties. Designed for efficient power transmission and distribution in various applications.",
    features: [
      "Higher current carrying capacity than PVC cables",
      "Excellent thermal resistance up to 90°C (normal)",
      "Superior dielectric strength",
      "Outstanding chemical and moisture resistance",
      "Enhanced mechanical properties and durability",
      "Low power factor and energy losses"
    ],
    applications: [
      "Power distribution networks",
      "Industrial plants and factories",
      "Underground power transmission",
      "Substation connections",
      "Commercial building supply"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60502, BS 6622" },
      { label: "Voltage Rating", value: "0.6/1kV to 33kV" },
      { label: "Conductor", value: "Copper or Aluminum" },
      { label: "Insulation", value: "XLPE" },
      { label: "Operating Temp", value: "90°C (Normal), 250°C (Short circuit)" },
      { label: "Core Types", value: "Single, 2, 3, 4, 5 Core available" }
    ],
    image: "https://img.cttcable.com/photo/cl18026895-xlpe_insulated_power_cable.jpg"
  },
  {
    id: "medium-voltage-power-cables",
    name: "Medium Voltage Power Cables",
    slug: "medium-voltage-power-cables",
    category: "Power Cable",
    description: "Medium voltage power cables designed for reliable power transmission in electrical distribution networks. Manufactured with advanced XLPE insulation and robust shielding for superior performance in challenging environments.",
    features: [
      "Rated for 6kV to 35kV distribution systems",
      "XLPE insulation with outstanding electrical properties",
      "Water-blocking protection for underground installation",
      "Metallic shielding for electromagnetic interference protection",
      "Armored options for additional mechanical protection",
      "Long service life with minimal maintenance"
    ],
    applications: [
      "Urban power distribution networks",
      "Industrial substations",
      "Offshore and marine installations",
      "Large commercial developments",
      "Renewable energy projects"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60840, IEC 60502-2" },
      { label: "Voltage Rating", value: "6/10kV to 18/30kV (35kV)" },
      { label: "Conductor", value: "Copper or Aluminum" },
      { label: "Insulation", value: "XLPE" },
      { label: "Screen/Shield", value: "Copper tape + Copper wire" },
      { label: "Armor", value: "SWA / AWA (optional)" }
    ],
    image: "https://img.cttcable.com/photo/cl18026915-medium_voltage_power_cable.jpg"
  },
  {
    id: "copper-conductor-cable",
    name: "Copper Conductor Cable",
    slug: "copper-conductor-cable",
    category: "Conductor",
    description: "High-purity copper conductor cables manufactured with 99.95% oxygen-free copper for maximum conductivity and efficiency. Essential for applications requiring minimal power loss and reliable electrical performance.",
    features: [
      "99.95% pure oxygen-free copper conductor",
      "Excellent electrical conductivity (100% IACS)",
      "Low resistance for minimal power loss",
      "High tensile strength and durability",
      "Excellent solderability and connection reliability",
      "Available in solid and stranded configurations"
    ],
    applications: [
      "Electrical power transmission",
      "Industrial control systems",
      "Building wiring and installation",
      "Switchgear and panel connections",
      "Grounding and earthing systems"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60228, BS EN 13602" },
      { label: "Conductor Purity", value: "99.95% Copper" },
      { label: "Conductor Class", value: "Class 1 (Solid), Class 2 (Stranded)" },
      { label: "Conductivity", value: "100% IACS" },
      { label: "Size Range", value: "0.5mm² to 1000mm²" },
      { label: "Tensile Strength", value: "200-250 N/mm²" }
    ],
    image: "https://img.cttcable.com/photo/cl18026930-copper_conductor_cable.jpg"
  },
  {
    id: "copper-building-wire",
    name: "Copper Building Wire",
    slug: "copper-building-wire",
    category: "Building Wire",
    description: "Premium copper building wire designed for safe and reliable electrical wiring in residential, commercial, and industrial buildings. Manufactured with high-quality PVC insulation meeting international safety standards.",
    features: [
      "High-purity copper conductor for optimal conductivity",
      "PVC insulation rated at 70°C and 90°C options",
      "Flame retardant and self-extinguishing",
      "Available in a wide range of colors for easy identification",
      "Smooth surface for easy pulling through conduits",
      "Standard delivery lengths: 100m, 200m, 500m coils"
    ],
    applications: [
      "Residential house wiring",
      "Commercial building installation",
      "Industrial electrical systems",
      "Indoor and outdoor wiring",
      "Conduit and trunking installations"
    ],
    specifications: [
      { label: "Standard", value: "BS 6004, IEC 60227" },
      { label: "Voltage Rating", value: "450/750V" },
      { label: "Conductor", value: "Solid or Stranded Copper" },
      { label: "Insulation", value: "PVC" },
      { label: "Operating Temp", value: "70°C (Standard) / 90°C (Heat Resistant)" },
      { label: "Size Range", value: "1mm² to 25mm²" }
    ],
    image: "https://img.cttcable.com/photo/cl18026945-copper_building_wire.jpg"
  },
  {
    id: "pvc-insulated-power-cable",
    name: "PVC Insulated Power Cable",
    slug: "pvc-insulated-power-cable",
    category: "Power Cable",
    description: "Economical and reliable PVC insulated power cable suitable for a wide range of low-voltage applications. Offers good electrical insulation, mechanical protection, and resistance to chemicals and moisture.",
    features: [
      "Cost-effective power cable solution",
      "PVC insulation with good dielectric properties",
      "Resistant to chemicals, oils, and moisture",
      "Available in multiple core configurations",
      "Flame retardant PVC compound",
      "Easy installation and termination"
    ],
    applications: [
      "Low voltage power distribution",
      "Lighting circuits and general wiring",
      "Control panels and switchgear",
      "Industrial machinery connections",
      "Temporary power installations"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60502-1, BS 6346" },
      { label: "Voltage Rating", value: "0.6/1kV" },
      { label: "Conductor", value: "Copper or Aluminum" },
      { label: "Insulation", value: "PVC Type TI1" },
      { label: "Sheath", value: "PVC Type TM1" },
      { label: "Core Options", value: "1-5 Cores" }
    ],
    image: "https://img.cttcable.com/photo/cl18026960-pvc_insulated_power_cable.jpg"
  },
  {
    id: "armoured-power-cable",
    name: "Armoured Power Cable",
    slug: "armoured-power-cable",
    category: "Power Cable",
    description: "Steel Wire Armoured (SWA) cable providing exceptional mechanical protection for direct burial and demanding industrial applications. Designed to withstand heavy loads, impact, and environmental stress.",
    features: [
      "Galvanized steel wire armor for maximum protection",
      "Suitable for direct burial and outdoor use",
      "Resistant to mechanical stress and rodent damage",
      "Available in PVC, XLPE, or LSZH insulation options",
      "Water-resistant construction for underground installation",
      "Long service life in harsh environments"
    ],
    applications: [
      "Direct burial underground power supply",
      "Industrial plant wiring",
      "Outdoor and civil engineering projects",
      "Road and tunnel lighting",
      "Construction site power distribution"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60502, BS 5467" },
      { label: "Voltage Rating", value: "0.6/1kV" },
      { label: "Conductor", value: "Copper or Aluminum" },
      { label: "Insulation", value: "PVC / XLPE / LSZH" },
      { label: "Armor", value: "Galvanized Steel Wire (SWA)" },
      { label: "Sheath", value: "PVC / LSZH" }
    ],
    image: "https://img.cttcable.com/photo/cl18026975-armoured_power_cable.jpg"
  },
  {
    id: "solar-power-cable",
    name: "Solar Power Cable",
    slug: "solar-power-cable",
    category: "Renewable Energy",
    description: "Specialized solar photovoltaic (PV) cable designed for extreme outdoor conditions in solar energy systems. High resistance to UV radiation, ozone, and temperature extremes ensures reliable operation for the life of your solar installation.",
    features: [
      "UV-resistant and weatherproof outer sheath",
      "Rated for 1.5kV DC system voltage",
      "Temperature range: -40°C to +120°C",
      "Halogen-free flame retardant construction",
      "Excellent resistance to ozone and hydrolysis",
      "25+ year service life in solar applications"
    ],
    applications: [
      "Solar photovoltaic (PV) power systems",
      "Solar farm interconnections",
      "Rooftop solar installations",
      "Inverter to distribution box connections",
      "Renewable energy power plants"
    ],
    specifications: [
      { label: "Standard", value: "EN 50618, TÜV 2PfG 1169" },
      { label: "Voltage Rating", value: "1.5kV DC" },
      { label: "Conductor", value: "Tinned Copper (Class 5)" },
      { label: "Insulation", value: "XLPO (Cross-linked Polyolefin)" },
      { label: "Operating Temp", value: "-40°C to +120°C" },
      { label: "Size Range", value: "1.5mm² to 16mm²" }
    ],
    image: "https://img.cttcable.com/photo/cl18026990-solar_power_cable.jpg"
  },
  {
    id: "copper-lan-cable",
    name: "Copper LAN Cable",
    slug: "copper-lan-cable",
    category: "Data Cable",
    description: "High-performance copper LAN cables for structured cabling systems. Manufactured to meet or exceed ANSI/TIA standards, our ethernet cables deliver reliable data transmission for networks of all scales.",
    features: [
      "Compliant with ANSI/TIA-568.2-D standards",
      "Available in Cat5e, Cat6, Cat6a categories",
      "Pure copper conductors (not CCA)",
      "UTP and STP options available",
      "LSZH or PVC jacket options",
      "100% tested for performance compliance"
    ],
    applications: [
      "Enterprise network infrastructure",
      "Data center cabling",
      "Industrial Ethernet networks",
      "IP surveillance systems",
      "Smart building automation"
    ],
    specifications: [
      { label: "Standard", value: "ANSI/TIA-568.2-D, ISO/IEC 11801" },
      { label: "Category", value: "Cat5e / Cat6 / Cat6a" },
      { label: "Conductor", value: "Solid Bare Copper (23-24 AWG)" },
      { label: "Frequency", value: "100MHz / 250MHz / 500MHz" },
      { label: "Jacket", value: "PVC / LSZH" },
      { label: "Shielding", value: "UTP / STP / S-FTP" }
    ],
    image: "https://img.cttcable.com/photo/cl18027005-copper_lan_cable.jpg"
  },
  {
    id: "flexible-control-cable",
    name: "Flexible Control Cable",
    slug: "flexible-control-cable",
    category: "Control Cable",
    description: "Highly flexible control cable designed for applications requiring repeated bending and movement. Ideal for connecting control systems, automation equipment, and machinery where flexibility and reliability are essential.",
    features: [
      "Fine stranded copper conductor for maximum flexibility",
      "Special PVC compound for flexible applications",
      "Can withstand repeated bending and flexing",
      "Numbered cores for easy identification",
      "Optional braided shielding for EMI protection",
      "Oil and chemical resistant jacket"
    ],
    applications: [
      "Machine tool control systems",
      "Industrial automation equipment",
      "Robotics and servo drives",
      "Conveyor and material handling",
      "Process control instrumentation"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60227, VDE 0285" },
      { label: "Voltage Rating", value: "300/500V" },
      { label: "Conductor", value: "Fine Stranded Copper (Class 5)" },
      { label: "Insulation", value: "Flexible PVC" },
      { label: "Bending Radius", value: "4 x Cable OD (Fixed)" },
      { label: "Core Count", value: "2-36 Cores" }
    ],
    image: "https://img.cttcable.com/photo/cl18027020-flexible_control_cable.jpg"
  },
  {
    id: "fiber-optic-cable",
    name: "Fiber Optic Cable",
    slug: "fiber-optic-cable",
    category: "Data Cable",
    description: "Advanced fiber optic cable solutions for high-bandwidth data transmission over long distances. Our fiber optic cables provide lightning-fast communication with immunity to electromagnetic interference.",
    features: [
      "Single-mode and multi-mode fiber options",
      "Ultra-low attenuation for long-distance transmission",
      "Immunity to EMI and RF interference",
      "High bandwidth capacity (up to 100Gbps+)",
      "Lightweight and compact design",
      "Available in loose tube, tight buffer, and ribbon constructions"
    ],
    applications: [
      "Telecommunication networks",
      "Data center backbone connections",
      "FTTH (Fiber to the Home) networks",
      "CCTV and surveillance systems",
      "Industrial communication networks"
    ],
    specifications: [
      { label: "Standard", value: "ITU-T G.652, G.657, ISO/IEC 11801" },
      { label: "Fiber Type", value: "SM (G.652D) / MM (OM1-OM4)" },
      { label: "Core/Cladding", value: "9/125μm (SM) / 50/125μm (MM)" },
      { label: "Wavelength", value: "1310nm / 1550nm" },
      { label: "Attenuation", value: "≤ 0.36 dB/km (SM @ 1310nm)" },
      { label: "Fiber Count", value: "2-144 Fibers" }
    ],
    image: "https://img.cttcable.com/photo/cl18027035-fiber_optic_cable.jpg"
  },
  {
    id: "aerial-bundled-cable",
    name: "Aerial Bundled Cable",
    slug: "aerial-bundled-cable",
    category: "Power Cable",
    description: "ABC (Aerial Bundled Cable) solution for overhead power distribution. The bundled design provides reliable power supply with reduced risk of short circuits and improved safety compared to traditional bare conductors.",
    features: [
      "Bundled self-supporting design for overhead installation",
      "Reduced risk of electrical accidents compared to bare lines",
      "Compact design requiring less clearance space",
      "Weather-resistant XLPE insulation",
      "Simplified installation with messenger wire support",
      "Low maintenance requirements after installation"
    ],
    applications: [
      "Rural and urban overhead distribution systems",
      "Temporary construction site power supply",
      "Street lighting networks",
      "Industrial compound distribution",
      "Building supply connections"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60502, BS 7870" },
      { label: "Voltage Rating", value: "0.6/1kV" },
      { label: "Conductor", value: "Aluminum or Copper" },
      { label: "Insulation", value: "XLPE / HDPE" },
      { label: "Messenger", value: "Galvanized Steel or Aluminum Alloy" },
      { label: "Core Config", value: "3x25mm² + 1x16mm² to 3x120mm² + 1x70mm²" }
    ],
    image: "https://img.cttcable.com/photo/cl18027050-aerial_bundled_cable.jpg"
  },
  {
    id: "copper-coaxial-cable",
    name: "Copper Coaxial Cable",
    slug: "copper-coaxial-cable",
    category: "Data Cable",
    description: "High-quality copper coaxial cable for RF signal transmission and video surveillance applications. Manufactured with precision to ensure consistent impedance and minimal signal loss.",
    features: [
      "High-purity copper center conductor",
      "Precision dielectric insulation for consistent impedance",
      "Dual or quad shielding options available",
      "Low signal loss across wide frequency range",
      "Durable PVC or PE outer jacket",
      "Excellent screening against external interference"
    ],
    applications: [
      "CCTV and video surveillance systems",
      "CATV and satellite television",
      "Radio frequency transmission",
      "Broadband internet connections",
      "Scientific and medical equipment"
    ],
    specifications: [
      { label: "Standard", value: "IEC 60096, BS 2316" },
      { label: "Impedance", value: "50Ω / 75Ω" },
      { label: "Conductor", value: "Bare Copper (BC) or Copper Clad Steel (CCS)" },
      { label: "Dielectric", value: "PE / Foam PE / PTFE" },
      { label: "Shielding", value: "Copper Braid + Aluminum Foil" },
      { label: "Types", value: "RG6, RG11, RG58, RG59, RG213" }
    ],
    image: "https://img.cttcable.com/photo/cl18027065-copper_coaxial_cable.jpg"
  }
];

export const categories = [
  { name: "Power Cable", slug: "power-cable" },
  { name: "Building Wire", slug: "building-wire" },
  { name: "Conductor", slug: "conductor" },
  { name: "Renewable Energy", slug: "renewable-energy" },
  { name: "Data Cable", slug: "data-cable" },
  { name: "Control Cable", slug: "control-cable" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}
