import {EX as O} from './orig.js';import {GEN} from './gen.js';import {OVR} from './lib2.js';
const N={};for(const k in O){const v=OVR[O[k].name];N[k]=v?{...v,primary:O[k].primary,secondary:O[k].secondary}:O[k]}
export const EX={...N,...GEN};
