/* Hotel IRL — site settings (Pop Brutal theme).

   SEASONAL OFFERS (shown on the home page)
   - Edit, add or remove entries in "offers". Dates are inclusive, written YYYY-MM-DD.
   - The home page features whichever offer is live today. If two overlap, the higher "priority" wins.
     When nothing is live, it shows the next offer that is coming up.
   - "discount" is a percentage. The code applies at checkout when the stay is at least "minNights"
     long and, if "earlyDays" is set, booked that many days ahead. Matching offers also apply automatically.
   - "image" is a file name in assets/img without .jpg.

   ROOMS: change names, nightly rates and photos in "rooms". Prices are in EUR. */
window.HOTEL = {
  "key": "pop",
  "name": "Hotel IRL",
  "prefix": "IRL",
  "currency": "EUR",
  "locale": "en-IE",
  "tax": 0.06,
  "img": "../assets/img/",
  "rooms": [
    {
      "id": "king",
      "name": "Main Character King",
      "rate": 139,
      "image": "room-king"
    },
    {
      "id": "twin",
      "name": "Squad Room",
      "rate": 119,
      "image": "room-twin"
    },
    {
      "id": "suite",
      "name": "Big Mood Suite",
      "rate": 229,
      "image": "room-suite"
    },
    {
      "id": "studio",
      "name": "Cozy Studio",
      "rate": 99,
      "image": "offer-winter"
    }
  ],
  "offers": [
    {
      "id": "winter",
      "season": "Winter",
      "title": "Cozy season: 35% off",
      "text": "Stay 3 nights or more before Feb 28. Cocoa bar, late checkout and the comfiest beds in Lisbon included.",
      "perks": [
        "35% off stays of 3+ nights",
        "Free hot cocoa bar every evening",
        "Late checkout until 2 pm"
      ],
      "code": "COZY35",
      "discount": 35,
      "minNights": 3,
      "earlyDays": 0,
      "start": "2026-12-01",
      "end": "2027-02-28",
      "image": "offer-winter",
      "priority": 1,
      "alt": "Cozy hotel room with a fireplace and snow outside"
    },
    {
      "id": "nye",
      "season": "New Year",
      "title": "New Year’s on the roof",
      "text": "Two nights or more, rooftop party tickets and a champagne brunch on Jan 1, with 20% off your room.",
      "perks": [
        "Rooftop party tickets for two",
        "Champagne brunch on Jan 1",
        "20% off stays of 2+ nights"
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
      "title": "Spring early bird: 20% off",
      "text": "Book at least 30 days ahead for March to May. Breakfast for two and city bikes are on us.",
      "perks": [
        "20% off when you book 30+ days ahead",
        "Breakfast for two every day",
        "Free city bikes"
      ],
      "code": "BLOOM20",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 30,
      "start": "2027-03-01",
      "end": "2027-05-31",
      "image": "offer-spring",
      "priority": 1,
      "alt": "Breakfast on a balcony with cherry blossoms"
    },
    {
      "id": "summer",
      "season": "Summer",
      "title": "Summer: stay 4, pay 3",
      "text": "Rooftop pool season. Stay four nights and the fourth is on us, plus a cabana for a day.",
      "perks": [
        "Every 4th night free (25% off 4+ nights)",
        "Pool cabana for a day",
        "Welcome spritz at the bar"
      ],
      "code": "SUNNY4",
      "discount": 25,
      "minNights": 4,
      "earlyDays": 0,
      "start": "2027-06-01",
      "end": "2027-08-31",
      "image": "offer-summer",
      "priority": 1,
      "alt": "Rooftop pool with colourful floats"
    }
  ],
  "demo": {
    "id": "IRL-DEMO",
    "last": "Rivera",
    "room": "king",
    "in": "2027-01-08",
    "out": "2027-01-11",
    "guests": 2,
    "total": "€287.31"
  }
};
