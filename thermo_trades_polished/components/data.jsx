/* global React */
// ═══════════════════════════════════════════════════════════════════
// Product catalog — realistic AU HVAC trade pricing (ex. GST)
// ═══════════════════════════════════════════════════════════════════

const CATEGORIES = [
  { id: "ac",        name: "AC Units",         count: 42,  illus: "split_indoor",  icon: "thermometer", desc: "Split, multi-split, ducted systems" },
  { id: "duct",      name: "Flexi Ducts",      count: 28,  illus: "flexi_duct",    icon: "wind",        desc: "Insulated flexible ducting, all sizes" },
  { id: "copper",    name: "Copper & Pair Coil", count: 35, illus: "copper_coil", icon: "layers",      desc: "Pair coil, hard draw, fittings" },
  { id: "strut",     name: "Strut & Support",  count: 62,  illus: "strut",         icon: "ruler",       desc: "Channel, brackets, fastenings" },
  { id: "drain",     name: "Drain PPVC",       count: 18,  illus: "drain_pvc",     icon: "droplet",     desc: "Condensate pipe, fittings, traps" },
  { id: "grille",    name: "Grilles & Vents",  count: 24,  illus: "grille",        icon: "grid",        desc: "Return air, supply, egg crate" },
  { id: "refrig",    name: "Refrigerant",      count: 11,  illus: "refrigerant",   icon: "flame",       desc: "R32, R410A, recovery gear" },
  { id: "consum",    name: "Consumables",      count: 108, illus: "tape",          icon: "box",         desc: "Tape, sealants, insulation, bolts" },
];

// Brands (generic — trade-common names)
const BRANDS = [
  { id: "hit",   name: "Hitachi",     featured: true },
  { id: "icc",   name: "Iccons" },
  { id: "icl",   name: "iCool" },
  { id: "vlk",   name: "vLock" },
  { id: "nit",   name: "Nitto" },
  { id: "rbm",   name: "RBM" },
  { id: "prk",   name: "Perkins" },
  { id: "klg",   name: "Kerlong" },
];

// Products
const PRODUCTS = [
  {
    id: "p01", sku: "HIT-RAK25-2024", name: "2.5kW Wall-Split — Standard Series",
    brand: "Hitachi", cat: "ac", illus: "split_indoor",
    price: 849.00, rrp: 1099.00, stock: 28, unit: "set",
    tags: ["popular","new"],
    specs: {
      Capacity: "2.5 kW cool / 3.2 kW heat",
      Refrigerant: "R32 (pre-charged)",
      "Energy Rating": "★★★★ (4.0 cool / 4.5 heat)",
      "Noise (indoor)": "21 dB(A) — quietest mode",
      "Pipe Size": "1/4\" × 3/8\"",
      Dimensions: "780 × 280 × 198 mm (indoor)",
      Warranty: "5 years parts + labour",
      Compliance: "GEMS registered AU",
    },
    desc: "Entry-tier Hitachi wall-mount split — inverter compressor, dehumidify mode, WiFi ready. Ships with indoor head + outdoor condenser + 3m pipe kit.",
  },
  {
    id: "p02", sku: "HIT-RAK35-2024", name: "3.5kW Wall-Split — Standard Series",
    brand: "Hitachi", cat: "ac", illus: "split_indoor",
    price: 1089.00, rrp: 1349.00, stock: 22, unit: "set",
    tags: ["popular"],
    specs: { Capacity: "3.5 kW cool / 4.2 kW heat", Refrigerant: "R32", "Energy Rating": "★★★★", "Pipe Size": "1/4\" × 3/8\"", Warranty: "5 years" },
    desc: "Medium-room workhorse. Same inverter platform as the 2.5kW, uprated compressor.",
  },
  {
    id: "p03", sku: "HIT-RAK50-PRO", name: "5.0kW Wall-Split — Pro Series",
    brand: "Hitachi", cat: "ac", illus: "split_indoor",
    price: 1549.00, stock: 15, unit: "set",
    specs: { Capacity: "5.0 kW cool / 6.0 kW heat", "Energy Rating": "★★★★★", "Pipe Size": "1/4\" × 1/2\"", Warranty: "5 years" },
    desc: "Pro series — larger heat exchanger, wider temperature window (-15°C heating).",
  },
  {
    id: "p04", sku: "HIT-RAS71-OUT", name: "7.1kW Outdoor Condenser",
    brand: "Hitachi", cat: "ac", illus: "split_outdoor",
    price: 1850.00, stock: 8, unit: "unit",
    tags: ["low_stock"],
    specs: { Capacity: "7.1 kW", Refrigerant: "R32", "Sound Level": "49 dB(A)" },
    desc: "Outdoor unit for 7.1kW split systems. Drop-in replacement.",
  },
  {
    id: "p05", sku: "FC-100-R15-iC", name: "Flexi Duct 100mm R1.5 × 6m",
    brand: "iCool", cat: "duct", illus: "flexi_duct",
    price: 24.50, stock: 120, unit: "length",
    tags: ["popular"],
    specs: {
      Diameter: "100 mm nominal",
      Length: "6 m (compressed)",
      "R-Value": "R1.5",
      Material: "Aluminium foil + 25mm fibreglass",
      "Max Temp": "+120°C / −30°C",
      "Working Pressure": "750 Pa",
      Compliance: "AS 4254.2",
    },
    desc: "Standard-duty insulated flexible duct for residential HVAC runs. Compresses to ~1.2m for transport.",
  },
  {
    id: "p06", sku: "FC-150-R15-iC", name: "Flexi Duct 150mm R1.5 × 6m",
    brand: "iCool", cat: "duct", illus: "flexi_duct",
    price: 32.80, stock: 85, unit: "length",
    specs: { Diameter: "150mm", Length: "6m", "R-Value": "R1.5" },
    desc: "Most common size for residential supply & return runs.",
  },
  {
    id: "p07", sku: "FC-200-R20-NT", name: "Flexi Duct 200mm R2.0 × 6m",
    brand: "Nitto", cat: "duct", illus: "flexi_duct",
    price: 62.40, rrp: 79.00, stock: 200, unit: "length",
    tags: ["deal"],
    specs: { Diameter: "200mm", Length: "6m", "R-Value": "R2.0" },
    desc: "Upgraded R2.0 insulation for conditioned spaces. This week's special.",
  },
  {
    id: "p08", sku: "FC-250-R15-iC", name: "Flexi Duct 250mm R1.5 × 6m",
    brand: "iCool", cat: "duct", illus: "flexi_duct",
    price: 48.90, stock: 60, unit: "length",
    specs: { Diameter: "250mm", Length: "6m", "R-Value": "R1.5" },
    desc: "Large-diameter trunk line duct.",
  },
  {
    id: "p09", sku: "FC-300-R25-PK", name: "Flexi Duct 300mm R2.5 × 6m",
    brand: "Perkins", cat: "duct", illus: "flexi_duct",
    price: 89.50, stock: 45, unit: "length",
    specs: { Diameter: "300mm", Length: "6m", "R-Value": "R2.5" },
    desc: "Premium R2.5 for commercial / high-efficiency residential.",
  },
  {
    id: "p10", sku: "PC-6.4-9.5-25", name: "Pair Coil 1/4\" × 3/8\" — 25m Roll",
    brand: "Kerlong", cat: "copper", illus: "copper_coil",
    price: 285.00, stock: 40, unit: "roll",
    tags: ["popular"],
    specs: {
      "Liquid Line": "1/4\" (6.35mm)",
      "Suction Line": "3/8\" (9.52mm)",
      Length: "25 m",
      Insulation: "13mm closed-cell black NBR",
      Standard: "AS/NZS 1571",
      "Wall Thickness": "0.81mm",
    },
    desc: "Industry standard pair coil for 2.5–3.5kW split installs. Soft-drawn, annealed copper.",
  },
  {
    id: "p11", sku: "PC-6.4-12.7-25", name: "Pair Coil 1/4\" × 1/2\" — 25m Roll",
    brand: "Kerlong", cat: "copper", illus: "copper_coil",
    price: 345.00, stock: 28, unit: "roll",
    specs: { Length: "25m", Insulation: "13mm NBR" },
    desc: "For 5.0–7.1kW split systems.",
  },
  {
    id: "p12", sku: "PC-9.5-15.9-25", name: "Pair Coil 3/8\" × 5/8\" — 25m Roll",
    brand: "Kerlong", cat: "copper", illus: "copper_coil",
    price: 468.00, stock: 16, unit: "roll",
    specs: { Length: "25m" },
    desc: "Heavy-duty pair coil for 8–10kW ducted systems.",
  },
  {
    id: "p13", sku: "ST-C41-3M-ICC", name: "Strut Channel 41×41 × 3m — Pre-Galv",
    brand: "Iccons", cat: "strut", illus: "strut",
    price: 42.80, stock: 180, unit: "length",
    specs: {
      Profile: "41 × 41 mm",
      Length: "3 m",
      Finish: "Pre-galvanised Z275",
      Gauge: "2.5 mm",
      Slots: "14 × 28 mm @ 50 mm centres",
      Standard: "AS/NZS 4600",
    },
    desc: "Workhorse unistrut channel. Paired with our bracket, clamp & plate range.",
  },
  {
    id: "p14", sku: "ST-C41-6M-ICC", name: "Strut Channel 41×41 × 6m — Pre-Galv",
    brand: "Iccons", cat: "strut", illus: "strut",
    price: 79.90, stock: 90, unit: "length",
    specs: { Profile: "41×41mm", Length: "6m" },
    desc: "Double-length strut — saves splicing on longer runs.",
  },
  {
    id: "p15", sku: "BC-12-ICC", name: "Beam Clamp M12 — Purlin",
    brand: "Iccons", cat: "strut", illus: "clamp",
    price: 6.85, stock: 600, unit: "each",
    tags: ["popular"],
    specs: {
      "Bolt Size": "M12",
      Range: "3–20 mm flange",
      Finish: "Zinc plated",
      WLL: "150 kg",
    },
    desc: "Quick-install beam clamp for suspending duct, pipe or strut from purlins.",
  },
  {
    id: "p16", sku: "TR-M10-1M", name: "Threaded Rod M10 × 1m — Zinc",
    brand: "vLock", cat: "strut", illus: "strut",
    price: 8.40, stock: 420, unit: "length",
    specs: { Thread: "M10 × 1.5", Length: "1m", Finish: "Zinc" },
    desc: "All-thread rod for drop suspension.",
  },
  {
    id: "p17", sku: "DR-19-3M-PVC", name: "Drain PPVC 19mm × 3m",
    brand: "RBM", cat: "drain", illus: "drain_pvc",
    price: 14.50, stock: 250, unit: "length",
    tags: ["popular"],
    specs: { "OD": "19mm", Length: "3m", Material: "PPVC white", "Temp Range": "-5°C to +60°C" },
    desc: "Condensate drain line for split systems. Solvent weld fittings available.",
  },
  {
    id: "p18", sku: "DR-25-3M-PVC", name: "Drain PPVC 25mm × 3m",
    brand: "RBM", cat: "drain", illus: "drain_pvc",
    price: 17.80, stock: 180, unit: "length",
    specs: { OD: "25mm", Length: "3m" },
    desc: "Larger drain for ducted systems or multi-split manifolds.",
  },
  {
    id: "p19", sku: "GR-RA-300-PRK", name: "Return Air Grille 300 × 300 Egg Crate",
    brand: "Perkins", cat: "grille", illus: "grille",
    price: 38.90, stock: 75, unit: "each",
    specs: {
      "Face Size": "300 × 300 mm",
      "Neck Size": "250 × 250 mm",
      Core: "Egg-crate aluminium",
      Finish: "Powder-coat white",
      Standard: "AS 4254",
    },
    desc: "Removable egg-crate core for filter access. Powder-coat white, paintable.",
  },
  {
    id: "p20", sku: "GR-RA-400-PRK", name: "Return Air Grille 400 × 400 Egg Crate",
    brand: "Perkins", cat: "grille", illus: "grille",
    price: 52.00, stock: 48, unit: "each",
    specs: { "Face Size": "400 × 400mm" },
    desc: "Larger return for ducted systems. Ceiling or wall mount.",
  },
  {
    id: "p21", sku: "R32-9KG-HIT", name: "R32 Refrigerant — 9kg Cylinder",
    brand: "Hitachi", cat: "refrig", illus: "refrigerant",
    price: 345.00, stock: 18, unit: "cylinder",
    specs: {
      Refrigerant: "R32 (Difluoromethane)",
      "Net Weight": "9 kg",
      "GWP": "675",
      "Connection": "1/4\" SAE",
      Compliance: "ARC refill license required",
    },
    desc: "Refillable cylinder. ARC license required for purchase. Includes safety data sheet.",
  },
  {
    id: "p22", sku: "TP-48-25-NIT", name: "Duct Tape 48mm × 25m — Silver",
    brand: "Nitto", cat: "consum", illus: "tape",
    price: 9.80, stock: 720, unit: "roll",
    tags: ["popular"],
    specs: { Width: "48mm", Length: "25m", Backing: "Aluminium foil", Adhesive: "Acrylic pressure-sensitive" },
    desc: "Premium foil tape for sealing duct joints. UL181 listed.",
  },
  {
    id: "p23", sku: "INS-13-50-PRK", name: "Armaflex 13mm × 50mm ID — 2m",
    brand: "Perkins", cat: "consum", illus: "foil_insulation",
    price: 22.50, stock: 220, unit: "length",
    specs: { Thickness: "13mm", "ID": "50mm", Length: "2m", Material: "Closed-cell NBR" },
    desc: "Pre-slit closed-cell elastomeric insulation for suction lines.",
  },
  {
    id: "p24", sku: "THERMO-WiFi-01", name: "Programmable Thermostat — WiFi",
    brand: "Hitachi", cat: "ac", illus: "thermostat",
    price: 189.00, stock: 35, unit: "each",
    specs: { Connectivity: "2.4 GHz WiFi + BT", Sensors: "Temp + humidity", Power: "24 VAC hardwired" },
    desc: "Replaces older non-smart stats. Works with most split & ducted systems.",
  },
];

// Helpful queries
function productsByCat(cat) { return PRODUCTS.filter(p => p.cat === cat); }
function productsByBrand(b) { return PRODUCTS.filter(p => p.brand === b); }
function findProduct(id) { return PRODUCTS.find(p => p.id === id); }

// Deal / featured / popular
const DEALS = PRODUCTS.filter(p => p.tags?.includes("deal"));
const POPULAR = PRODUCTS.filter(p => p.tags?.includes("popular"));

// Hitachi series (original model)
const HITACHI_SERIES = [
  {
    id: "std",
    name: "Standard Series",
    tag: "Everyday",
    sub: "Residential workhorse — 2.5 to 8.0 kW",
    capacity: "2.5 – 8.0 kW",
    from: 849,
    rating: "★★★★",
    illus: "split_indoor",
    notes: ["Inverter compressor", "R32 refrigerant", "5-yr warranty", "WiFi-ready (adapter)"],
  },
  {
    id: "pro",
    name: "Pro Series",
    tag: "Premium",
    sub: "Wider temp range, quieter operation",
    capacity: "2.5 – 9.0 kW",
    from: 1199,
    rating: "★★★★★",
    illus: "split_indoor",
    notes: ["Operates to −15°C heating", "19 dB(A) silent mode", "Plasma ion filter", "Built-in WiFi"],
  },
  {
    id: "duct",
    name: "Ducted Series",
    tag: "Whole-home",
    sub: "Central plenum systems — 10 to 16 kW",
    capacity: "10.0 – 16.0 kW",
    from: 4850,
    rating: "★★★★★",
    illus: "split_outdoor",
    notes: ["Zoned control (up to 8)", "Low-profile plenum", "Static pressure to 150 Pa", "Commercial-grade"],
  },
  {
    id: "multi",
    name: "Multi-Split",
    tag: "Flexible",
    sub: "Up to 5 indoor heads on one outdoor",
    capacity: "5.0 – 12.0 kW",
    from: 2450,
    rating: "★★★★★",
    illus: "split_outdoor",
    notes: ["Mix & match heads", "One pipe-chase", "Individual zone control", "VRF-light"],
  },
];

Object.assign(window, {
  CATEGORIES, BRANDS, PRODUCTS, DEALS, POPULAR, HITACHI_SERIES,
  productsByCat, productsByBrand, findProduct,
});
