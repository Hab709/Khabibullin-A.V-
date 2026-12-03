import { test, expect } from '../src/helpers/fixtures/azfixture';

//import {Login} from '../src/pages/HwLogIn.page';
//import { YourFeedPage } from '../src/pages/yourfeed.page';
//import {Create} from '../src/pages/HwCreateArticl';
//import {CheckCreateNA} from '../src/pages/HwExpCreateNeArt';
//import {Search} from '../src/pages/HwSearchArt';
//import { ActionArt } from '../src/pages/HwActionWithArt';

    
test.describe('Создание статьи.Объединил тест и постусловие в один блок', () => {
      //Постусловие для удаления статьи после её создания 
test.afterEach(async ({ app }) => {

    //const searchmyart = new Search (page);
    //const deletemyart = new ActionArt (page);

    await app.searchmyart.mypclick(); 
    await app.deletemyart.del();      
  });

test('Создание статьи', async ({ app }) => {

//const loginPage = new Login (page);
//const yourfeed = new YourFeedPage (page);
//const createart = new Create (page);
//const checkart = new CheckCreateNA (page);


await app.loginPage.open();
await expect(app.yourfeed.getProfileName()).toContainText('Aza@mail.ru');
await app.createart.creatart();
await expect(app.checkart.checkcrnewart()).toContainText('Azat Article');

});

});
