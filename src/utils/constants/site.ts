export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "NUMEO";

export const APP_DOMAIN = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const APP_HOSTNAMES = new Set([
    process.env.NEXT_PUBLIC_SITE_URL || "localhost:3000",
]);
