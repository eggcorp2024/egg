import { Page } from '@playwright/test'

export async function loginAsAdmin(page: Page) {
  await page.goto('http://localhost:8001/login')
  await page.fill('input[name="password"]', process.env.ADMIN_PASSWORD ?? '')
  await page.click('button[type="submit"]')
  await page.waitForURL('http://localhost:8001/')
}

export async function createTestLead(page: Page, email: string) {
  await page.goto('http://localhost:8000/')
  await page.fill('input[name="name"]', '테스트 리드')
  await page.fill('input[name="email"]', email)
  await page.fill('input[name="phone"]', '010-0000-0001')
  await page.click('button[type="submit"]')
  await page.getByText('제출이 완료되었습니다. 감사합니다!').waitFor()
}
