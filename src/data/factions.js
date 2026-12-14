// Proper names of the ships. They stay the same in every language; ship
// types and their meanings are translated in the locale files.
import { t } from '../i18n/i18n.js';

const SHIP_NAMES = {
  blue: {
    flagship: 'Burc-u Zafer',
    heavy: 'Peleng-i Derya',
    galley: 'Şehbaz-ı Bahrî',
    galliot: 'Ejder-i Bahrî',
    light: 'Nusret',
  },
  red: {
    flagship: 'San Mateo',
    heavy: 'La Real',
    galley: 'Capitana',
    galliot: 'Santiago',
    light: 'Rayo',
  },
};

export const shipName = (side, slot) => SHIP_NAMES[side][slot];

/** "Burc-u Zafer" plus its type, e.g. for toasts and screen readers. */
export const shipTitle = (side, slot) => `${SHIP_NAMES[side][slot]} (${t(`ships.${side}.${slot}.type`)})`;

export const commanderShort = (side) => t(`sides.${side}.short`);
