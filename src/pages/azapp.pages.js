import { Login } from "./HwLogIn.page";
import { YourFeedPage } from './yourfeed.page';
import {Search} from './HwSearchArt'
import {ExpSearch} from './HwExpectSearch'
import {Create} from './HwCreateArticl';
import {CheckCreateNA} from './HwExpCreateNeArt';
import { ActionArt } from './HwActionWithArt';
import {Add} from './HwAddFavorite';
import {ExpAddFav} from './HwExpectAddFavorite';

export class myApp {
    constructor(page) {
        this.page = page;
        this.loginPage = new Login (page);
        this.yourfeed = new YourFeedPage (page);
        this.searchmyart = new Search (page);
        this.expects = new ExpSearch (page);
        this.createart = new Create (page);
        this.checkart = new CheckCreateNA (page);
        this.deletemyart = new ActionArt (page);
        this.actionWArt = new ActionArt (page);
        this.addcom = new ActionArt (page);
        this.comment = new ActionArt (page);
        this.dellcomm = new ActionArt (page);
        this.favorite = new Add (page);
        this.checkaddfavorite = new ExpAddFav (page);

    }
}