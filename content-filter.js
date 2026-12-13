/* Site-local optional blocklist hook. */
const GLOBAL_BANNED_MEDIA_IDS = new Set();
if (typeof module !== "undefined") module.exports = GLOBAL_BANNED_MEDIA_IDS;