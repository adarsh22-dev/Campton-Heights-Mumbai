/* ============================================================
   CAMPTON HEIGHTS - the only file you need to edit
   Change a value between the quotes, save, upload this file again.
   ============================================================ */

/* 1. PROJECT DETAILS ----------------------------------------- */
const PROJECT = {
  name: "Campton Heights",
  location: "Mumbai",
  builder: "A to Z builders",
  possession: "28 June 2028",
  currency: "INR",              // prices below are in rupees
  whatsapp: "971505656667",     // country code + number, digits only
  phone: "+971505656667",
  email: "",                    // add your email, e.g. "sales@example.com". Empty = no email button
  permit: "N/A",                // MahaRERA registration number, shown in the footer
  sampleData: true              // set to false ONLY after every floor below has real figures.
                                // It removes the "sample data" labels from the website
};

/* 2. 360 PICTURES -------------------------------------------- 
   One 2:1 panorama per apartment type. Only one picture was supplied, so
   all types use it for now. To add one: put the file in the images folder
   and change the path here, e.g. "images/penthouse-360.jpg" */
const INTERIOR = {
  "2 bedroom": "images/interior-360.jpg",
  "3 bedroom": "images/interior-360.jpg",
  "4 bedroom": "images/interior-360.jpg",
  "Penthouse": "images/interior-360.jpg"
};

/* 3. FLOORS - SAMPLE DATA, REPLACE BEFORE GOING LIVE ---------
   homes      homes on the floor
   available  homes still for sale (0 = sold out)
   homeSize   size of one home in sq ft
   floorSize  total floor size in sq ft
   price      starting price of one home, digits only */
const FLOORS = [
  { floor: 40, type: "Penthouse", homes: 1, available: 1, homeSize: 5720, floorSize: 6200, price: 434800000, interior: INTERIOR["Penthouse"] },
  { floor: 39, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 209600000,  interior: INTERIOR["4 bedroom"] },
  { floor: 38, type: "4 bedroom", homes: 2, available: 0, homeSize: 2780, floorSize: 6200, price: 208100000,  interior: INTERIOR["4 bedroom"] },
  { floor: 37, type: "4 bedroom", homes: 2, available: 1, homeSize: 2780, floorSize: 6200, price: 206600000,  interior: INTERIOR["4 bedroom"] },
  { floor: 36, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 205000000,  interior: INTERIOR["4 bedroom"] },
  { floor: 35, type: "4 bedroom", homes: 2, available: 0, homeSize: 2780, floorSize: 6200, price: 203500000,  interior: INTERIOR["4 bedroom"] },
  { floor: 34, type: "4 bedroom", homes: 2, available: 1, homeSize: 2780, floorSize: 6200, price: 202000000,  interior: INTERIOR["4 bedroom"] },
  { floor: 33, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 200400000,  interior: INTERIOR["4 bedroom"] },
  { floor: 32, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 129500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 31, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 128500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 30, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 127500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 29, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 126500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 28, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 125500000,  interior: INTERIOR["3 bedroom"] },
  { floor: 27, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 124400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 26, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 123400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 25, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 122400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 24, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 121400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 23, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 120400000,  interior: INTERIOR["3 bedroom"] },
  { floor: 22, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 119300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 21, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 118300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 20, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 117300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 19, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 116300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 18, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 115300000,  interior: INTERIOR["3 bedroom"] },
  { floor: 17, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 114200000,  interior: INTERIOR["3 bedroom"] },
  { floor: 16, type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 82600000,  interior: INTERIOR["2 bedroom"] },
  { floor: 15, type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 81900000,  interior: INTERIOR["2 bedroom"] },
  { floor: 14, type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 81100000,  interior: INTERIOR["2 bedroom"] },
  { floor: 13, type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 80300000,  interior: INTERIOR["2 bedroom"] },
  { floor: 12, type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 79600000,  interior: INTERIOR["2 bedroom"] },
  { floor: 11, type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 78800000,  interior: INTERIOR["2 bedroom"] },
  { floor: 10, type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 78000000,  interior: INTERIOR["2 bedroom"] },
  { floor: 9,  type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 77300000,  interior: INTERIOR["2 bedroom"] },
  { floor: 8,  type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 76500000,  interior: INTERIOR["2 bedroom"] },
  { floor: 7,  type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 76000000,  interior: INTERIOR["2 bedroom"] },
  { floor: 6,  type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 75200000,  interior: INTERIOR["2 bedroom"] },
  { floor: 5,  type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 74500000,  interior: INTERIOR["2 bedroom"] },
  { floor: 4,  type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 73700000,  interior: INTERIOR["2 bedroom"] },
  { floor: 3,  type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 72900000,  interior: INTERIOR["2 bedroom"] },
  { floor: 2,  type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 72200000,  interior: INTERIOR["2 bedroom"] },
  { floor: 1,  type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 71400000,  interior: INTERIOR["2 bedroom"] }
];

/* 4. BUILDING PICTURE - change only if you replace the building pictures
   Both pictures must have the same size and framing.
   slabs = floor boundaries spaced evenly over the tower, from the top of
   floor 40 down to the bottom of floor 1 (41 lines for 40 floors). */
const BUILDING = {
  evening: "images/building-evening.jpg",
  lit: "images/building-lit.jpg",
  width: 1672, height: 941,      // the measurements below use this scale
  left: 932, right: 1268,        // left and right edge of the tower
  slabs: [188.0, 202.4, 216.8, 231.3, 245.7, 260.1, 274.6, 289.0, 303.4, 317.8, 332.2, 346.7, 361.1, 375.5, 389.9, 404.4, 418.8, 433.2, 447.6, 462.1, 476.5, 490.9, 505.4, 519.8, 534.2, 548.6, 563.0, 577.5, 591.9, 606.3, 620.8, 635.2, 649.6, 664.0, 678.5, 692.9, 707.3, 721.7, 736.1, 750.6, 765.0]
};
