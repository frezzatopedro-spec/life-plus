import {GEN,missing,errs} from './lib2.js';
export const FILES=['g_bracos','g_peito','g_ombros','g_costas','g_abdomen','g_pernas','g_along','g_ajustes'];for(const f of FILES)await import('./'+f+'.js');if(errs.length)console.error('ERRS '+errs.join(' ; '));
export {GEN,missing};
