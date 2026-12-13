/* The admin panel lives under a private, unlinked path so customers only ever see the landing page.
   To change it: rename the `app/hq-1405` folder and replace "/hq-1405" across src/. */
export const ADMIN_BASE = "/hq-1405";
export const adminPath = (p = "/dashboard") => `${ADMIN_BASE}${p}`;
