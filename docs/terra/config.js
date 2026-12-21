/* Casa Terra — site settings (Terra Editorial theme).

   SEASONAL OFFERS (shown on the home page)
   - Edit, add or remove entries in "offers". Dates are inclusive, written YYYY-MM-DD.
   - The home page features whichever offer is live today. If two overlap, the higher "priority" wins.
     When nothing is live, it shows the next offer that is coming up.
   - "discount" is a percentage. The code applies at checkout when the stay is at least "minNights"
     long and, if "earlyDays" is set, booked that many days ahead. Matching offers also apply automatically.
   - "image" is a file name in assets/img without .jpg.

   ROOMS: change names, nightly rates and photos in "rooms". Prices are in EUR. */
window.HOTEL = {
  "key": "terra",
  "name": "Casa Terra",
  "prefix": "CTR",
  "currency": "EUR",
  "locale": "en-GB",
  "tax": 0.1,
  "img": "../assets/img/",
  "rooms": [
    {
      "id": "king",
      "name": "Olive King",
      "rate": 260,
      "image": "room-king"
    },
    {
      "id": "twin",
      "name": "Two Queens",
      "rate": 220,
      "image": "room-twin"
    },
    {
      "id": "suite",
      "name": "Arch Suite",
      "rate": 420,
      "image": "room-suite"
    },
    {
      "id": "studio",
      "name": "Garden Studio",
      "rate": 190,
      "image": "offer-spring"
    }
  ],
  "offers": [
    {
      "id": "winter",
      "season": "Winter",
      "title": "The winter edit: 35% off",
      "text": "Stay 3 nights or more before Feb 28. Quiet trails, a fire in your room and the almond trees in bloom.",
      "perks": [
        "35% off stays of 3+ nights",
        "A fire lit in your room each evening",
        "Late checkout until 2 pm"
      ],
      "code": "COZY35",
      "discount": 35,
      "minNights": 3,
      "earlyDays": 0,
      "start": "2026-12-01",
      "end": "2027-02-28",
      "image": "exp-spa",
      "priority": 1,
      "alt": "Candlelit plunge pool in the old stone cistern"
    },
    {
      "id": "nye",
      "season": "New Year",
      "title": "New Year at the long table",
      "text": "Two nights or more, a candlelit New Year’s Eve dinner and a slow brunch on Jan 1, with 20% off your room.",
      "perks": [
        "20% off stays of 2+ nights",
        "New Year’s Eve dinner for two",
        "Brunch on Jan 1"
      ],
      "code": "NYE27",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 0,
      "start": "2026-12-26",
      "end": "2027-01-02",
      "image": "exp-dining",
      "priority": 2,
      "alt": "Sharing plates at the New Year dinner"
    },
    {
      "id": "spring",
      "season": "Spring",
      "title": "Book early for spring: 20% off",
      "text": "Book 30 days ahead for March to May. Wildflowers on the trails, breakfast on the terrace and bikes to borrow.",
      "perks": [
        "20% off when you book 30+ days ahead",
        "Breakfast for two every day",
        "Bikes to borrow"
      ],
      "code": "BLOOM20",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 30,
      "start": "2027-03-01",
      "end": "2027-05-31",
      "image": "offer-spring",
      "priority": 1,
      "alt": "Breakfast on a terrace under blossom"
    },
    {
      "id": "summer",
      "season": "Summer",
      "title": "Summer: stay 4, pay 3",
      "text": "Long days by the salt-water pool. Stay four nights and the fourth is on us, plus a boat trip to the cove.",
      "perks": [
        "Every 4th night free (25% off 4+ nights)",
        "Boat trip to Cala Deià",
        "Lemonade by the pool every afternoon"
      ],
      "code": "SUNNY4",
      "discount": 25,
      "minNights": 4,
      "earlyDays": 0,
      "start": "2027-06-01",
      "end": "2027-08-31",
      "image": "offer-summer",
      "priority": 1,
      "alt": "The pool on a summer afternoon"
    }
  ],
  "demo": {
    "id": "CTR-DEMO",
    "last": "Rivera",
    "room": "king",
    "in": "2027-01-08",
    "out": "2027-01-11",
    "guests": 2,
    "total": "€557.70"
  }
};
