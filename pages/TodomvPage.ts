import {Page,Locator, expect} from '@playwright/test'


export class TodomvPage{
    readonly page:Page;
    readonly mvcInput: Locator;
    readonly mvcTodoItem: Locator;

        constructor(page:Page){
            this.page= page;
            this.mvcInput = page.getByPlaceholder('What needs to be done?');
            this.mvcTodoItem = page.getByTestId('todo-item');

        }

        async navigateTo(url:string){
               await this.page.goto(url,{waitUntil:'domcontentloaded'}) ;
        }

        async addItems(items:string[]){
            for(const itemstoAdd of items){
                await this.mvcInput.fill(itemstoAdd);
                await this.mvcInput.press('Enter');                
            }
        }

        async verifyItems(items:string[]){
            const itemsAdded = await this.mvcTodoItem.allTextContents();
            expect(itemsAdded.sort).toEqual(items.sort)
            
        }


}

