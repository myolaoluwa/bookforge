import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {services,publicRoutes,packages} from '../../lib/bookforge/content';
import type {Page} from '@playwright/test';
const errors=new WeakMap<Page,string[]>();
test.beforeEach(({page})=>{errors.set(page,[]);page.on('pageerror',error=>errors.get(page)?.push(error.message))});
test.afterEach(({page})=>{expect(errors.get(page)||[],'Unhandled browser script errors').toEqual([])});
test('the homepage is readable and has one H1',async({page})=>{await page.goto('/');await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('.opening-links a').first()).toBeVisible();await expect(page.locator('body')).not.toHaveCSS('overflow-x','scroll');const result=await new AxeBuilder({page}).analyze();expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([])});
test('Goodreads scope carries into the staged inquiry',async({page})=>{await page.goto('/services/goodreads-author-setup');await page.locator('main a[href$="tier=visibility"]').first().click();await page.getByRole('link',{name:'Prepare a downloadable brief'}).click();await expect(page.getByLabel('What would you like help with?')).toHaveValue('goodreads-author-setup');await expect(page.getByLabel('Goodreads scope')).toHaveValue('visibility');await page.getByLabel('Your name',{exact:true}).fill('Test author');await page.getByLabel('Email address',{exact:true}).fill('author@example.com');await page.getByRole('button',{name:'Continue'}).click();await page.getByLabel('Tell us about your project').fill('A test book looking for a coherent author presence.');await page.getByRole('button',{name:'Continue'}).click();await expect(page.getByRole('button',{name:'Send my inquiry'})).toHaveCount(0);await expect(page.getByText('Download your brief and email it to the studio.',{exact:false})).toBeVisible()});
test('private admin remains closed without a configured identity',async({page})=>{await page.goto('/admin/projects');await expect(page).toHaveURL(/\/admin\/login/);await expect(page.getByRole('button',{name:'Sign in to the studio'})).toBeDisabled()});
test('unknown projects return a real 404',async({page})=>{const response=await page.goto('/portfolio/never-published');expect(response?.status()).toBe(404);await expect(page.getByRole('heading',{name:'This chapter isn’t here.'})).toBeVisible()});
test('every public route has server rendered content and unique metadata',async({request})=>{test.setTimeout(90000);const titles=new Set<string>();for(const route of publicRoutes){const response=await request.get(route);expect(response.status(),route).toBe(200);const html=await response.text();expect(html,route).toContain('<h1');expect(html,route).toMatch(/rel="canonical"/);const title=html.match(/<title>(.*?)<\/title>/)?.[1];expect(title,route).toBeTruthy();expect(titles.has(title!),route).toBe(false);titles.add(title!)}expect(services).toHaveLength(8)});
test('all three Goodreads packages route to the matching inquiry scope',async({page})=>{for(const scope of packages){await page.goto('/request-a-proposal?service=goodreads-author-setup&tier='+scope.slug);await expect(page.getByLabel('Goodreads scope')).toHaveValue(scope.slug)}});
test('hero keeps the primary action visible and switches artwork with copy',async({page})=>{
 await page.goto('/')
 const action=page.locator('.opening-links .button').first()
 await expect(action).toBeInViewport()
 await expect(page.locator('.book-scenes .scene-pages')).toHaveAttribute('data-current','true',{timeout:14000})
 await expect(page.locator('h1 span[aria-hidden=false]')).toHaveCount(1)
 await expect(page.locator('.opening-summary[aria-hidden=false]')).toHaveCount(1)
})
test('reduced motion keeps the first cover still',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/')
 await expect(page.locator('.book-scenes picture')).toHaveCount(1)
 await expect(page.locator('.review-film video')).toHaveJSProperty('paused',true)
})

test('built-in samples remain available without published CMS projects',async({page})=>{
 await page.goto('/portfolio?service=ebook-formatting')
 await expect(page.locator('#interiors')).toBeVisible()
 await expect(page.locator('#samples')).toBeVisible()
})
test('service and proposal pages pass automated accessibility checks',async({page})=>{test.setTimeout(90000);for(const route of ['/services/goodreads-author-setup','/request-a-proposal','/services/paperback-formatting']){await page.goto(route);const result=await new AxeBuilder({page}).analyze();expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),route).toEqual([])}});
test('home and service context work without JavaScript',async({browser})=>{const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto('http://127.0.0.1:5173/');await expect(page.locator('h1')).toContainText('From manuscript');await expect(page.locator('.opening-links .button:first-child')).toBeVisible();await expect(page.locator('video')).toHaveJSProperty('paused',true);await context.close()});
test('navigation works by keyboard and closes after a page change',async({page})=>{
 await page.goto('/')
 const menu=page.locator('.mast-toggle')
 if(await menu.isVisible()){
  await expect(menu).toBeEnabled()
  await menu.press('Enter')
  await expect(menu).toHaveAttribute('aria-expanded','true')
 }
 await page.locator('#studio-nav').getByRole('link',{name:'About Adele'}).press('Enter')
 await expect(page).toHaveURL(/\/about/)
 await expect(menu).toHaveAttribute('aria-expanded','false')
})
test('hero fits narrow mobile, tablet, laptop and ultrawide widths',async({page})=>{for(const [width,height] of [[360,800],[768,1024],[1440,900],[2560,1080]]){await page.setViewportSize({width,height});await page.goto('/');expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),String(width)).toBe(false);const box=await page.locator('.opening-links .button:first-child').boundingBox();expect(box!.x).toBeGreaterThanOrEqual(0);expect(box!.x+box!.width).toBeLessThanOrEqual(width);expect(box!.y+box!.height).toBeLessThan(height)}});


