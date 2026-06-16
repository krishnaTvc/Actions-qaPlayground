import{test, expect} from "@playwright/test";
import {LoginPage} from "../pages/loginPage";

test('verify login functionality', async ({ page }) => {
    const lp = new LoginPage(page);
    await lp.login();
    await expect(page).toHaveURL(/.*practice/);
    await expect(page.locator('#practice-elements-heading')).toHaveText('Practice Elements');
});

test('verify button click functionality', async ({ page }) => {
    const lp = new LoginPage(page);
    await lp.login();
    await lp.buttonClick();
    await expect(page).toHaveURL('https://qaplayground.com/');
    await page.goBack();
    await expect(page.locator('#btn-disabled')).toBeDisabled();
    await page.locator('#btn-click-hold').click({delay: 1500});
    await expect(page.locator('#btn-click-hold')).toHaveText('Hold Complete!');
    //const dblclick = page.getByRole('button', {name:'Double Click Me'});
    //await dblclick.dblclick();
    lp.checkDoubleClick();
    const msgarea = page.locator('#btn-action-result');
    await expect(msgarea).toHaveText('You Double-clicked on button!');
    await page.getByRole('button', {name:'Right Click Me'}).click({button: 'right'});
    await expect(msgarea).toHaveText('You Right-clicked on button!');
});

test('verify form fill functionality', async ({ page }) => {
    const lp = new LoginPage(page);
    await lp.login();
    await lp.formFill();
    await expect(page.locator('#formSuccessMsg h3'))
  .toHaveText('Form Submitted Successfully!');
})

test('verify table functionality', async ({ page }) => {
    const lp = new LoginPage(page); 
    await lp.login();
    await page.locator('#card-link-data-table').click();
     await page.getByText('Data Table Automation Practice').waitFor();
   const headers =  page.locator('#books-table thead tr th');
    console.log("Table Headers: "+headers);
    await expect(headers).toHaveText(['Sr No.',
  'Book Name',
  'Book Genre',
  'Book Author',
  'Book ISBN',
  'Book Published']);
  await expect(headers).toHaveCount(6);
  const data =  await page.locator('#books-table tbody tr').nth(3).locator('td').nth(3).textContent();
  console.log("Author of 4th book is: "+data);
  await page.pause();
  const bookrow=  page.locator('#books-table tbody tr').filter({hasText: '2'});
  console.log("Book row: "+bookrow);
  console.log(await bookrow.locator('td').nth(1).innerText());
  console.log(await bookrow.locator('td').nth(2).innerText());
 expect(await bookrow.locator('td').nth(0).innerText()).toBe('2');
});

test('verify alert functionality', async ({ page }) => {
    const lp = new LoginPage(page); 
    await lp.login();
    await page.locator('#card-link-alerts-dialogs').click();
     await page.getByText('Alerts & Dialogs Automation Practice').waitFor();
    page.on('dialog', async dialog => {
     console.log('Dialog type: ${dialog.type()}, message: ${dialog.message()}');
     // console.log(`Dialog type: ${dialog.type()}, message: ${dialog.message()}`);

     if(dialog.type() === 'alert'){
      await dialog.accept();
     }else if(dialog.type() === 'confirm'){
       await dialog.dismiss();
     } else if(dialog.type() === 'prompt'){
       await dialog.accept('playwright testing');
     }
     });

     
  // Trigger each dialog
  await page.click('#btn-simple-alert');   // normal alert
  await page.click('#btn-confirm-alert'); // confirm modal
  await page.click('#btn-prompt-alert');  // prompt modal

  //TOAST alert
  await page.getByTestId('btn-toast-alert').click();
  const toast = page.locator('[data-title]');
  console.log("Toast message: "+ await toast.textContent());
  await expect(toast).toHaveText('This is simple toast.');

  await page.getByTestId('btn-modal-alert').click();
  await page.getByRole('heading', { name: 'Modern Alert' }).waitFor();
  await expect(page.getByRole('heading', { name: 'Modern Alert' })).toHaveText('Modern Alert');
  console.log("Modal message: "+ await page.locator('#btn-modal-confirm').textContent());
  await expect(page.locator('#btn-modal-confirm')).toHaveText('Sometime');
  await page.click('#btn-modal-confirm');


    });

    test('verify dorpdown functionality', async ({page}) =>{
       const lp = new LoginPage(page); 
    await lp.login();
    await page.locator('#card-link-dropdowns').click();
    await page.getByText('Dropdown Automation Practice').waitFor();
    await page.getByTestId('dropdown-fruit').click();
    await page.pause();
    await page.getByTestId('dropdown-fruit').selectOption('Apple');
    await expect(page.getByTestId('result-fruit')).toHaveValue('Apple');
    await page.getByTestId('dropdown-country').selectOption({index:1});
    await expect(page.getByTestId('result-country')).toHaveValue('India');
    const options =  await page.getByTestId('dropdown-language').allTextContents();
    console.log("Languages:" + options);
    const lastoption = options[options.length-1];
    await page.getByTestId('dropdown-language').selectOption({label: lastoption});
    await expect(page.getByTestId('result-language')).toContainText(' Options: Python, Java, JavaScript');
    await page.getByTestId('dropdown-heroes').selectOption([{label: "Batman"},{label:"Aquaman"}]);
    const valcnt = await page.getByTestId('result-heroes').count();
    console.log("count =" + valcnt);

    });

    test('verify links functionality', async ({page}) =>{
        const lp = new LoginPage(page);
        await lp.login();
        await page.click('#practice-card-links');
        await page.getByText('Links Automation Practice').waitFor();
        const newtab = await Promise.all([
          page.context().waitForEvent('page'),
          page.click('#link-external-course')
        ]);
        await newtab[0].waitForLoadState('domcontentloaded');
        //await expect(newtab[0]).toHaveURL('/https://www.udemy.com/');
        const url = newtab[0].url();
        console.log("URL: "+url);
        expect(url).toContain('udemy.com');
        newtab[0].close();

        await page.bringToFront();
        await page.goto('practice/links');

        //Broken link
        await expect(page.getByTestId('link-broken-empty')).toHaveAttribute('href', '');
        const btnName = await page.locator('a#link-btn-home button').textContent();
        expect(btnName).toEqual('Home Button');

        await page.getByText('Create User (201)').click();
        await expect(page.locator('#api-status-result')).toContainText('201 · Created');

    })

    test('verify dyanamic alerts functionality', async ({page}) =>{ 

      const lp = new LoginPage(page);
      lp.login();
      //await page.pause();
      await page.click('#card-link-dynamic-waits');
      await page.getByText('Dynamic Waits Automation Practice').waitFor();
      await page.getByRole('button', {name:'Trigger Delayed Alert'}).click();
      const dialog = await page.waitForEvent('dialog',{timeout:4000});
      expect(dialog.message()).toContain('Appreciate you waiting!');
      await dialog.accept();

      await page.click('#btn-show-element');
      await expect(page.locator('#delayed-element')).toBeVisible({timeout:5000});
      await expect(page.locator('#delayed-element')).toHaveText('Element is now visible!');

      await page.click('#btn-activate-trigger');
      await expect(page.locator('#btn-enable-after-delay')).toBeEnabled({timeout:5000});
      await expect(page.locator('#btn-enable-after-delay')).toHaveText('Now Clickable!');

      await page.click('#btn-start-spinner');
      await expect(page.locator('#spinner-done')).toBeVisible({timeout:5000});
      await expect(page.locator('#spinner-done')).toHaveText('Done! Spinner gone.');



    });

    test('MultiSelect functionality verification', async({page})=>{
      const lp = new LoginPage(page);
      lp.login();
      await page.click('#card-link-multi-select');
      await page.getByText('Multi-Select Automation Practice').waitFor();
      await page.locator('#fruitMultiSelect').selectOption(['Apple','Banana','Grapes']);
      const options = await page.locator('#fruitSelectedOutput').textContent();
      const fruits = ['apple', 'Banana', 'Grapes'];
      for(let fr of fruits){
        expect(options?.toLowerCase()).toContain(fr.toLowerCase());
      }

      await page.evaluate(() => {
        const dropdown = document.querySelector('#skillsMultiSelect');
        const option = dropdown?.querySelector('option[value="Playwright"]') as HTMLOptionElement;
        if (option) option.selected = false;
      })
      await expect(page.locator('#skillsSelectedOutput')).not.toContainText('Playwright');
      const multiselect = ['react','angular'];
      const m =  page.locator('#techCheckboxGroup')
      for(let tech of multiselect){
        await m.getByLabel(tech).check();
      }
      for(let i=0; i<multiselect.length; i++){
      const regex = new RegExp(multiselect[i], 'i'); // 'i' = ignore case
       await expect(page.locator('#techSelectedOutput')).toContainText(regex);
      }

      const chkboxes = ['automation','selenium','jest'];
      const multicheck = page.locator('#tagSelectedArea');
      const tagoptions = page.locator('#tagOptions');
      for(let chk of chkboxes){
        //await multicheck.getByLabel(chk).click();
        await tagoptions.getByRole('button', {name:chk}).click();
      }
      //console.log("selected values: "+ await page.locator('#tagSelectedArea').textContent());
      //await expect(page.locator('#tagSelectedArea')).toContainText(chkboxes);
      const cntText = await page.locator('#tagCountOutput').textContent();
      console.log("count: "+cntText);
      const cnt = Number(cntText?.split(':')[1].trim());
      expect(cnt).toBe(chkboxes.length);

    })
