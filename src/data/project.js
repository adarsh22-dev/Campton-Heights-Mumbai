/* ============================================================
   CAMPTON HEIGHTS - the only file you need to edit
   Change a value between the quotes, save, commit and push.
   ============================================================ */

/* 1. PROJECT DETAILS ----------------------------------------- */
export const PROJECT = {
  name: "Campton Heights",
  location: "Dubai",
  builder: "A to Z builders",
  possession: "28 June 2028",
  currency: "AED",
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
export const FLOORS = [
  { floor: 40, type: "Penthouse", homes: 1, available: 1, homeSize: 5720, floorSize: 6200, price: 17050000, interior: INTERIOR["Penthouse"] },
  { floor: 39, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 8220000,  interior: INTERIOR["4 bedroom"] },
  { floor: 38, type: "4 bedroom", homes: 2, available: 0, homeSize: 2780, floorSize: 6200, price: 8160000,  interior: INTERIOR["4 bedroom"] },
  { floor: 37, type: "4 bedroom", homes: 2, available: 1, homeSize: 2780, floorSize: 6200, price: 8100000,  interior: INTERIOR["4 bedroom"] },
  { floor: 36, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 8040000,  interior: INTERIOR["4 bedroom"] },
  { floor: 35, type: "4 bedroom", homes: 2, available: 0, homeSize: 2780, floorSize: 6200, price: 7980000,  interior: INTERIOR["4 bedroom"] },
  { floor: 34, type: "4 bedroom", homes: 2, available: 1, homeSize: 2780, floorSize: 6200, price: 7920000,  interior: INTERIOR["4 bedroom"] },
  { floor: 33, type: "4 bedroom", homes: 2, available: 2, homeSize: 2780, floorSize: 6200, price: 7860000,  interior: INTERIOR["4 bedroom"] },
  { floor: 32, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 5080000,  interior: INTERIOR["3 bedroom"] },
  { floor: 31, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 5040000,  interior: INTERIOR["3 bedroom"] },
  { floor: 30, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 5000000,  interior: INTERIOR["3 bedroom"] },
  { floor: 29, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 4960000,  interior: INTERIOR["3 bedroom"] },
  { floor: 28, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 4920000,  interior: INTERIOR["3 bedroom"] },
  { floor: 27, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 4880000,  interior: INTERIOR["3 bedroom"] },
  { floor: 26, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 4840000,  interior: INTERIOR["3 bedroom"] },
  { floor: 25, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 4800000,  interior: INTERIOR["3 bedroom"] },
  { floor: 24, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 4760000,  interior: INTERIOR["3 bedroom"] },
  { floor: 23, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 4720000,  interior: INTERIOR["3 bedroom"] },
  { floor: 22, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 4680000,  interior: INTERIOR["3 bedroom"] },
  { floor: 21, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 4640000,  interior: INTERIOR["3 bedroom"] },
  { floor: 20, type: "3 bedroom", homes: 3, available: 2, homeSize: 1810, floorSize: 6200, price: 4600000,  interior: INTERIOR["3 bedroom"] },
  { floor: 19, type: "3 bedroom", homes: 3, available: 0, homeSize: 1810, floorSize: 6200, price: 4560000,  interior: INTERIOR["3 bedroom"] },
  { floor: 18, type: "3 bedroom", homes: 3, available: 1, homeSize: 1810, floorSize: 6200, price: 4520000,  interior: INTERIOR["3 bedroom"] },
  { floor: 17, type: "3 bedroom", homes: 3, available: 3, homeSize: 1810, floorSize: 6200, price: 4480000,  interior: INTERIOR["3 bedroom"] },
  { floor: 16, type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 3240000,  interior: INTERIOR["2 bedroom"] },
  { floor: 15, type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 3210000,  interior: INTERIOR["2 bedroom"] },
  { floor: 14, type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 3180000,  interior: INTERIOR["2 bedroom"] },
  { floor: 13, type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 3150000,  interior: INTERIOR["2 bedroom"] },
  { floor: 12, type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 3120000,  interior: INTERIOR["2 bedroom"] },
  { floor: 11, type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 3090000,  interior: INTERIOR["2 bedroom"] },
  { floor: 10, type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 3060000,  interior: INTERIOR["2 bedroom"] },
  { floor: 9,  type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 3030000,  interior: INTERIOR["2 bedroom"] },
  { floor: 8,  type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 3000000,  interior: INTERIOR["2 bedroom"] },
  { floor: 7,  type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 2980000,  interior: INTERIOR["2 bedroom"] },
  { floor: 6,  type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 2950000,  interior: INTERIOR["2 bedroom"] },
  { floor: 5,  type: "2 bedroom", homes: 4, available: 1, homeSize: 1320, floorSize: 6200, price: 2920000,  interior: INTERIOR["2 bedroom"] },
  { floor: 4,  type: "2 bedroom", homes: 4, available: 2, homeSize: 1320, floorSize: 6200, price: 2890000,  interior: INTERIOR["2 bedroom"] },
  { floor: 3,  type: "2 bedroom", homes: 4, available: 0, homeSize: 1320, floorSize: 6200, price: 2860000,  interior: INTERIOR["2 bedroom"] },
  { floor: 2,  type: "2 bedroom", homes: 4, available: 3, homeSize: 1320, floorSize: 6200, price: 2830000,  interior: INTERIOR["2 bedroom"] },
  { floor: 1,  type: "2 bedroom", homes: 4, available: 4, homeSize: 1320, floorSize: 6200, price: 2800000,  interior: INTERIOR["2 bedroom"] }
];

/* 4. BUILDING PICTURE - change only if you replace the building pictures
   Both pictures must have the same size and framing.
   slabs = height of every slab line measured in the picture, from the top of
   floor 40 down to the bottom of floor 1 (41 lines for 40 floors). */
export const BUILDING = {
  evening: "images/building-evening.jpg",
  lit: "images/building-lit.jpg",
  width: 1672, height: 941,      // the measurements below use this scale
  left: 925, right: 1240,        // left and right edge of the tower
  slabs: [112.8, 130.0, 147.2, 164.6, 181.8, 198.9, 215.9, 233.3, 250.5, 267.6, 284.8, 302.1, 319.1, 335.9, 353.8, 371.1, 388.0, 404.2, 420.8, 438.0, 456.0, 473.1, 489.8, 506.8, 525.1, 542.0, 558.9, 575.8, 593.1, 610.1, 627.0, 644.2, 661.3, 678.1, 694.6, 713.1, 728.8, 746.5, 764.0, 780.7, 797.7]
};
