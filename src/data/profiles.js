// Captains with special treatment, keyed by the SHA-256 of their normalised
// name (see story/profiles.js), so the names themselves aren't in the source.
// Add one with:  node scripts/add-profile.js "<name>" spyglass roast:<id> badge:<icon>
//
//   spyglass   enemy ships show as a faint shimmer, only on this player's screen
//   roast      the commanders tease this player by name (locales: roasts.<id>)
//   badge      small icon next to the name: crown | anchor | star
export const PROFILES = {
  '3a0376ecbf52163c46feade6c142d981649f2a4350d4d3486d6e8cf5eaf0c537': { roast: 'fadime' },
  'f6bf38ab32da8eaddf22c0f3a2d9464cec918b0941d6107e8ec603e5756003a4': { spyglass: true },
};
