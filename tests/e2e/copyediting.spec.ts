import {test,expect} from '@playwright/test'
import edits from '../../lib/bookforge/copyedits.json' with {type:'json'}

test('editing samples lead to an editing inquiry', async({page})=>{
  await page.goto('/services/manuscript-editing')
  await page.getByRole('link',{name:'View a copyedit'}).click()
  const study=page.locator('#copyediting')
  await expect(study).toBeInViewport()
  await expect(page.locator('#interiors')).not.toContainText('The Genie’s Ring')
  for(const edit of edits){
    const button=study.getByRole('button',{name:edit.label})
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed','true')
    await expect(study.locator('.edit-lines blockquote')).toHaveText([edit.before,edit.after])
    await expect(study.locator('mark')).toHaveText(edit.changes)
    await expect(study.locator('.edit-note')).toHaveText(edit.note)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  }
  await study.getByRole('link',{name:'Ask about copyediting'}).click()
  await expect(page.locator('form h2')).toHaveText('Manuscript editing')
})
