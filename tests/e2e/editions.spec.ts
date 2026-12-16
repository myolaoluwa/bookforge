import {test,expect} from '@playwright/test'
import {covers,interiors} from '../../lib/bookforge/editions'

test('visitors can inspect the covers and the selected pages of each interior',async({page})=>{
  test.setTimeout(90000)
  await page.goto('/portfolio')
  const dialog=page.getByRole('dialog')
  for(const book of [...covers,...interiors]){
    const trigger=page.getByRole('link',{name:'View '+book.title+(book.id==='blueprint-hardcover'?' interior':''),exact:true})
    await trigger.click()
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading')).toHaveText(book.title)
    const preview=dialog.locator('.edition-viewport img')
    await expect(preview).toHaveAttribute('src','/editions/'+book.id+'.webp')
    await preview.evaluate((image:HTMLImageElement)=>image.decode())
    if(book.contents){
      await dialog.getByRole('button',{name:'Contents'}).click()
      await expect(preview).toHaveAttribute('src','/editions/'+book.id+'-contents.webp')
      await preview.evaluate((image:HTMLImageElement)=>image.decode())
    }
    if (book.excerpt) {
      const next = dialog.getByRole('button',{name:'Next page'})
      for (const number of [1,2]) {
        await next.click()
        await expect(preview).toHaveAttribute('src','/editions/'+book.id+'-sample-'+number+'.webp')
        await preview.evaluate((image:HTMLImageElement)=>image.decode())
      }
      await expect(next).toBeDisabled()
      await page.keyboard.press('ArrowLeft')
      await expect(preview).toHaveAttribute('src','/editions/'+book.id+'-sample-1.webp')
      await dialog.locator('.edition-pages button').last().click()
      await expect(preview).toHaveAttribute('src','/editions/'+book.id+'-sample-2.webp')
    }
    await dialog.getByRole('button',{name:'Enlarge image'}).click()
    await expect(dialog.getByRole('region',{name:'Artwork'})).toHaveAttribute('data-expanded','true')
    await dialog.getByRole('button',{name:'Fit to screen'}).click()
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
  }
  await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0)
})

test('a hardback inquiry keeps its service through the gallery',async({page})=>{
  await page.goto('/services/hardcover-formatting')
  await page.getByRole('link',{name:'Browse book interiors'}).click()
  await page.getByRole('link',{name:'View Through You to You'}).click()
  await page.getByRole('link',{name:'Ask about formatting'}).click()
  await expect(page.locator('form h2')).toHaveText('Hardcover formatting')
})
