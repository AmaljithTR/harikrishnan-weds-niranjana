/* ============================================================
   Edit this file to change anything on the invitation.
   Leave a value empty ("" or null) to hide the part that uses it.
   ============================================================ */
window.INVITE = {
  groom: {
    short: "Harikrishnan",
    full: "A Harikrishnan",
    parents: "Anilkumar G & Manju G Menon",
    address: "Kookampara House, Desom P.O, Aluva 683102",
    photo: "images/groom.jpg"
  },
  bride: {
    short: "Niranjana",
    full: "Niranjana Sreekumar",
    parents: "P G Sreekumar & Manju Sreekumar",
    address: "204, Nagarjuna Pearl Bay Apartment, Puthiya Road, Kadavanthra",
    photo: "images/bride.jpg"
  },

  /* "Sharing the happiness" block, shown under the couple cards */
  sharing: {
    label: "Sharing the happiness",
    lead: "With Love",
    names: ["Devika A Menon"]
  },

  hashtag: "#HarikrishnanNiranjanaWedding",

  /* Main wedding date & time, with the +05:30 India offset.
     Example: "2027-02-14T10:30:00+05:30"
     While this is null, the countdown, hero date and "Add to Calendar" are hidden. */
  weddingDate: "2027-01-31T11:50:00+05:30",
  weddingEnd: "2027-01-31T12:30:00+05:30",
  dateLabel: "Sunday, January 31, 2027 · 11:50 AM",            // shown in the hero pill, e.g. "Sunday, February 14, 2027 · 10:30 AM"
  footerDate: "January 31, 2027",           // shown at the bottom, e.g. "February 14, 2027"

  /* Schedule cards. Add or remove as many as you like.
     type: "ceremony" | "reception" | "celebration"  (picks the icon)
     mapQuery: venue name/address for an embedded map + directions (optional)
     mapLink: a Google Maps share link, used for the Get Directions button */
  events: [
    {
      type: "ceremony",
      tag: "Sacred Vows",
      title: "Wedding Ceremony",
      desc: "Sacred mantras, blessings and the beginning of a new journey together.",
      start: "2027-01-31T11:50:00+05:30",   // used for the date block
      timeLabel: "11:50 AM – 12:30 PM",
      venueName: "Bolgatty Event Centre",
      venue: "Goshree Vallarpadam Brg, Near Lulu International Convention Center, Bolgatty, Ernakulam, Keralam 682504",
      mapQuery: "Bolgatty Event Centre, X7P8+26G, Goshree Vallarpadam Brg, Near Lulu International Convention Center, Bolgatty, Ernakulam, Keralam 682504",
      mapLatLng: [9.9850625, 76.265578125],   // decoded from plus code X7P8+26G
      mapLink: "https://maps.app.goo.gl/f17Luz1RZiSKumf29"
    }
  ],

  travelNotes: [],          // e.g. ["Parking is available at the venue"]

  videoUrl: "",             // YouTube link for the "A Special Glimpse" section
  liveUrl: "",              // live-stream link for the "Watch Live" card
  music: "audio/music.mp3",                // path to an audio file, e.g. "audio/song.mp3"

  /* "Get in touch" card */
  contact: { name: "Anilkumar G", phone: "+919446493573", whatsapp: "919446493573", display: "+91 94464 93573" },

  /* Wishes & Blessings. Paste the Google Apps Script web app URL (ends in /exec) here
     to save wishes in your Google Sheet and show them on the page.
     While it is empty, "Send Wishes" opens WhatsApp to the number below instead. */
  wishesEndpoint: "https://script.google.com/macros/s/AKfycbwL0rzssURYyButpCvTjWlMeNA5y9c69Nypq2R1FEpAP4YmGtIQacmvoB7Y3aFqZQo_/exec",
  wishesWhatsapp: "919446493573",

  gallery: [
    "images/photo-01.jpg", "images/photo-02.jpg", "images/photo-03.jpg",
    "images/photo-07.jpg", "images/photo-06.jpg", "images/photo-04.jpg",
    "images/photo-05.jpg", "images/photo-08.jpg", "images/photo-09.jpg",
    "images/photo-10.jpg"
  ],
  footerPhoto: "images/photo-07.jpg"
};
