import {test,expect} from '@playwright/test';
import {publicRoutes} from '../../lib/bookforge/content';

test('hero copy and actions fit phone, landscape, tablet and desktop widths',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/')
 for(const [width,height] of [[320,568],[360,640],[375,667],[390,844],[430,932],[540,720],[600,960],[768,1024],[820,1180],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1440],[568,280],[844,280],[568,320],[667,375],[740,360],[844,390],[932,430]]){
  await page.setViewportSize({width,height})
  const hero=page.locator('.opening')
  const links=await hero.locator('.opening-links').boundingBox()
  const copy=await hero.locator('.opening-text').boundingBox()
  expect(copy!.y+copy!.height).toBeLessThanOrEqual(links!.y+1)
  expect(links!.x).toBeGreaterThanOrEqual(0)
  expect(links!.x+links!.width).toBeLessThanOrEqual(width+1)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 }
})

test('every public page fits narrow phones and tablet widths',async({page})=>{
 test.setTimeout(180000);
 for(const width of [320,540,768,1024]){await page.setViewportSize({width,height:900});for(const route of publicRoutes){await page.goto(route);expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),`${width} ${route}`).toBe(false)}}
});

test('the author video waits for user input and has English captions',async({page})=>{
 await page.goto('/')
 const video=page.locator('.review-film video')
 await expect(video).toHaveJSProperty('paused',true)
 await expect(video).toHaveJSProperty('readyState',0)
 await page.getByRole('button',{name:/Watch review/}).click()
 await expect(video).toHaveJSProperty('paused',false)
 await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.textTracks[0].cues?.length)).toBeGreaterThan(0)
 await video.evaluate((el:HTMLVideoElement)=>el.pause())
 await expect(video).toHaveJSProperty('paused',true)
})

test('expanded mobile menu remains reachable in landscape',async({page})=>{
 await page.setViewportSize({width:667,height:375})
 await page.goto('/')
 await page.locator('.mast-toggle').click()
 await page.getByRole('link',{name:'Resources',exact:true}).first().click()
 await expect(page).toHaveURL(/\/resources$/)
})

test('reduced motion requests only the first responsive cover',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:840})
  await page.goto('/')
  const cover=page.locator('.book-scenes img')
  await expect(cover).toHaveCount(1)
  await expect.poll(()=>cover.evaluate((el:HTMLImageElement)=>el.currentSrc)).toContain(width<=760?'hardback-small.webp':'hardback.webp')
 }
})
