import { test, expect } from '../src/helpers/fixtures/azfixture';
//import {Login} from '../src/pages/HwLogIn.page';
//import {Create} from '../src/pages/HwCreateArticl';
//import {Search} from '../src/pages/HwSearchArt';
//import { ActionArt } from '../src/pages/HwActionWithArt';

    
test.describe('Объединил предусловие + тест  Удаление  комментария + постусловие', () => {

//Предусловие с созданием статьи
    test.beforeEach(async ({ app }) => {

    //const loginPage = new Login (page);
    //const createart = new Create (page);
    //const comment = new ActionArt (page);
    

    await app.loginPage.open();
    await app.createart.creatart();
    await app.comment.addnewcom();     
  });

      //Постусловие удаление статьи после теста 
test.afterEach(async ({ app }) => {

    
    //const searchmyart = new Search (page);
    //const deletemyart = new ActionArt (page);

    await app.searchmyart.mypclick(); 
    await app.deletemyart.del();      
  });

test('Удаление  комментария', async ({ app }) => {


    //const dellcomm = new ActionArt (page);
  
await app.dellcomm.delletecom();
await expect(app.dellcomm.checkdelcom()).not.toBeVisible();
});

});