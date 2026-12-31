import { withBase } from "./with-base";

export const RESERVATIONS_EMAIL = "reservations@zhiwaling-rae.com";
export const RESERVE_HREF = `mailto:${RESERVATIONS_EMAIL}`;

/** Destination for pages that are not built yet. Replace as they ship. */
export const PENDING_HREF = "#";

/** Home page sections for now; point these at the pages as they are built. */
export const NAV_LINKS = [
  { label: "Home", href: withBase("/") },
  { label: "Punakha", href: withBase("/#punakha") },
  { label: "The Hotel", href: withBase("/#hotel") },
  { label: "Stay", href: withBase("/#stay") },
  { label: "Experiences", href: withBase("/#experiences") },
  { label: "Dining", href: withBase("/#dining") },
  { label: "Wellness", href: PENDING_HREF },
  { label: "Journey", href: withBase("/#journey") },
];
