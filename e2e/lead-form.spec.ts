import { test, expect } from '@playwright/test'

test.describe('리드 제출 폼', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('폼 필드와 제출 버튼이 표시된다', async ({ page }) => {
    await expect(page.locator('input[name="name"]')).toBeVisible()
    await expect(page.locator('input[name="email"]')).toBeVisible()
    await expect(page.locator('input[name="phone"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toContainText('제출하기')
  })

  test('정보를 입력하고 제출하면 성공 메시지가 표시된다', async ({ page }) => {
    await page.fill('input[name="name"]', '홍길동')
    await page.fill('input[name="email"]', `test-${Date.now()}@example.com`)
    await page.fill('input[name="phone"]', '010-1234-5678')
    await page.click('button[type="submit"]')

    await expect(page.getByText('제출이 완료되었습니다. 감사합니다!')).toBeVisible()
    // 성공 후 폼이 사라져야 한다
    await expect(page.locator('input[name="name"]')).not.toBeVisible()
  })

  test('중복 이메일로 제출하면 에러 메시지가 표시된다', async ({ page }) => {
    const email = `dup-${Date.now()}@example.com`

    // 첫 번째 제출
    await page.fill('input[name="name"]', '홍길동')
    await page.fill('input[name="email"]', email)
    await page.fill('input[name="phone"]', '010-1111-1111')
    await page.click('button[type="submit"]')
    await expect(page.getByText('제출이 완료되었습니다. 감사합니다!')).toBeVisible()

    // 같은 이메일로 재시도
    await page.goto('/')
    await page.fill('input[name="name"]', '이순신')
    await page.fill('input[name="email"]', email)
    await page.fill('input[name="phone"]', '010-2222-2222')
    await page.click('button[type="submit"]')

    await expect(page.getByText('이미 등록된 이메일입니다.')).toBeVisible()
  })
})
