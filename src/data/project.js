/* ============================================================
   CAMPTON HEIGHTS - the only file you need to edit
   Change a value between the quotes, save, commit and push.
   ============================================================ */

/* 1. PROJECT DETAILS ----------------------------------------- */
export const PROJECT = {
  name: "Campton Heights",
  location: "Mumbai",
  builder: "A to Z builders",
  possession: "28 June 2028",
  currency: '₹',
  whatsapp: "971505656667",     // country code + number, digits only
  phone: "+971505656667",
  email: "",                    // add your email, e.g. "sales@example.com". Empty = no email button
  permit: "N/A",                // RERA / advertising permit number, shown in the footer
  sampleData: true              // set to false ONLY after every floor below has real figures.
                                // It removes the "sample data" labels from the website
};

/* 2. 360 PICTURES -------------------------------------------- 
   One 2:1 panorama per apartment type. Only one picture was supplied, so
   all types use it for now. To add one: put the file in public/images
   and change the path here, e.g. "images/penthouse-360.png" */
const INTERIOR = {
  "2 bedroom": "images/interior-360.png",
  "3 bedroom": "images/interior-360.png",
  "4 bedroom": "images/interior-360.png",
  "Penthouse": "images/interior-360.png"
};

/* 3. FLOORS - SAMPLE DATA, REPLACE BEFORE GOING LIVE ---------
   homes      homes on the floor
   available  homes still for sale (0 = sold out)
   homeSize   size of one home in sq ft
   floorSize  total floor size in sq ft
   price      starting price of one home, digits only */
export const FLOORS = [
  { floor: 40, type: "Penthouse", homes: 1, available: 1, homeSize: 5720, floorSize: 6200, price: 383630000, interior: INTERIOR["Penthouse"] },
  { floor: 39, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 184950000,  interior: INTERIOR["4 bedroom"] },
  { floor: 38, type: "4 bedroom", homes: 2, available: 0, homeSize: 2780, floorSize: 6200, price: 183600000,  interior: INTERIOR["4 bedroom"] },
  { floor: 37, type: "4 bedroom", homes: 2, available: 1, homeSize: 2780, floorSize: 6200, price: 182250000,  interior: INTERIOR["4 bedroom"] },
  { floor: 36, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 180900000,  interior: INTERIOR["4 bedroom"] },
  { floor: 35, type: "4 bedroom", homes: 2, available: 0, homeSize: 2780, floorSize: 6200, price: 179550000,  interior: INTERIOR["4 bedroom"] },
  { floor: 34, type: "4 bedroom", homes: 2, available: 1, homeSize: 2780, floorSize: 6200, price: 178200000,  interior: INTERIOR["4 bedroom"] },
  { floor: 33, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 176850000,  interior: INTERIOR["4 bedroom"] },
  { floor: 32, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 114300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 31, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 113400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 30, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 112500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 29, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 111600000,  interior: INTERIOR["3 bedroom"] },
  { floor: 28, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 110700000,  interior: INTERIOR["3 bedroom"] },
  { floor: 27, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 109800000,  interior: INTERIOR["3 bedroom"] },
  { floor: 26, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 108900000,  interior: INTERIOR["3 bedroom"] },
  { floor: 25, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 108000000,  interior: INTERIOR["3 bedroom"] },
  { floor: 24, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 107100000,  interior: INTERIOR["3 bedroom"] },
  { floor: 23, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 106200000,  interior: INTERIOR["3 bedroom"] },
  { floor: 22, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 105300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 21, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 104400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 20, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 103500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 19, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 102600000,  interior: INTERIOR["3 bedroom"] },
  { floor: 18, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 101700000,  interior: INTERIOR["3 bedroom"] },
  { floor: 17, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 100800000,  interior: INTERIOR["3 bedroom"] },
  { floor: 16, type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 72900000,  interior: INTERIOR["2 bedroom"] },
  { floor: 15, type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 72230000,  interior: INTERIOR["2 bedroom"] },
  { floor: 14, type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 71550000,  interior: INTERIOR["2 bedroom"] },
  { floor: 13, type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 70880000,  interior: INTERIOR["2 bedroom"] },
  { floor: 12, type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 70200000,  interior: INTERIOR["2 bedroom"] },
  { floor: 11, type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 69530000,  interior: INTERIOR["2 bedroom"] },
  { floor: 10, type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 68850000,  interior: INTERIOR["2 bedroom"] },
  { floor: 9,  type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 68180000,  interior: INTERIOR["2 bedroom"] },
  { floor: 8,  type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 67500000,  interior: INTERIOR["2 bedroom"] },
  { floor: 7,  type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 67050000,  interior: INTERIOR["2 bedroom"] },
  { floor: 6,  type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 66380000,  interior: INTERIOR["2 bedroom"] },
  { floor: 5,  type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 65700000,  interior: INTERIOR["2 bedroom"] },
  { floor: 4,  type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 65030000,  interior: INTERIOR["2 bedroom"] },
  { floor: 3,  type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 64350000,  interior: INTERIOR["2 bedroom"] },
  { floor: 2,  type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 63680000,  interior: INTERIOR["2 bedroom"] },
  { floor: 1,  type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 63000000,  interior: INTERIOR["2 bedroom"] }
];

/* 4. BUILDING PICTURE - change only if you replace the building pictures
   Both pictures must have the same size and framing.
   slabs = height of every slab line measured in the picture, from the top of
   floor 40 down to the bottom of floor 1 (41 lines for 40 floors). */
export const BUILDING = {
  evening: "images/building-evening.png",
  lit: "images/building-lit.png",
  width: 1672, height: 941,      // the measurements below use this scale
  left: 925, right: 1240,        // left and right edge of the tower
  slabs: [112.8, 130.0, 147.2, 164.6, 181.8, 198.9, 215.9, 233.3, 250.5, 267.6, 284.8, 302.1, 319.1, 335.9, 353.8, 371.1, 388.0, 404.2, 420.8, 438.0, 456.0, 473.1, 489.8, 506.8, 525.1, 542.0, 558.9, 575.8, 593.1, 610.1, 627.0, 644.2, 661.3, 678.1, 694.6, 713.1, 728.8, 746.5, 764.0, 780.7, 797.7]
};

/* 5. EXTRA SECTION DATA ---------------------------------------
   status: "verified" (confirmed by the project team) or
   "placeholder" (not yet confirmed - shown with a label in the UI).
   Do not invent measurements, prices, distances or legal claims. */

export const OVERVIEW = {
  intro:
    "Campton Heights is a high-rise residential address by " + PROJECT.builder + " in " + PROJECT.location + ", offering two, three and four bedroom homes and a penthouse across 40 floors.",
  vision:
    "The architectural vision pairs a calm, light-filled interior with a landmark tower silhouette. Floor plans grow as the tower rises, giving lower floors compact homes and the upper floors larger residences, up to the penthouse on floor 40.",
  highlights: [
    { label: "Total floors", value: "40", verified: true },
    { label: "Configurations", value: "2, 3, 4 BHK & Penthouse", verified: true },
    { label: "Possession", value: PROJECT.possession, verified: false },
    { label: "Developer", value: PROJECT.builder, verified: false },
  ],
  notes: [
    { label: "Location", value: PROJECT.location },
    { label: "Building type", value: "Residential tower" },
    { label: "Home sizes", value: "From 1,320 to 5,720 sq ft" },
    { label: "Availability", value: "See the floor selector on the tower" },
  ],
  buildingFeatures: [
    "Double-height entrance lobby",
    "High-speed passenger lifts",
    "24x7 security and surveillance",
    "Dedicated basement parking",
    "24x7 power backup for common areas",
    "Fire safety systems as per code",
  ],
  placeholderNote: "Project figures marked as placeholders must be confirmed by the developer before publishing.",
};

export const AMENITIES = [
  { name: "Swimming pool", icon: "pool", status: "placeholder", detail: "Landscaped deck with pool." },
  { name: "Fully equipped gymnasium", icon: "gym", status: "placeholder", detail: "Fitness studio for residents." },
  { name: "Clubhouse", icon: "club", status: "placeholder", detail: "Residents lounge and social space." },
  { name: "Landscaped garden", icon: "garden", status: "placeholder", detail: "Green seating areas and walking paths." },
  { name: "Children's play area", icon: "play", status: "placeholder", detail: "Safe outdoor play zone." },
  { name: "Indoor games", icon: "games", status: "placeholder", detail: "Games room for all ages." },
  { name: "Jogging track", icon: "track", status: "placeholder", detail: "Dedicated running loop." },
  { name: "Multipurpose hall", icon: "hall", status: "placeholder", detail: "Events and community gatherings." },
  { name: "Security", icon: "shield", status: "placeholder", detail: "Gated entry and surveillance." },
  { name: "Dedicated parking", icon: "parking", status: "placeholder", detail: "Basement parking for residents." },
];

export const FLOOR_PLAN_FEATURES = [
  "Living and dining area",
  "Master bedroom with attached bathroom",
  "Modular kitchen provision",
  "Balcony facing the main view",
  "Utility area",
];

export const GALLERY = [
  { src: "images/building-evening.png", category: "Exterior", title: "Tower exterior, evening view", placeholder: false },
  { src: "images/building-lit.png", category: "Exterior", title: "Tower exterior, lit view", placeholder: false },
  { src: "images/interior-360.png", category: "Interior", title: "360 degree living room panorama", placeholder: false },
  { category: "Living room", title: "Living room", placeholder: true },
  { category: "Bedroom", title: "Master bedroom", placeholder: true },
  { category: "Kitchen", title: "Kitchen", placeholder: true },
  { category: "Bedroom", title: "Second bedroom", placeholder: true },
  { category: "Bathroom", title: "Bathroom", placeholder: true },
  { category: "Lobby", title: "Entrance lobby", placeholder: true },
  { category: "Amenities", title: "Amenities deck", placeholder: true },
  { category: "Construction", title: "Construction progress photo", placeholder: true },
];

export const VIDEO_TOUR = {
  url: "", // add a verified video walkthrough URL (mp4 or embed) to enable
  poster: "images/building-evening.png",
};

export const LOCATION = {
  mapQuery: PROJECT.name + ", " + PROJECT.location,
  verified: false,
  intro:
    "Campton Heights is located in " + PROJECT.location + ". Verify the exact address before publishing distances and travel times.",
  connectivity: [
    { label: "Railway stations", status: "placeholder", detail: "Nearest station distance and travel time to be verified." },
    { label: "Metro stations", status: "placeholder", detail: "Nearest metro distance and travel time to be verified." },
    { label: "Schools", status: "placeholder", detail: "Nearby schools to be verified." },
    { label: "Colleges", status: "placeholder", detail: "Nearby colleges to be verified." },
    { label: "Hospitals", status: "placeholder", detail: "Nearby hospitals to be verified." },
    { label: "Shopping malls", status: "placeholder", detail: "Nearby malls to be verified." },
    { label: "Business districts", status: "placeholder", detail: "Business hubs and travel time to be verified." },
    { label: "Airport connectivity", status: "placeholder", detail: "Airport distance and travel time to be verified." },
  ],
};

export const CONSTRUCTION = {
  possession: PROJECT.possession,
  verified: false,
  milestones: [
    { month: "Q1 2026", title: "Ground work and piling", status: "placeholder", detail: "Add verified milestone updates from the project team." },
    { month: "Q2 2026", title: "Foundation and podium", status: "placeholder", detail: "Add verified milestone updates from the project team." },
    { month: "Q4 2026", title: "Superstructure begins", status: "placeholder", detail: "Add verified milestone updates from the project team." },
    { month: "2027", title: "Finishing and facade", status: "placeholder", detail: "Add verified milestone updates from the project team." },
    { month: PROJECT.possession, title: "Expected possession", status: "placeholder", detail: "Confirm the RERA possession date." },
  ],
};

export const DEVELOPER = {
  name: PROJECT.builder,
  intro:
    "Campton Heights is being developed by " + PROJECT.builder + ". Verified company details, experience and completed projects will be published here once supplied.",
  experience: "To be added",
  completedProjects: [],
  awards: [],
  vision: "To build well-planned, well-built homes with a focus on quality and service.",
  quality: "Details of construction quality, specifications and warranties to be confirmed by the developer.",
  verified: false,
};

export const PRICING = {
  bookingAmount: null,
  paymentPlans: [],
  additionalCharges: [],
  verified: false,
  disclaimer:
    "Prices shown are sample data until verified pricing is supplied. Confirm the current price list, booking amount and payment plan with the sales team.",
};

export const FAQS = [
  { q: "Where is Campton Heights located?", a: "Campton Heights is located in " + PROJECT.location + ". Confirm the full address before publishing." },
  { q: "What apartment configurations are available?", a: "The project offers 2 BHK, 3 BHK, 4 BHK and Penthouse residences across the building." },
  { q: "How many floors does the building have?", a: "The building has 40 residential floors." },
  { q: "What amenities are available?", a: "Amenities include a swimming pool, gymnasium, clubhouse, landscaped garden, children's play area, indoor games, jogging track, multipurpose hall, security and parking. Confirm final amenities from the developer." },
  { q: "Are floor plans available?", a: "Floor plan details are shared on request. Use the floor plan section to request the current plan for your preferred configuration." },
  { q: "How can I schedule a site visit?", a: "Share your details through the enquiry form or on WhatsApp and the sales team will arrange a site visit." },
  { q: "How can I receive the price list?", a: "Request the current price list and cost sheet using the enquiry form or WhatsApp enquiry button." },
  { q: "What is the possession timeline?", a: "The expected possession date is " + PROJECT.possession + ". Confirm this against the MahaRERA registration." },
  { q: "Is the project RERA registered?", a: "The MahaRERA registration number has not been supplied yet. The compliance section shows the placeholder until verified." },
];

export const LEGAL = {
  reraNumber: PROJECT.permit && PROJECT.permit !== "N/A" ? PROJECT.permit : "",
  reraLink: "",
  developerDetails: "Developer legal details to be confirmed.",
  disclaimer:
    "Images are artistic impressions and may differ from the finished building. Dimensions, pricing and availability are indicative and to be confirmed with the developer. This page is not an offer or contract.",
};

