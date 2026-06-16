# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> verify dorpdown functionality
- Location: tests\specs\login.spec.ts:101:9

# Error details

```
Error: locator.selectOption: Error: Element is not a <select> element
Call log:
  - waiting for getByTestId('dropdown-fruit')
    - locator resolved to <button dir="ltr" type="button" role="combobox" data-state="open" data-placeholder="" id="dropdown-fruit" aria-expanded="true" aria-autocomplete="none" aria-controls="radix-_r_3_" aria-label="Fruit dropdown" data-testid="dropdown-fruit" class="flex h-9 items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed…>…</button>
  - attempting select option action
    - waiting for element to be visible and enabled

```

# Page snapshot

```yaml
- generic:
  - link:
    - /url: "#main-content"
    - text: Skip to content
  - banner:
    - navigation:
      - link:
        - /url: /
        - generic:
          - img
          - generic: QA PlayGround
      - navigation:
        - link:
          - /url: /
          - text: Home
        - link:
          - /url: /study-tracker/dashboard
          - text: Study Tracker
        - link:
          - /url: /bank
          - text: Bank Demo
        - link:
          - /url: /practice
          - text: Practice
        - link:
          - /url: /qa-tools
          - text: QA Tools
        - link:
          - /url: /blog
          - text: Blog
        - generic:
          - button:
            - img
            - generic: Toggle theme
          - link:
            - /url: /login
            - text: Login
  - main:
    - generic:
      - generic:
        - generic:
          - generic:
            - navigation:
              - link:
                - /url: /
                - text: Home
              - img
              - link:
                - /url: /practice
                - text: Practice
              - img
              - generic: How to Handle Dropdowns using Select Class in Selenium and Playwright
            - generic:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - img
                      - text: Beginner
                    - generic:
                      - img
                      - text: 12 min
                    - generic:
                      - img
                      - text: 4 scenarios
                  - heading [level=1]: Dropdown Automation Practice
                  - paragraph: Master dropdown interactions in Selenium & Playwright — select by visible text, select by value, retrieve all options, and handle multi-select elements.
                - generic:
                  - region:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic:
                              - generic: "Scenario 1: Select by Visible Text"
                              - img
                            - paragraph: Select “Apple” from the fruit dropdown using visible text.
                            - combobox [expanded]:
                              - generic: Select Fruit
                              - img
                          - separator
                          - generic:
                            - generic:
                              - generic: "Scenario 2: Select by Value Attribute"
                              - img
                            - paragraph:
                              - text: Select “India” using its
                              - code: value
                              - text: attribute, not visible text.
                            - combobox:
                              - generic: Select Country
                              - img
                          - separator
                          - generic:
                            - generic:
                              - generic: "Scenario 3: Select Last Option & Get All Options"
                              - img
                            - paragraph: Select the last programming language, then retrieve all available options.
                            - combobox:
                              - generic: Select Language
                              - img
                          - separator
                          - generic:
                            - generic:
                              - generic: "Scenario 4: Multi-Select (CTRL + Click)"
                              - img
                            - paragraph: Hold Ctrl and click to select multiple superheroes.
                            - listbox:
                              - option: Ant-Man
                              - option: Aquaman
                              - option: The Avengers
                              - option: Batman
                  - generic:
                    - generic:
                      - generic:
                        - paragraph: What You'll Learn
                        - img
                      - generic:
                        - generic:
                          - button: Selenium (Java)
                          - button: Playwright (JS/PY)
                        - generic:
                          - paragraph: Selenium (Java)
                          - list:
                            - listitem:
                              - generic: Select.selectByVisibleText()
                            - listitem:
                              - generic: Select.selectByValue()
                            - listitem:
                              - generic: Select.getOptions()
                            - listitem:
                              - generic: Select.getAllSelectedOptions()
                            - listitem:
                              - generic: Select.deselectAll()
                      - generic:
                        - img
                        - generic: Tutorial video coming soon
                    - generic:
                      - paragraph: Up Next
                      - link:
                        - /url: /practice/data-table
                        - generic:
                          - img
                        - generic:
                          - paragraph: Data Table
                          - paragraph: Practice reading, sorting, and filtering table data
                        - img
                - generic:
                  - heading [level=2]: Test Cases
                  - generic:
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC01: Select 'Apple' from fruit dropdown by visible text"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC02: Select 'India' from country dropdown by value attribute"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC03: Verify selected value is displayed after selection"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC04: Get all available options from the programming language dropdown"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC05: Select the last option from the programming language dropdown"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC06: Multi-select: select multiple superheroes using CTRL+click"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC07: Multi-select: deselect a previously selected option"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC08: Verify default placeholder text before any selection"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC09: Verify a dropdown is enabled and interactable"
                          - img
                    - generic:
                      - heading [level=3]:
                        - button:
                          - generic: "TC10: Verify the total count of options in the country dropdown"
                          - img
            - article:
              - generic:
                - heading [level=2]: Introduction
                - paragraph:
                  - text: HTML
                  - code: "`<select>`"
                  - text: "dropdowns are handled differently across frameworks:"
                - list:
                  - listitem:
                    - strong: Selenium
                    - text: provides a dedicated
                    - code: "`Select`"
                    - text: helper class
                  - listitem:
                    - strong: Playwright
                    - text: uses
                    - code: "`selectOption()`"
                    - text: with flexible matchers
                  - listitem:
                    - text: Both support
                    - strong: single-select
                    - text: and
                    - strong: multi-select
                    - text: dropdowns
                - paragraph: "Common scenarios:"
                - list:
                  - listitem: Select by visible text
                  - listitem: Select by index
                  - listitem: Select by value attribute
                  - listitem: Get all available options
                  - listitem: Get the currently selected option
                  - listitem: Multi-select
                - heading [level=2]: Key Methods Summary
                - table:
                  - rowgroup:
                    - row:
                      - columnheader: Action
                      - columnheader: Selenium (Java)
                      - columnheader: Playwright (JS)
                      - columnheader: Playwright (Python)
                  - rowgroup:
                    - row:
                      - cell: By visible text
                      - cell:
                        - code: "`selectByVisibleText(\"text\")`"
                      - cell:
                        - code: "`selectOption({ label: \"text\" })`"
                      - cell:
                        - code: "`select_option(label=\"text\")`"
                    - row:
                      - cell: By index
                      - cell:
                        - code: "`selectByIndex(n)`"
                      - cell:
                        - code: "`selectOption({ index: n })`"
                      - cell:
                        - code: "`select_option(index=n)`"
                    - row:
                      - cell: By value
                      - cell:
                        - code: "`selectByValue(\"val\")`"
                      - cell:
                        - code: "`selectOption(\"val\")`"
                      - cell:
                        - code: "`select_option(\"val\")`"
                    - row:
                      - cell: Get selected
                      - cell:
                        - code: "`getFirstSelectedOption().getText()`"
                      - cell:
                        - code: "`inputValue()`"
                      - cell:
                        - code: "`input_value()`"
                    - row:
                      - cell: Get all options
                      - cell:
                        - code: "`getOptions()`"
                      - cell:
                        - code: "`locator(\"option\").allTextContents()`"
                      - cell:
                        - code: "`locator(\"option\").all_text_contents()`"
                - separator
                - heading [level=2]: 1. Select by visible text
                - heading [level=3]: Selenium (Java)
                - figure:
                  - generic:
                    - code:
                      - generic: Select select = new Select(driver.findElement(By.id("fruitSelect")));
                      - generic: select.selectByVisibleText("Apple");
                      - generic: assertEquals("Apple", select.getFirstSelectedOption().getText());
                      - button
                - heading [level=3]: Playwright (JS)
                - figure:
                  - generic:
                    - code:
                      - generic: "await page.locator(\"#fruitSelect\").selectOption({ label: \"Apple\" });"
                      - generic: await expect(page.locator("#fruitSelect")).toHaveValue("apple");
                      - button
                - heading [level=3]: Playwright (Python)
                - figure:
                  - generic:
                    - code:
                      - generic: page.locator("#fruitSelect").select_option(label="Apple")
                      - generic: expect(page.locator("#fruitSelect")).to_have_value("apple")
                      - button
                - separator
                - heading [level=2]: 2. Select by index
                - heading [level=3]: Selenium (Java)
                - figure:
                  - generic:
                    - code:
                      - generic: Select select = new Select(driver.findElement(By.id("languageSelect")));
                      - generic: select.selectByIndex(2); // selects the 3rd option (0-based)
                      - generic: System.out.println(select.getFirstSelectedOption().getText());
                      - button
                - heading [level=3]: Playwright (JS)
                - figure:
                  - generic:
                    - code:
                      - generic: "await page.locator(\"#languageSelect\").selectOption({ index: 2 });"
                      - generic: const value = await page.locator("#languageSelect").inputValue();
                      - generic: console.log(value);
                      - button
                - heading [level=3]: Playwright (Python)
                - figure:
                  - generic:
                    - code:
                      - generic: page.locator("#languageSelect").select_option(index=2)
                      - generic: value = page.locator("#languageSelect").input_value()
                      - generic: print(value)
                      - button
                - separator
                - heading [level=2]: 3. Select by value attribute
                - heading [level=3]: Selenium (Java)
                - figure:
                  - generic:
                    - code:
                      - generic: Select select = new Select(driver.findElement(By.id("countrySelect")));
                      - generic: select.selectByValue("india");
                      - generic: assertEquals("India", select.getFirstSelectedOption().getText());
                      - button
                - heading [level=3]: Playwright (JS)
                - figure:
                  - generic:
                    - code:
                      - generic: await page.locator("#countrySelect").selectOption("india");
                      - generic: await expect(page.locator("#countrySelect")).toHaveValue("india");
                      - button
                - heading [level=3]: Playwright (Python)
                - figure:
                  - generic:
                    - code:
                      - generic: page.locator("#countrySelect").select_option("india")
                      - generic: expect(page.locator("#countrySelect")).to_have_value("india")
                      - button
                - separator
                - heading [level=2]: 4. Get all available options
                - heading [level=3]: Selenium (Java)
                - figure:
                  - generic:
                    - code:
                      - generic: Select select = new Select(driver.findElement(By.id("languageSelect")));
                      - generic: List<WebElement> options = select.getOptions();
                      - generic: "for (WebElement opt : options) {"
                      - generic: System.out.println(opt.getText());
                      - generic: "}"
                      - generic: "System.out.println(\"Total options: \" + options.size());"
                      - button
                - heading [level=3]: Playwright (JS)
                - figure:
                  - generic:
                    - code:
                      - generic: const options = await page.locator("#languageSelect option").allTextContents();
                      - generic: console.log(options); // ["Python", "Java", "JavaScript"]
                      - button
                - heading [level=3]: Playwright (Python)
                - figure:
                  - generic:
                    - code:
                      - generic: options = page.locator("#languageSelect option").all_text_contents()
                      - generic: print(options)
                      - button
                - separator
                - heading [level=2]: 5. Verify currently selected option
                - heading [level=3]: Selenium (Java)
                - figure:
                  - generic:
                    - code:
                      - generic: Select select = new Select(driver.findElement(By.id("countrySelect")));
                      - generic: String selected = select.getFirstSelectedOption().getText();
                      - generic: assertEquals("Argentina", selected);
                      - button
                - heading [level=3]: Playwright (JS)
                - figure:
                  - generic:
                    - code:
                      - generic: await expect(page.locator("#countrySelect")).toHaveValue("argentina");
                      - button
                - heading [level=3]: Playwright (Python)
                - figure:
                  - generic:
                    - code:
                      - generic: expect(page.locator("#countrySelect")).to_have_value("argentina")
                      - button
                - separator
                - heading [level=2]: 6. Multi-select dropdown
                - heading [level=3]: Selenium (Java)
                - figure:
                  - generic:
                    - code:
                      - generic: Select multiSelect = new Select(driver.findElement(By.id("heroSelect")));
                      - generic: assertTrue(multiSelect.isMultiple());
                      - generic: multiSelect.selectByVisibleText("Batman");
                      - generic: multiSelect.selectByVisibleText("Aquaman");
                      - generic: List<WebElement> selected = multiSelect.getAllSelectedOptions();
                      - generic: assertEquals(2, selected.size());
                      - button
                - heading [level=3]: Playwright (JS)
                - figure:
                  - generic:
                    - code:
                      - generic: await page.locator("#heroSelect").selectOption([
                      - generic: "{ label: \"Batman\" },"
                      - generic: "{ label: \"Aquaman\" }"
                      - generic: "]);"
                      - generic: const selected = await page.locator("#heroSelect option:checked").count();
                      - generic: expect(selected).toBe(2);
                      - button
                - heading [level=3]: Playwright (Python)
                - figure:
                  - generic:
                    - code:
                      - generic: page.locator("#heroSelect").select_option([
                      - generic: "{\"label\": \"Batman\"},"
                      - generic: "{\"label\": \"Aquaman\"}"
                      - generic: "])"
                      - generic: selected_count = page.locator("#heroSelect option:checked").count()
                      - generic: assert selected_count == 2
                      - button
                - blockquote:
                  - paragraph:
                    - text: 📄
                    - strong: "Also Read:"
                    - link:
                      - /url: https://www.qaplayground.com/blog/top-10-best-automation-practice-website
                      - text: Top 10 Best Automation Practice Website
            - generic:
              - generic:
                - img
                - heading [level=2]: Frequently Asked Questions
              - generic:
                - generic:
                  - heading [level=3]:
                    - button:
                      - text: How do I select a dropdown option by visible text using Selenium WebDriver?
                      - img
                - generic:
                  - heading [level=3]:
                    - button:
                      - text: How do I select a dropdown option by its value attribute in Selenium?
                      - img
                - generic:
                  - heading [level=3]:
                    - button:
                      - text: How do I get all available options from a dropdown in Playwright or Selenium?
                      - img
                - generic:
                  - heading [level=3]:
                    - button:
                      - text: How do I handle a native HTML multi-select element in Selenium WebDriver?
                      - img
                - generic:
                  - heading [level=3]:
                    - button:
                      - text: How do I select multiple options in a multi-select dropdown with Playwright?
                      - img
                - generic:
                  - heading [level=3]:
                    - button:
                      - text: What is the difference between selectByVisibleText, selectByValue, and selectByIndex in Selenium?
                      - img
  - region "Notifications alt+T"
  - contentinfo:
    - contentinfo:
      - generic:
        - text: Footer Navigation
        - generic:
          - generic:
            - link:
              - /url: /
              - generic: QA PlayGround
            - paragraph: A purpose-built practice platform for QA automation engineers. Learn Selenium, Playwright, and Cypress through hands-on interactive elements and real-world scenarios.
            - generic:
              - generic:
                - img
                - text: Practice Elements
              - generic:
                - img
                - text: Bank Demo
              - generic:
                - img
                - text: Study Tracker
            - generic:
              - link:
                - /url: https://www.youtube.com/@qaplayground
                - img
              - link:
                - /url: https://github.com/kundalik-dev
                - img
              - link:
                - /url: https://x.com/qaplayground
                - img
              - link:
                - /url: https://t.me/share/url?url=https%3A%2F%2Fqaplayground.com
                - img
          - generic:
            - paragraph: Platform
            - navigation:
              - link:
                - /url: /practice
                - generic:
                  - img
                - generic:
                  - text: Practice Elements
                  - generic: 22+ elements
              - link:
                - /url: /bank
                - generic:
                  - img
                - generic:
                  - text: Bank Demo App
                  - generic: E2E testing
              - link:
                - /url: /study-tracker/dashboard
                - generic:
                  - img
                - generic:
                  - text: Study Tracker
                  - generic: New
              - link:
                - /url: /qa-tools
                - generic:
                  - img
                - generic:
                  - text: QA Tools
                  - generic: Free
          - generic:
            - paragraph: Learn
            - navigation:
              - link:
                - /url: /practice
                - text: Practice Elements
              - link:
                - /url: /blog
                - text: Blog & Tutorials
              - link:
                - /url: /qa-tools
                - text: Free QA Tools
              - link:
                - /url: /study-tracker/ai-syllabus-prompt
                - text: AI Syllabus Generator
              - link:
                - /url: https://github.com/kundalik5545/QA_PlayGround_Automation_Framework
                - text: Automation Framework
          - generic:
            - paragraph: Company
            - navigation:
              - link:
                - /url: /about-us
                - text: About Us
              - link:
                - /url: /contact-us
                - text: Contact Us
              - link:
                - /url: https://github.com/kundalik-dev/qaplayground-support/issues
                - text: Raise an Issue
              - link:
                - /url: /privacy-policy
                - text: Privacy Policy
              - link:
                - /url: /login
                - text: Login
        - generic:
          - generic: © 2026 QA Playground. All rights reserved.
          - generic:
            - text: Built for QA Engineers by
            - link:
              - /url: https://github.com/kundalik-dev
              - text: Kundalik Jadhav
  - alert: How to Handle Dropdowns using Select Class in Selenium and Playwright
  - listbox [ref=e1]:
    - option "Apple" [active] [ref=e2]:
      - generic [ref=e4]: Apple
    - option "Banana" [ref=e5]:
      - generic [ref=e7]: Banana
    - option "Grapes" [ref=e8]:
      - generic [ref=e10]: Grapes
```

# Test source

```ts
  8   |     await expect(page.locator('#practice-elements-heading')).toHaveText('Practice Elements');
  9   | });
  10  | 
  11  | test('verify button click functionality', async ({ page }) => {
  12  |     const lp = new LoginPage(page);
  13  |     await lp.login();
  14  |     await lp.buttonClick();
  15  |     await expect(page).toHaveURL('https://qaplayground.com/');
  16  |     await page.goBack();
  17  |     await expect(page.locator('#btn-disabled')).toBeDisabled();
  18  |     await page.locator('#btn-click-hold').click({delay: 1500});
  19  |     await expect(page.locator('#btn-click-hold')).toHaveText('Hold Complete!');
  20  |     //const dblclick = page.getByRole('button', {name:'Double Click Me'});
  21  |     //await dblclick.dblclick();
  22  |     lp.checkDoubleClick();
  23  |     const msgarea = page.locator('#btn-action-result');
  24  |     await expect(msgarea).toHaveText('You Double-clicked on button!');
  25  |     await page.getByRole('button', {name:'Right Click Me'}).click({button: 'right'});
  26  |     await expect(msgarea).toHaveText('You Right-clicked on button!');
  27  | });
  28  | 
  29  | test('verify form fill functionality', async ({ page }) => {
  30  |     const lp = new LoginPage(page);
  31  |     await lp.login();
  32  |     await lp.formFill();
  33  |     await expect(page.locator('#formSuccessMsg h3'))
  34  |   .toHaveText('Form Submitted Successfully!');
  35  | })
  36  | 
  37  | test('verify table functionality', async ({ page }) => {
  38  |     const lp = new LoginPage(page); 
  39  |     await lp.login();
  40  |     await page.locator('#card-link-data-table').click();
  41  |      await page.getByText('Data Table Automation Practice').waitFor();
  42  |    const headers =  page.locator('#books-table thead tr th');
  43  |     console.log("Table Headers: "+headers);
  44  |     await expect(headers).toHaveText(['Sr No.',
  45  |   'Book Name',
  46  |   'Book Genre',
  47  |   'Book Author',
  48  |   'Book ISBN',
  49  |   'Book Published']);
  50  |   await expect(headers).toHaveCount(6);
  51  |   const data =  await page.locator('#books-table tbody tr').nth(3).locator('td').nth(3).textContent();
  52  |   console.log("Author of 4th book is: "+data);
  53  |   await page.pause();
  54  |   const bookrow=  page.locator('#books-table tbody tr').filter({hasText: '2'});
  55  |   console.log("Book row: "+bookrow);
  56  |   console.log(await bookrow.locator('td').nth(1).innerText());
  57  |   console.log(await bookrow.locator('td').nth(2).innerText());
  58  |  expect(await bookrow.locator('td').nth(0).innerText()).toBe('2');
  59  | });
  60  | 
  61  | test('verify alert functionality', async ({ page }) => {
  62  |     const lp = new LoginPage(page); 
  63  |     await lp.login();
  64  |     await page.locator('#card-link-alerts-dialogs').click();
  65  |      await page.getByText('Alerts & Dialogs Automation Practice').waitFor();
  66  |     page.on('dialog', async dialog => {
  67  |      console.log('Dialog type: ${dialog.type()}, message: ${dialog.message()}');
  68  |      // console.log(`Dialog type: ${dialog.type()}, message: ${dialog.message()}`);
  69  | 
  70  |      if(dialog.type() === 'alert'){
  71  |       await dialog.accept();
  72  |      }else if(dialog.type() === 'confirm'){
  73  |        await dialog.dismiss();
  74  |      } else if(dialog.type() === 'prompt'){
  75  |        await dialog.accept('playwright testing');
  76  |      }
  77  |      });
  78  | 
  79  |      
  80  |   // Trigger each dialog
  81  |   await page.click('#btn-simple-alert');   // normal alert
  82  |   await page.click('#btn-confirm-alert'); // confirm modal
  83  |   await page.click('#btn-prompt-alert');  // prompt modal
  84  | 
  85  |   //TOAST alert
  86  |   await page.getByTestId('btn-toast-alert').click();
  87  |   const toast = page.locator('[data-title]');
  88  |   console.log("Toast message: "+ await toast.textContent());
  89  |   await expect(toast).toHaveText('This is simple toast.');
  90  | 
  91  |   await page.getByTestId('btn-modal-alert').click();
  92  |   await page.getByRole('heading', { name: 'Modern Alert' }).waitFor();
  93  |   await expect(page.getByRole('heading', { name: 'Modern Alert' })).toHaveText('Modern Alert');
  94  |   console.log("Modal message: "+ await page.locator('#btn-modal-confirm').textContent());
  95  |   await expect(page.locator('#btn-modal-confirm')).toHaveText('Sometime');
  96  |   await page.click('#btn-modal-confirm');
  97  | 
  98  | 
  99  |     });
  100 | 
  101 |     test('verify dorpdown functionality', async ({page}) =>{
  102 |        const lp = new LoginPage(page); 
  103 |     await lp.login();
  104 |     await page.locator('#card-link-dropdowns').click();
  105 |     await page.getByText('Dropdown Automation Practice').waitFor();
  106 |     await page.getByTestId('dropdown-fruit').click();
  107 |     await page.pause();
> 108 |     await page.getByTestId('dropdown-fruit').selectOption('Apple');
      |                                              ^ Error: locator.selectOption: Error: Element is not a <select> element
  109 |     await expect(page.getByTestId('result-fruit')).toHaveValue('Apple');
  110 |     await page.getByTestId('dropdown-country').selectOption({index:1});
  111 |     await expect(page.getByTestId('result-country')).toHaveValue('India');
  112 |     const options =  await page.getByTestId('dropdown-language').allTextContents();
  113 |     console.log("Languages:" + options);
  114 |     const lastoption = options[options.length-1];
  115 |     await page.getByTestId('dropdown-language').selectOption({label: lastoption});
  116 |     await expect(page.getByTestId('result-language')).toContainText(' Options: Python, Java, JavaScript');
  117 |     await page.getByTestId('dropdown-heroes').selectOption([{label: "Batman"},{label:"Aquaman"}]);
  118 |     const valcnt = await page.getByTestId('result-heroes').count();
  119 |     console.log("count =" + valcnt);
  120 | 
  121 |     });
  122 | 
  123 |     test('verify links functionality', async ({page}) =>{
  124 |         const lp = new LoginPage(page);
  125 |         await lp.login();
  126 |         await page.click('#practice-card-links');
  127 |         await page.getByText('Links Automation Practice').waitFor();
  128 |         const newtab = await Promise.all([
  129 |           page.context().waitForEvent('page'),
  130 |           page.click('#link-external-course')
  131 |         ]);
  132 |         await newtab[0].waitForLoadState('domcontentloaded');
  133 |         //await expect(newtab[0]).toHaveURL('/https://www.udemy.com/');
  134 |         const url = newtab[0].url();
  135 |         console.log("URL: "+url);
  136 |         expect(url).toContain('udemy.com');
  137 |         newtab[0].close();
  138 | 
  139 |         await page.bringToFront();
  140 |         await page.goto('practice/links');
  141 | 
  142 |         //Broken link
  143 |         await expect(page.getByTestId('link-broken-empty')).toHaveAttribute('href', '');
  144 |         const btnName = await page.locator('a#link-btn-home button').textContent();
  145 |         expect(btnName).toEqual('Home Button');
  146 | 
  147 |         await page.getByText('Create User (201)').click();
  148 |         await expect(page.locator('#api-status-result')).toContainText('201 · Created');
  149 | 
  150 |     })
  151 | 
  152 |     test('verify dyanamic alerts functionality', async ({page}) =>{ 
  153 | 
  154 |       const lp = new LoginPage(page);
  155 |       lp.login();
  156 |       //await page.pause();
  157 |       await page.click('#card-link-dynamic-waits');
  158 |       await page.getByText('Dynamic Waits Automation Practice').waitFor();
  159 |       await page.getByRole('button', {name:'Trigger Delayed Alert'}).click();
  160 |       const dialog = await page.waitForEvent('dialog',{timeout:4000});
  161 |       expect(dialog.message()).toContain('Appreciate you waiting!');
  162 |       await dialog.accept();
  163 | 
  164 |       await page.click('#btn-show-element');
  165 |       await expect(page.locator('#delayed-element')).toBeVisible({timeout:5000});
  166 |       await expect(page.locator('#delayed-element')).toHaveText('Element is now visible!');
  167 | 
  168 |       await page.click('#btn-activate-trigger');
  169 |       await expect(page.locator('#btn-enable-after-delay')).toBeEnabled({timeout:5000});
  170 |       await expect(page.locator('#btn-enable-after-delay')).toHaveText('Now Clickable!');
  171 | 
  172 |       await page.click('#btn-start-spinner');
  173 |       await expect(page.locator('#spinner-done')).toBeVisible({timeout:5000});
  174 |       await expect(page.locator('#spinner-done')).toHaveText('Done! Spinner gone.');
  175 | 
  176 | 
  177 | 
  178 |     });
  179 | 
  180 |     test('MultiSelect functionality verification', async({page})=>{
  181 |       const lp = new LoginPage(page);
  182 |       lp.login();
  183 |       await page.click('#card-link-multi-select');
  184 |       await page.getByText('Multi-Select Automation Practice').waitFor();
  185 |       await page.locator('#fruitMultiSelect').selectOption(['Apple','Banana','Grapes']);
  186 |       const options = await page.locator('#fruitSelectedOutput').textContent();
  187 |       const fruits = ['apple', 'Banana', 'Grapes'];
  188 |       for(let fr of fruits){
  189 |         expect(options?.toLowerCase()).toContain(fr.toLowerCase());
  190 |       }
  191 | 
  192 |       await page.evaluate(() => {
  193 |         const dropdown = document.querySelector('#skillsMultiSelect');
  194 |         const option = dropdown?.querySelector('option[value="Playwright"]') as HTMLOptionElement;
  195 |         if (option) option.selected = false;
  196 |       })
  197 |       await expect(page.locator('#skillsSelectedOutput')).not.toContainText('Playwright');
  198 |       const multiselect = ['react','angular'];
  199 |       const m =  page.locator('#techCheckboxGroup')
  200 |       for(let tech of multiselect){
  201 |         await m.getByLabel(tech).check();
  202 |       }
  203 |       for(let i=0; i<multiselect.length; i++){
  204 |       const regex = new RegExp(multiselect[i], 'i'); // 'i' = ignore case
  205 |        await expect(page.locator('#techSelectedOutput')).toContainText(regex);
  206 |       }
  207 | 
  208 |       const chkboxes = ['automation','selenium','jest'];
```