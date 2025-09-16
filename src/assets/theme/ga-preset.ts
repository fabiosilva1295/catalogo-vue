//mypreset.ts
import { definePreset, palette } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const appPreset = definePreset(Aura, {
    semantic: {
        primary: palette('{blue}'),
    } 
});

export default appPreset;