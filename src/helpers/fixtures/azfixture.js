import { test as base } from '@playwright/test';
import { myApp } from '../../pages/azapp.pages';


export const test =  base.extend({
    app: async ({page}, use) => {
        const app = new myApp(page);
        await use(app);
    },

});
export {expect} from '@playwright/test';