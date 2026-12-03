import { test, expect } from '../src/helpers/fixtures/azfixture'
//import {Login} from '../src/pages/HwLogIn.page'
//import { YourFeedPage } from '../src/pages/yourfeed.page';

test('Авторизация под своей учеткой ', async ({ app }) => {

//const loginPage = new Login (page);
//const yourfeed = new YourFeedPage (page);



await app.loginPage.open();
await expect(app.yourfeed.getProfileName()).toContainText('Aza@mail.ru');


});