/* =========================================================================
   THE WOODBRIDGE CLUB — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "The Woodbridge Club",
    shortName: "W",
    tagline: "A Family Summer Club",
  },

  contact: {
    venueName: "The Woodbridge Club",
    address: "10 Milhaven Road, Woodbridge, CT 06525",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Woodbridge+Club+Woodbridge+CT",
    phone: "203-397-2582",
    phoneHref: "tel:+12033972582",
    email: "office@thewoodbridgeclub.org",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.woodbridge-club.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@thewoodbridgeclub.org",
        subject: "Book a Court",
        body: "Hi The Woodbridge Club,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    pickleball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.woodbridge-club.example/schedule",
      title: "Pickleball Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@thewoodbridgeclub.org",
        subject: "Pickleball Play",
        body: "Hi,\n\nI'd like to register for Pickleball Play.\n\nThank you!",
      },
    },

    swim: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.woodbridge-club.example/schedule",
      title: "Swim Programs",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@thewoodbridgeclub.org",
        subject: "Swim Programs",
        body: "Hi,\n\nI'd like to register for Swim Programs.\n\nThank you!",
      },
    },

    dive: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.woodbridge-club.example/schedule",
      title: "Team Info",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@thewoodbridgeclub.org",
        subject: "Team Info",
        body: "Hi,\n\nI'd like to register for Team Info.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.woodbridge-club.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@thewoodbridgeclub.org",
        subject: "Come See the Club",
        body: "Hi The Woodbridge Club,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
