import {test,expect} from '@playwright/test'
import {childrensBooks} from '../../lib/bookforge/editions'

test('children’s books show the original samples and open a relevant inquiry',async({page})=>{
  test.setTimeout(90000)
  await page.goto('/')
  await page.getByRole('link',{name:'Children’s books',exact:true}).click()
  const gallery=page.locator('#children')
  await expect(gallery).toBeInViewport()
  const dialog=page.getByRole('dialog')
  for (const book of childrensBooks){
    await gallery.getByRole('link',{name:'View '+book.title}).click()
    await expect(dialog).toContainText(book.credit)
    const preview=dialog.locator('.edition-viewport img')
    for (const suffix of ['', ...book.picturePages!.map(p=>p.suffix)]){
      if(suffix) await dialog.getByRole('button',{name:'Next page'}).click()
      await expect(preview).toHaveAttribute('src','/editions/'+book.id+suffix+'.webp')
      await preview.evaluate((el:HTMLImageElement)=>el.decode())
      expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
    }
    await dialog.getByRole('button',{name:'Enlarge image'}).click()
    await dialog.getByRole('button',{name:'Fit to screen'}).click()
    await page.keyboard.press('Escape')
  }
  await gallery.getByRole('link').first().click()
  await dialog.getByRole('link',{name:'Discuss a children’s book'}).click()
  await expect(page).toHaveURL(/contact\?service=childrens-books/)
  await expect(page.getByText(/What age are you writing for/)).toBeVisible()
})
