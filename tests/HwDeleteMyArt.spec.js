import { test, expect } from '../src/helpers/fixtures/azfixture';
//import {Login} from '../src/pages/HwLogIn.page';
//import {Search} from '../src/pages/HwSearchArt';
//import { ActionArt } from '../src/pages/HwActionWithArt';
//import {Create} from '../src/pages/HwCreateArticl';



// Предусловие с созданием статьи
test.beforeEach(async ({ app }) => {
    //const loginPage = new Login (page);
    //const createart = new Create (page);
    
    
    // Авторизуюсь и создаю статью
    await app.loginPage.open();
    await app.createart.creatart();
    
  });

test('Удаление ранее созданной статьи', async ({ app }) => {


//const searchmyart = new Search (page);
//const actionWArt = new ActionArt (page);

await app.searchmyart.mypclick();
await app.actionWArt.del();
await expect(app.actionWArt.checkdell()).toHaveText('Articles not available.');

});