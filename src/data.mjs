// Shared hotel content. Every theme starts from this and overrides names, prices and copy.
// Seasonal offers are the heart of each home page: the hotel edits the offers list in
// <theme>/config.js and the home hero picks the live one by date automatically.

export const seasons = {
  winter: { icon: 'snowflake', label: 'Winter' },
  nye: { icon: 'party', label: 'New Year' },
  spring: { icon: 'flower', label: 'Spring' },
  summer: { icon: 'sun', label: 'Summer' },
};

// Dates are inclusive. priority decides which live offer takes the hero when two overlap.
export const baseOffers = [
  { id: 'winter', code: 'COZY35', discount: 35, minNights: 3, earlyDays: 0, start: '2026-12-01', end: '2027-02-28', image: 'offer-winter', priority: 1 },
  { id: 'nye', code: 'NYE27', discount: 20, minNights: 2, earlyDays: 0, start: '2026-12-26', end: '2027-01-02', image: 'offer-nye', priority: 2 },
  { id: 'spring', code: 'BLOOM20', discount: 20, minNights: 2, earlyDays: 30, start: '2027-03-01', end: '2027-05-31', image: 'offer-spring', priority: 1 },
  { id: 'summer', code: 'SUNNY4', discount: 25, minNights: 4, earlyDays: 0, start: '2027-06-01', end: '2027-08-31', image: 'offer-summer', priority: 1 },
];

export const baseRooms = [
  { id: 'king', size: 28, bed: 'King bed', guests: 2, image: 'room-king', feats: ['Rain shower', 'Smart TV', 'Work desk'] },
  { id: 'twin', size: 26, bed: '2 queen beds', guests: 4, image: 'room-twin', feats: ['Sleeps 4', 'Minibar', 'Blackout blinds'] },
  { id: 'suite', size: 45, bed: 'King bed and sofa', guests: 3, image: 'room-suite', feats: ['Stone bathtub', 'Lounge', 'Best view'] },
  { id: 'studio', size: 22, bed: 'Queen bed', guests: 2, image: 'offer-winter', feats: ['Fireplace', 'Kitchenette', 'Pet-friendly'] },
];

export const addonsBase = [
  { id: 'breakfast', name: 'Breakfast for two', per: 'night', icon: 'coffee' },
  { id: 'late', name: 'Late checkout, 2 pm', per: 'stay', icon: 'clock' },
  { id: 'pickup', name: 'Airport pickup', per: 'stay', icon: 'car' },
  { id: 'spa', name: 'Spa day pass', per: 'stay', icon: 'leaf' },
];

export const amenities = [
  ['wifi', 'Fast Wi-Fi everywhere'],
  ['waves', 'Rooftop pool'],
  ['coffee', 'Breakfast till noon'],
  ['leaf', 'Spa and sauna'],
  ['martini', 'Rooftop bar'],
  ['dumbbell', 'Gym, open 24/7'],
  ['paw', 'Pet-friendly rooms'],
  ['clock', 'Front desk 24/7'],
];

export const reviews = [
  { name: 'Ana R.', when: 'Stayed Nov 2026', stars: 5, text: 'Booked the winter deal for a girls\u2019 trip. The room was exactly like the photos and check-in took two minutes on my phone.' },
  { name: 'Marcus T.', when: 'Stayed Oct 2026', stars: 5, text: 'The rooftop at sunset is unreal. Staff remembered our coffee order by day two.' },
  { name: 'Priya K.', when: 'Stayed Sep 2026', stars: 4, text: 'Spotless, quiet at night, and the price breakdown at checkout had zero surprises. Breakfast could start earlier.' },
  { name: 'Leo and Sam', when: 'Stayed Aug 2026', stars: 5, text: 'The digital key worked first time, and the late checkout add-on saved our flight day.' },
];
export const ratingBars = [[5, 82], [4, 13], [3, 3], [2, 1], [1, 1]];

export const faq = [
  ['What time are check-in and check-out?', 'Check-in is from 3 pm and check-out is by 11 am. Late checkout until 2 pm is available as an add-on when you book.'],
  ['How do the seasonal offers work?', 'Each offer has dates and a minimum stay. When your dates qualify, the best offer is applied automatically at checkout, or you can type its code.'],
  ['Can I cancel for free?', 'Yes. Flexible rates can be cancelled for free up to 48 hours before arrival.'],
  ['How do I know this hotel is verified?', 'Our Verified page lists every licence and certificate with its issue date, and lets you check any booking reference.'],
  ['Do you allow pets?', 'Dogs under 15 kg are welcome in our studios. Add a note when you book.'],
];

export const credentials = [
  { icon: 'file-check', title: 'Licensed hotel', detail: 'Tourism registry no. {LIC}', date: 'Renewed Jan 2026' },
  { icon: 'flame', title: 'Fire and safety', detail: 'Annual inspection passed, all floors', date: 'Inspected Nov 2026' },
  { icon: 'sparkles', title: 'Hygiene standard', detail: 'Clean and Safe certified housekeeping', date: 'Audited Oct 2026' },
  { icon: 'camera', title: 'Photo-verified', detail: 'Every photo on this site was taken on site', date: 'Checked Oct 2026' },
  { icon: 'lock', title: 'Secure payments', detail: 'PCI DSS compliant checkout with 3-D Secure', date: 'Valid to Dec 2027' },
  { icon: 'badge-check', title: 'Real reviews only', detail: 'Only guests with a completed stay can review', date: 'Always on' },
];

export const checkinSteps = [
  { icon: 'id-card', title: 'Add your ID', text: 'Upload a photo of your passport or ID card.' },
  { icon: 'scan-face', title: 'Match your face', text: 'Upload a selfie so we can match it to your ID.' },
  { icon: 'key', title: 'Get your key', text: 'Your digital room key unlocks the door from your phone.' },
];

export const experiences = [
  { id: 'spa', image: 'exp-spa', icon: 'leaf', meta: 'Daily 8 am to 10 pm' },
  { id: 'dining', image: 'exp-dining', icon: 'utensils', meta: 'Breakfast till noon, dinner from 6 pm' },
  { id: 'bar', image: 'exp-bar', icon: 'martini', meta: 'Sunset to 1 am' },
  { id: 'social', image: 'people', icon: 'users', meta: 'Every Friday and Saturday' },
];
