const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  await page.goto('https://chairking.com');
  
  const patioDecorButton = page.locator("//*[@id='bf-fix-menu-mobile']/nav/ul[2]/li[8]/a[2]");
  await patioDecorButton.click();
  
  const outdoorLightingButton = page.locator("//*[contains(@id, 'bf-fix-menu-mobile')]//a[contains(text(), 'Lighting')]").first();
  await outdoorLightingButton.click();
  
  const poolAccessoriesButton = page.locator("//*[@id=\"s-1169e713-80ea-40cc-81ab-dd8c49934a0a\"]/div[1]/div/a/img").first();
  await poolAccessoriesButton.scrollIntoViewIfNeeded(); // सेलेनियम के JavascriptExecutor की जगह
  await poolAccessoriesButton.click();
  

  const productButton = page.locator("//*[contains(@id, 'product-listing-contain')]").first();
  await productButton.click();


})();