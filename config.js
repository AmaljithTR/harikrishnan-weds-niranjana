/* ============================================================
   Edit this file to change anything on the invitation.
   Leave a value empty ("" or null) to hide the part that uses it.
   ============================================================ */
window.INVITE = {
  groom: {
    short: "Harikrishnan",
    full: "A Harikrishnan",
    parents: "Anilkumar G & Manju G Menon",
    sibling: "Devika A Menon",
    address: "Kookampara House, Desom P.O, Aluva 683102",
    photo: "images/groom.jpg"
  },
  bride: {
    short: "Niranjana",
    full: "Niranjana Sreekumar",
    parents: "P G Sreekumar & Manju Sreekumar",
    sibling: "",
    address: "204, Nagarjuna Pearl Bay Apartment, Puthiya Road, Kadavanthra",
    photo: "images/bride.jpg"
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
      desc: "Sacred mantras, blessings and the beginning of a new journey.",
      when: "Sunday, 31 January 2027 · 11:50 AM – 12:30 PM",
      venue: "Open the map link for the venue location",
      mapQuery: "",
      mapLink: "https://share.google/5SLRmVBuXoli7eqce"
    },
    {
      type: "reception",
      tag: "Grand Celebration",
      title: "Reception",
      desc: "An evening of dining, music and celebrating the newlyweds.",
      when: "Tuesday, 2 February 2027 · 7:00 PM onwards",
      venue: "Open the map link for the venue location",
      mapQuery: "",
      mapLink: "https://share.google/4Amd1aJBQCwn1Leq8"
    }
  ],

  travelNotes: [],          // e.g. ["Parking is available at the venue"]

  videoUrl: "",             // YouTube link for the "A Special Glimpse" section
  liveUrl: "",              // live-stream link for the "Watch Live" card
  music: "",                // path to an audio file, e.g. "audio/song.mp3"
  rsvpWhatsApp: "",         // couple's number with country code, no + or spaces, e.g. "919XXXXXXXXX"

  gallery: [
    "images/photo-01.jpg", "images/photo-02.jpg", "images/photo-03.jpg",
    "images/photo-07.jpg", "images/photo-06.jpg", "images/photo-04.jpg",
    "images/photo-05.jpg", "images/photo-08.jpg", "images/photo-09.jpg",
    "images/photo-10.jpg"
  ],
  footerPhoto: "images/photo-07.jpg"
};
