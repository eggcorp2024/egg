import { test, expect } from '@playwright/test'

test.describe('어드민 인증', () => {
  test('/ 접근 시 로그인 페이지로 리다이렉트된다', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL('/login')
  })

  test('틀린 비밀번호 입력 시 에러 메시지가 표시된다', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[name="password"]', 'wrong-password-12345')
    await page.click('button[type="submit"]')

    await expect(page.getByText('비밀번호가 올바르지 않습니다.')).toBeVisible()
    await expect(page).toHaveURL('/login')
  })

  test('올바른 비밀번호로 로그인하면 /로 이동한다', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[name="password"]', process.env.ADMIN_PASSWORD ?? '')
    await page.click('button[type="submit"]')

    await expect(page).toHaveURL('/')
    await expect(page.locator('h1')).toContainText('리드 관리')
  })

  test('로그아웃하면 /login으로 리다이렉트된다', async ({ page }) => {
    await page.goto('/login')
    await page.fill('input[name="password"]', process.env.ADMIN_PASSWORD ?? '')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/')

    await page.click('button:has-text("로그아웃")')
    await expect(page).toHaveURL('/login')
  })
})
