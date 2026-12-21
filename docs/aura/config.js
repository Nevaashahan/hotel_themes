/* Nordlys Glass Resort — site settings (Liquid Aurora theme).

   SEASONAL OFFERS (shown on the home page)
   - Edit, add or remove entries in "offers". Dates are inclusive, written YYYY-MM-DD.
   - The home page features whichever offer is live today. If two overlap, the higher "priority" wins.
     When nothing is live, it shows the next offer that is coming up.
   - "discount" is a percentage. The code applies at checkout when the stay is at least "minNights"
     long and, if "earlyDays" is set, booked that many days ahead. Matching offers also apply automatically.
   - "image" is a file name in assets/img without .jpg.

   ROOMS: change names, nightly rates and photos in "rooms". Prices are in NOK. */
window.HOTEL = {
  "key": "aura",
  "name": "Nordlys Glass Resort",
  "prefix": "NRD",
  "currency": "NOK",
  "locale": "en-NO",
  "tax": 0.12,
  "img": "../assets/img/",
  "rooms": [
    {
      "id": "king",
      "name": "Aurora King",
      "rate": 3290,
      "image": "room-king"
    },
    {
      "id": "twin",
      "name": "Fjord Twin",
      "rate": 2790,
      "image": "room-twin"
    },
    {
      "id": "suite",
      "name": "Glass Roof Suite",
      "rate": 5490,
      "image": "room-suite"
    },
    {
      "id": "studio",
      "name": "Cabin Studio",
      "rate": 2290,
      "image": "offer-winter"
    }
  ],
  "offers": [
    {
      "id": "winter",
      "season": "Winter",
      "title": "Aurora season: 35% off",
      "text": "Stay 3 nights or more before Feb 28. We call your room when the northern lights appear, and the cocoa is on us.",
      "perks": [
        "35% off stays of 3+ nights",
        "Aurora wake-up call, any hour",
        "Hot cocoa by the fire every evening"
      ],
      "code": "COZY35",
      "discount": 35,
      "minNights": 3,
      "earlyDays": 0,
      "start": "2026-12-01",
      "end": "2027-02-28",
      "image": "offer-winter",
      "priority": 1,
      "alt": "Cabin room with a fireplace and a snowy forest outside"
    },
    {
      "id": "nye",
      "season": "New Year",
      "title": "New Year under the lights",
      "text": "Two nights or more, a fjord-side fireworks dinner and a champagne sauna on Jan 1, with 20% off your room.",
      "perks": [
        "20% off stays of 2+ nights",
        "Fireworks dinner on Dec 31",
        "Champagne sauna on Jan 1"
      ],
      "code": "NYE27",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 0,
      "start": "2026-12-26",
      "end": "2027-01-02",
      "image": "offer-nye",
      "priority": 2,
      "alt": "Champagne toast with fireworks"
    },
    {
      "id": "spring",
      "season": "Spring",
      "title": "Spring light: 20% off",
      "text": "Book 30 days ahead for March to May. Long bright days, snowshoe trails and breakfast for two every morning.",
      "perks": [
        "20% off when you book 30+ days ahead",
        "Breakfast for two every day",
        "Free snowshoe hire"
      ],
      "code": "BLOOM20",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 30,
      "start": "2027-03-01",
      "end": "2027-05-31",
      "image": "room-suite",
      "priority": 1,
      "alt": "Suite with a stone bathtub and a sunset over the water"
    },
    {
      "id": "summer",
      "season": "Summer",
      "title": "Midnight sun: stay 4, pay 3",
      "text": "From June to August the sun never sets. Stay four nights and the fourth is free, plus a midnight kayak trip.",
      "perks": [
        "Every 4th night free (25% off 4+ nights)",
        "Midnight kayak trip for two",
        "Pool open until 1 am"
      ],
      "code": "SUNNY4",
      "discount": 25,
      "minNights": 4,
      "earlyDays": 0,
      "start": "2027-06-01",
      "end": "2027-08-31",
      "image": "exp-spa",
      "priority": 1,
      "alt": "The heated indoor pool and spa"
    }
  ],
  "demo": {
    "id": "NRD-DEMO",
    "last": "Rivera",
    "room": "king",
    "in": "2027-01-08",
    "out": "2027-01-11",
    "guests": 2,
    "total": "7 185,36 kr"
  }
};
