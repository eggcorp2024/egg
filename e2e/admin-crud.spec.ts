import { test, expect } from '@playwright/test'
import { loginAsAdmin, createTestLead } from './helpers'

test.describe('어드민 리드 관리', () => {
  let testEmail: string

  test.beforeEach(async ({ page }) => {
    testEmail = `crud-${Date.now()}@example.com`
    await createTestLead(page, testEmail)
    await loginAsAdmin(page)
  })

  test('리드 목록 테이블이 표시되고 생성한 리드가 보인다', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible()
    await expect(page.locator('th:has-text("이름")')).toBeVisible()
    await expect(page.locator('th:has-text("이메일")')).toBeVisible()
    await expect(page.locator('th:has-text("전화번호")')).toBeVisible()
    await expect(page.locator(`td:has-text("${testEmail}")`)).toBeVisible()
  })

  test('수정 버튼 클릭 시 모달이 열리고 기존 데이터가 채워진다', async ({ page }) => {
    await page.locator(`tr:has-text("${testEmail}")`).locator('button[title="수정"]').click()

    await expect(page.locator('h2:has-text("리드 수정")')).toBeVisible()
    await expect(page.locator('.fixed input[type="email"]')).toHaveValue(testEmail)
  })

  test('모달 취소 버튼 클릭 시 모달이 닫힌다', async ({ page }) => {
    await page.locator(`tr:has-text("${testEmail}")`).locator('button[title="수정"]').click()
    await expect(page.locator('h2:has-text("리드 수정")')).toBeVisible()

    await page.locator('.fixed button:has-text("취소")').click()
    await expect(page.locator('h2:has-text("리드 수정")')).not.toBeVisible()
  })

  test('리드 이름을 수정할 수 있다', async ({ page }) => {
    await page.locator(`tr:has-text("${testEmail}")`).locator('button[title="수정"]').click()

    await page.locator('.fixed input[type="text"]').fill('수정된 이름')
    await page.locator('.fixed button:has-text("저장")').click()

    await expect(page.locator('h2:has-text("리드 수정")')).not.toBeVisible()
    await expect(page.locator(`td:has-text("수정된 이름")`)).toBeVisible()
  })

  test('리드를 삭제할 수 있다', async ({ page }) => {
    await page.locator(`tr:has-text("${testEmail}")`).locator('button[title="삭제"]').click()

    await expect(page.locator(`tr:has-text("${testEmail}")`)).not.toBeVisible()
  })
})
