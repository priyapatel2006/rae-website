export const RESERVATIONS_EMAIL = "reservations@zhiwaling-rae.com";
export const RESERVE_HREF = `mailto:${RESERVATIONS_EMAIL}`;

/** Destination for pages that are not built yet. Replace as they ship. */
export const PENDING_HREF = "#";

/** Home page sections for now; point these at the pages as they are built. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Punakha", href: "/#punakha" },
  { label: "The Hotel", href: "/#hotel" },
  { label: "Stay", href: "/#stay" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Dining", href: "/#dining" },
  { label: "Wellness", href: PENDING_HREF },
  { label: "Journey", href: "/#journey" },
];
