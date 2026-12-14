// Captains with special treatment, keyed by the SHA-256 of their normalised
// name (see story/profiles.js), so the names themselves aren't in the source.
// Add one with: node scripts/add-profile.js "<name>" spyglass,roast:<id>,badge:<icon>
//
//   spyglass   enemy ships show as a faint shimmer, only on this player's screen
//   roast      the commanders tease this player by name (lines in locales, roasts.<id>)
//   badge      small icon next to the name: crown | anchor | star
export const PROFILES = {};
