import { test, expect } from '../src/helpers/fixtures/azfixture';
//import {Login} from '../src/pages/HwLogIn.page';
//import {Create} from '../src/pages/HwCreateArticl';
//import {Search} from '../src/pages/HwSearchArt';
//import { ActionArt } from '../src/pages/HwActionWithArt';


    
test.describe('Объединил предусловие + тест  Добавление комментария + постусловие', () => {

//Предусловие с созданием статьи
    test.beforeEach(async ({ app }) => {

    //const loginPage = new Login (page);
    //const createart = new Create (page);

    await app.loginPage.open();
    await app.createart.creatart();
         
  });

      //Постусловие удаление статьи после теста 
test.afterEach(async ({ app }) => {

    
    //const searchmyart = new Search (page);
    //const deletemyart = new ActionArt (page);

    await app.searchmyart.mypclick(); 
    await app.deletemyart.del();      
  });

test('Добавление комментария', async ({ app }) => {

//const addcom = new ActionArt (page);


await app.addcom.addnewcom();
await expect(app.addcom.checkaddnewcom()).toContainText('Мой комментарий');
});

});