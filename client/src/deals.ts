// ===========================================================================
// SPECIAL DEALS — add a new deal in 2 steps:
//   1) Upload the image to  client/public/  (same place as your other images)
//   2) Add one line to the DEALS array below: { img: "/deal-5.jpg", title: "..." }
// Newest deals look best at the top. Images show uncropped (any size works).
// ===========================================================================
export type Deal = {
  img: string;
  title?: string;   // optional caption under the image
};

export const DEALS: Deal[] = [
  { img: "/deal-christmas-2026.jpg", title: "Christmas Specials — Thermage FLX, Ultherapy Prime, Potenza & more" },
  // { img: "/deal-5.jpg", title: "November Specials — limited time" },  (ended)
  // { img: "/deal-6.jpg", title: "Next promotion" },
];

export const BOOKING_URL = "/contact";
