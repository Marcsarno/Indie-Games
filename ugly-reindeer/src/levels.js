// The five gags. Santa is stuck inside every one of them.
import { buildModel as reindeer } from './reindeer.js';
import * as fruitcake from './models/fruitcake.js';
import * as snowman from './models/snowman.js';
import * as cattree from './models/cattree.js';
import * as chimney from './models/chimney.js';
// tells: cube part -> [share gone, line]. small: chatter for quiet moments ('s_' ones only once Santa is showing).
export const LEVELS = [
  { id: 'r', seed: 7, peaks: [[.13, 8]], pic: 'reindeer', name: 'The Ugly Reindeer', meter: 'Ugliness left', build: reindeer, hex: {}, small: ['r_rudolph', 's_sleigh', 'r_hr', 's_cocoa', 's_knock'],
    tells: { antler: [.35, 'r_antler'], nose: [.5, 'r_nose'], teeth: [.6, 'r_teeth'], eyes: [.6, 'r_eyes'], sweater: [.45, 'r_sweater'], ears: [.5, 'r_ears'], zipper: [.12, 'r_zipper'], body: [.6, 'r_legs'] },
    out: ['It was Santa the whole time', 'No reindeer were harmed. That was a costume.'], lost: ['The reindeer wins', 'Your tray is full and nothing fits. He is being insufferable about it.'] },
  { id: 'f', move: 'grump', seed: 1, peaks: [[.26, 9]], pic: 'fruitcake', name: 'The Fruitcake From 1987', meter: 'Fruitcake left', build: fruitcake.build, hex: fruitcake.HEXES, small: ['f_linda', 's_crumbs', 'f_fork'],
    tells: { icing: [.35, 'f_icing'], fruit: [.45, 'f_fruit'], teeth: [.5, 'f_teeth'], label: [.3, 'f_label'], cherry: [.4, 'f_candle'] },
    out: ['He only went in for one slice', 'He has been in there since 1987.'], lost: ['The fruitcake wins', 'It has outlasted everybody. It will outlast you too.'] },
  { id: 'w', move: 'sway', tissue: 3, seed: 4, peaks: [[.22, 3]], pic: 'snowman', name: 'Snowman, Medium Rare', meter: 'Chill left', build: snowman.build, hex: snowman.HEXES, small: ['w_bath', 's_towel', 'w_neighbour'],
    tells: { nose: [.4, 'w_nose'], shades: [.4, 'w_shades'], drink: [.4, 'w_drink'], hat: [.5, 'w_hat'], tub: [.35, 'w_tub'], duck: [.5, 'w_duck'] },
    out: ['Santa booked the tub for two', 'Nobody told him about the snowman.'], lost: ['The snowman stays chill', 'Your tray is full. He is not even stressed, bro.'] },
  { id: 'c', move: 'smug', seed: 15, peaks: [[.25, 4]], pic: 'cattree', name: 'The Cat Got There First', meter: 'Smugness left', build: cattree.build, hex: cattree.HEXES, small: ['c_box', 's_tuna', 'c_plug'],
    tells: { balls: [.35, 'c_balls'], star: [.4, 'c_star'], tail: [.4, 'c_tail'], eyes: [.5, 'c_eyes'], whiskers: [.4, 'c_whiskers'], paws: [.4, 'c_paws'] },
    out: ['Santa was hiding from the cat', 'He came to drop off one present. That was Tuesday.'], lost: ['The cat wins', 'Your tray is full. The cat already knew that.'] },
  { id: 'h', move: 'stuck', seed: 17, peaks: [[.29, 4]], pic: 'chimney', name: 'Somebody Is Stuck', meter: 'Chimney left', build: chimney.build, hex: chimney.HEXES, santa: true, small: ['h_door', 'h_cookies', 'h_bird'],
    tells: { boots: [.3, 'h_boots'], legs: [.3, 'h_legs'], snow: [.4, 'h_snow'], sign: [.5, 'h_sign'], sack: [.4, 'h_sack'], wreath: [.5, 'h_wreath'] },
    out: ['Then whose legs were those?', 'Merry Christmas from the Ugly Christmas Cube Attack.'], lost: ['The chimney wins', 'Your tray is full, and so is the chimney.'] }
];
