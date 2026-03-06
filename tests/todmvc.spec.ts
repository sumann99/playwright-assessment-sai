import { test, expect } from '@playwright/test'
import { TodomvPage } from '../pages/TodomvPage';


const URL = "/todomvc/#/";
const MVC_DATA_ITEMS = ['java' , 'python'];

test.describe('todo mvc tests', () => {
    let todomvcPage: TodomvPage;

    test.beforeEach(async ({ page }) => {
        todomvcPage = new TodomvPage(page);
        todomvcPage.navigateTo(URL);
    });

    
    test('add items and mark one as completed',async () => {        
        await todomvcPage.navigateTo(URL);
        await todomvcPage.addItems(MVC_DATA_ITEMS); // items added
        await todomvc


    });








}); 