import {test,expect} from '@playwright/test';

test('every header link reaches its page and the logo returns home',async({page,isMobile})=>{
 test.setTimeout(180000);
 await page.goto('/');
 const header=page.getByRole('banner');
 const links=await header.locator('nav a').evaluateAll(nodes=>nodes.map(node=>({href:node.getAttribute('href')!,name:node.textContent!})));
 for(const link of links){
  await page.goto('/');
  if(isMobile)await header.getByRole('button',{name:'Menu',exact:true}).click();
  const target=header.locator('nav').getByRole('link',{name:link.name,exact:true});
  await target.click();
  await expect(page).toHaveURL(new RegExp(link.href.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'));
  await expect(page.locator('main h1')).toBeVisible();
  await header.getByRole('link',{name:'BookForge home',exact:true}).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
 }
});


test('hero links lead to contact and the service directory',async({page})=>{
 for(const [name,path] of [['Contact Adele','/contact'],['All services','/services']]){
  await page.goto('/')
  await page.getByRole('region',{name:'Publishing services for authors'}).getByRole('link',{name}).click()
  await expect(page).toHaveURL(new RegExp(path+'$'))
  await expect(page.getByRole('heading',{level:1})).toBeVisible()
 }
})
