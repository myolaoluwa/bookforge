import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('the about page introduces the studio and links to Adele',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/about')
 const studio=page.locator('#people')
 await expect(studio.getByRole('heading',{name:'Meet the studio'})).toBeVisible()
 await expect(studio.locator('.portrait-print img')).toHaveCount(2)
 await expect(studio.locator('.portrait-print[aria-pressed=true] img')).toHaveAttribute('src','/team/adele.webp')
 await expect(studio.locator('.ensemble-selection h3')).toHaveText('Adele')
 await studio.getByRole('button',{name:'Next studio portrait'}).click()
 await expect(studio.locator('.ensemble-selection h3')).toHaveText('Eva')
 await studio.getByRole('button',{name:'Adele',exact:true}).click()
 await expect(studio.getByRole('link',{name:'Read the full profile'})).toHaveAttribute('href','/team/adele')
})

test('studio portraits remain usable with reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/about')
 const studio=page.locator('#people')
 await expect(studio).toHaveAttribute('data-gallery-mode','still')
 await studio.getByRole('button',{name:'Eva',exact:true}).click()
 await expect(studio.locator('.ensemble-selection h3')).toHaveText('Eva')
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false)
 const accessibility=await new AxeBuilder({page}).include('#people').analyze()
 expect(accessibility.violations).toEqual([])
})
