import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('the homepage introduces the services and leads to contact',async({page})=>{
 await page.goto('/')
 await expect(page.getByRole('banner').getByRole('link',{name:'BookForge home'})).toBeVisible()
 await expect(page.locator('.opening picture[data-current="true"]')).toHaveCount(1)
 await expect(page.locator('.opening h1 span[aria-hidden="false"]')).toContainText('From manuscript')
 await expect(page.locator('.opening a[href^="/contact"]')).toBeVisible()
 await expect(page.getByRole('button',{name:/pause motion|resume motion|still scene|next slide/i})).toHaveCount(0)
})

test('the hero changes its image and text automatically',async({page})=>{
 await page.goto('/')
 await expect(page.locator('.opening picture[data-current="true"]')).toHaveClass(/scene-hardback/)
 await expect(page.locator('.opening picture[data-current="true"]')).toHaveClass(/scene-pages/,{timeout:10000})
 await expect(page.locator('.opening h1 span[aria-hidden="false"]')).toContainText('A closer look')
})

test('reduced motion keeps a stable readable opening',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/')
 await expect(page.locator('.opening picture[data-current="true"]')).toHaveClass(/scene-hardback/)
 const accessibility=await new AxeBuilder({page}).include('.opening').analyze()
 expect(accessibility.violations).toEqual([])
})
