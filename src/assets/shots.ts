import inicio from './screens/telefono-01-inicio.png';
import apps from './screens/telefono-02-apps.png';
import juegos from './screens/telefono-03-juegos.png';
import calendario from './screens/telefono-04-calendario.png';
import radio from './screens/telefono-05-radio.png';

/** The Play Store screenshots (Spanish UI, made-up family). */
export const SHOTS = { inicio, apps, juegos, calendario, radio };
export type Shot = keyof typeof SHOTS;
