/**
 * Ubuntu and the Public Good — module content, by route.
 *
 * Each module lives in its own file (ubuntu-module-N-content.js). All four
 * modules are written; every registry entry stays unpublished until the
 * course owner authorises release. Server-side only.
 */
import { UBUNTU_MODULE_1 } from './ubuntu-module-1-content.js';
import { UBUNTU_MODULE_2 } from './ubuntu-module-2-content.js';
import { UBUNTU_MODULE_3 } from './ubuntu-module-3-content.js';
import { UBUNTU_MODULE_4 } from './ubuntu-module-4-content.js';

export const UBUNTU_CURRICULUM = {
  'module-1': UBUNTU_MODULE_1,
  'module-2': UBUNTU_MODULE_2,
  'module-3': UBUNTU_MODULE_3,
  'module-4': UBUNTU_MODULE_4,
};
