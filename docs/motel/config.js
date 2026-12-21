/* Sunny Side Motel — site settings (Retro Sunset theme).

   SEASONAL OFFERS (shown on the home page)
   - Edit, add or remove entries in "offers". Dates are inclusive, written YYYY-MM-DD.
   - The home page features whichever offer is live today. If two overlap, the higher "priority" wins.
     When nothing is live, it shows the next offer that is coming up.
   - "discount" is a percentage. The code applies at checkout when the stay is at least "minNights"
     long and, if "earlyDays" is set, booked that many days ahead. Matching offers also apply automatically.
   - "image" is a file name in assets/img without .jpg.

   ROOMS: change names, nightly rates and photos in "rooms". Prices are in USD. */
window.HOTEL = {
  "key": "motel",
  "name": "Sunny Side Motel",
  "prefix": "SSM",
  "currency": "USD",
  "locale": "en-US",
  "tax": 0.115,
  "img": "../assets/img/",
  "rooms": [
    {
      "id": "king",
      "name": "The Palm King",
      "rate": 189,
      "image": "room-king"
    },
    {
      "id": "twin",
      "name": "Road Trip Twin",
      "rate": 169,
      "image": "room-twin"
    },
    {
      "id": "suite",
      "name": "Sunset Suite",
      "rate": 289,
      "image": "room-suite"
    },
    {
      "id": "studio",
      "name": "Poolside Studio",
      "rate": 149,
      "image": "motel-hero"
    }
  ],
  "offers": [
    {
      "id": "winter",
      "season": "Winter",
      "title": "Desert winter, 35% off",
      "text": "Stay 3 nights or more before Feb 28. Sunny 75°F days, a heated pool and s’mores by the fire pit every night.",
      "perks": [
        "35% off stays of 3+ nights",
        "S’mores kit every evening",
        "Late checkout until 2 pm"
      ],
      "code": "COZY35",
      "discount": 35,
      "minNights": 3,
      "earlyDays": 0,
      "start": "2026-12-01",
      "end": "2027-02-28",
      "image": "motel-hero",
      "priority": 1,
      "alt": "The heated pool at sunset in January"
    },
    {
      "id": "nye",
      "season": "New Year",
      "title": "New Year’s by the pool",
      "text": "Two nights or more, a poolside countdown party and a pancake brunch on Jan 1, with 20% off your room.",
      "perks": [
        "20% off stays of 2+ nights",
        "Poolside countdown party",
        "Pancake brunch on Jan 1"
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
      "title": "Spring early bird: 20% off",
      "text": "Book 30 days ahead for March to May. Wildflower hikes, breakfast burritos and cruiser bikes for downtown.",
      "perks": [
        "20% off when you book 30+ days ahead",
        "Breakfast burritos for two",
        "Free cruiser bikes"
      ],
      "code": "BLOOM20",
      "discount": 20,
      "minNights": 2,
      "earlyDays": 30,
      "start": "2027-03-01",
      "end": "2027-05-31",
      "image": "offer-spring",
      "priority": 1,
      "alt": "Breakfast on a balcony in spring"
    },
    {
      "id": "summer",
      "season": "Summer",
      "title": "Summer: stay 4, pay 3",
      "text": "Pool floats, popsicles and movie nights on the lawn. Stay four nights and the fourth is on us.",
      "perks": [
        "Every 4th night free (25% off 4+ nights)",
        "Pool floats and popsicles on us",
        "Movie nights on the lawn"
      ],
      "code": "SUNNY4",
      "discount": 25,
      "minNights": 4,
      "earlyDays": 0,
      "start": "2027-06-01",
      "end": "2027-08-31",
      "image": "offer-summer",
      "priority": 1,
      "alt": "Pool with flamingo floats"
    }
  ],
  "demo": {
    "id": "SSM-DEMO",
    "last": "Rivera",
    "room": "king",
    "in": "2027-01-08",
    "out": "2027-01-11",
    "guests": 2,
    "total": "$410.93"
  }
};
