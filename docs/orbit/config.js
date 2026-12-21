/* Orbit Pods — site settings (Holo Bento theme).

   SEASONAL OFFERS (shown on the home page)
   - Edit, add or remove entries in "offers". Dates are inclusive, written YYYY-MM-DD.
   - The home page features whichever offer is live today. If two overlap, the higher "priority" wins.
     When nothing is live, it shows the next offer that is coming up.
   - "discount" is a percentage. The code applies at checkout when the stay is at least "minNights"
     long and, if "earlyDays" is set, booked that many days ahead. Matching offers also apply automatically.
   - "image" is a file name in assets/img without .jpg.

   ROOMS: change names, nightly rates and photos in "rooms". Prices are in JPY. */
window.HOTEL = {
  "key": "orbit",
  "name": "Orbit Pods",
  "prefix": "ORB",
  "currency": "JPY",
  "locale": "en-JP",
  "tax": 0.1,
  "img": "../assets/img/",
  "rooms": [
    {
      "id": "king",
      "name": "Galaxy King",
      "rate": 18900,
      "image": "room-king"
    },
    {
      "id": "twin",
      "name": "Crew Room",
      "rate": 16800,
      "image": "room-twin"
    },
    {
      "id": "suite",
      "name": "Skyline Suite",
      "rate": 32800,
      "image": "room-suite"
    },
    {
      "id": "studio",
      "name": "Solo Pod",
      "rate": 9800,
      "image": "orbit-hero"
    }
  ],
  "offers": [
    {
      "id": "winter",
      "season": "Winter",
      "title": "Winter mode: 35% off",
      "text": "Stay 3 nights or more before Feb 28. Heated floors, a sauna pass and a bowl of ramen at midnight, on us.",
      "perks": [
        "35% off stays of 3+ nights",
        "Sauna pass every day",
        "Late-night ramen voucher"
      ],
      "code": "COZY35",
      "discount": 35,
      "minNights": 3,
      "earlyDays": 0,
      "start": "2026-12-01",
      "end": "2027-02-28",
      "image": "exp-spa",
      "priority": 1,
      "alt": "The sauna and bath floor"
    },
    {
      "id": "nye",
      "season": "New Year",
      "title": "Countdown in Shibuya",
      "text": "Two nights or more, a rooftop countdown party and a New Year brunch, with 20% off your room.",
      "perks": [
        "20% off stays of 2+ nights",
        "Rooftop countdown party",
        "New Year brunch on Jan 1"
      ],
      "code": "NYE27",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 0,
      "start": "2026-12-26",
      "end": "2027-01-02",
      "image": "offer-nye",
      "priority": 2,
      "alt": "Champagne toast with fireworks over the city"
    },
    {
      "id": "spring",
      "season": "Spring",
      "title": "Sakura early bird: 20% off",
      "text": "Book 30 days ahead for March to May. A cherry blossom picnic kit, breakfast for two and bikes to borrow.",
      "perks": [
        "20% off when you book 30+ days ahead",
        "Cherry blossom picnic kit",
        "Breakfast for two every day"
      ],
      "code": "BLOOM20",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 30,
      "start": "2027-03-01",
      "end": "2027-05-31",
      "image": "offer-spring",
      "priority": 1,
      "alt": "Breakfast under cherry blossoms"
    },
    {
      "id": "summer",
      "season": "Summer",
      "title": "Summer: stay 4, pay 3",
      "text": "Rooftop pool season. Stay four nights and the fourth is on us, plus a yukata to borrow for fireworks night.",
      "perks": [
        "Every 4th night free (25% off 4+ nights)",
        "Rooftop pool pass",
        "Yukata to borrow for fireworks night"
      ],
      "code": "SUNNY4",
      "discount": 25,
      "minNights": 4,
      "earlyDays": 0,
      "start": "2027-06-01",
      "end": "2027-08-31",
      "image": "offer-summer",
      "priority": 1,
      "alt": "Rooftop pool with floats"
    }
  ],
  "demo": {
    "id": "ORB-DEMO",
    "last": "Rivera",
    "room": "king",
    "in": "2027-01-08",
    "out": "2027-01-11",
    "guests": 2,
    "total": "¥40,541"
  }
};
