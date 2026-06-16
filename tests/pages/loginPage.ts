import{Page} from "@playwright/test";

export class LoginPage{
    readonly page: Page;
    constructor(page: Page){
        this.page = page;
    } 
async login(){
    await this.page.goto('/practice');
    await this.page.waitForLoadState('domcontentloaded');
}

async buttonClick(){
    await this.page.locator('#card-link-buttons').click();
    await this.page.locator('#btn-goto-home').waitFor();
    await this.page.locator('#btn-goto-home').click();
}

async getButtonSize(){
    const btnprop = await this.page.locator('#btn-size').boundingBox();
    console.log("Height= "+btnprop?.height);
    console.log("Width= "+btnprop?.width);
    console.log("X cordinate= "+btnprop?.x);
    console.log("Y cordinate= "+btnprop?.y);
}
async checkDoubleClick(){
    
        const dblclick = this.page.getByRole('button', {name:'Double Click Me'});
        await dblclick.dblclick();
}

async formFill(){
    await this.page.locator('#card-link-forms').click();
     await this.page.getByText('Form Automation Practice').waitFor();
     await this.page.getByTestId('input-first-name').fill('Jack');
     //await this.page.getByPlaceholder('John').fill('Jack');
     await this.page.getByTestId('input-last-name').fill('smith');
     //await this.page.getByPlaceholder('Doe').fill('Smith');
     await this.page.locator('#email').fill('Jack123@sample.com');
     await this.page.locator('#phone').fill('9032959488');
     await this.page.locator('#dob').fill('1995-05-09');
     await this.page.locator('#gender-female').click();
     await (this.page.getByTestId('select-country').click());
     await this.page.getByRole('option', {name: 'India'}).click();
     await this.page.getByTestId('input-city').fill('Bangalore');
     await this.page.getByTestId('textarea-bio').fill('This is a sample bio');
     await this.page.getByTestId('checkbox-interest-selenium').click();
     await this.page.getByTestId('checkbox-interest-playwright').click();
     await this.page.getByTestId('input-password').fill('Password123');
     await this.page.getByTestId('input-confirm-password').fill('Password123');
     await this.page.locator('#terms').click();
     await this.page.getByTestId('submit-form-btn').click();
     const txtmsg = await this.page.locator('#formSuccessMsg h3').textContent();
        console.log("Form submission message: "+txtmsg);
        if(txtmsg?.includes('Form submitted successfully!')){
            console.log('form submitted successfully');
        }
}

}