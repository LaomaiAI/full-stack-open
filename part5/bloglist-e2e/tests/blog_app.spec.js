import { expect, test } from "@playwright/test"

const apiUrl = "http://localhost:3003/api"

const loginWith = async (page, username, password) => {
  await page.getByRole("link", { name: "log in" }).click()
  await page.getByLabel("username").fill(username)
  await page.getByLabel("password").fill(password)
  await page.getByRole("button", { name: "login" }).click()
}

const createBlogWith = async (page, title, author, url) => {
  await page.getByRole("link", { name: "create new blog" }).click()
  await page.getByLabel("title").fill(title)
  await page.getByLabel("author").fill(author)
  await page.getByLabel("url").fill(url)
  await page.getByRole("button", { name: "create" }).click()
}

test.describe("Blog app", () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post(`${apiUrl}/testing/reset`)
    await request.post(`${apiUrl}/users`, {
      data: {
        username: "mlukkarainen",
        name: "Matti Luukkainen",
        password: "salainen",
      },
    })
    await page.goto("/")
  })

  test("login form is shown", async ({ page }) => {
    await page.getByRole("link", { name: "log in" }).click()
    await expect(page.getByLabel("username")).toBeVisible()
    await expect(page.getByLabel("password")).toBeVisible()
    await expect(page.getByRole("button", { name: "login" })).toBeVisible()
  })

  test("login succeeds with correct credentials", async ({ page }) => {
    await loginWith(page, "mlukkarainen", "salainen")
    await expect(page.getByText("Matti Luukkainen logged in")).toBeVisible()
  })

  test("login fails with wrong credentials", async ({ page }) => {
    await loginWith(page, "mlukkarainen", "wrongpassword")
    await expect(page.getByText("wrong username or password")).toBeVisible()
    await expect(page.getByText("Matti Luukkainen logged in")).not.toBeVisible()
  })

  test.describe("When logged in", () => {
    test.beforeEach(async ({ page }) => {
      await loginWith(page, "mlukkarainen", "salainen")
    })

    test("a new blog can be created", async ({ page }) => {
      await createBlogWith(page, "E2E Test Blog", "E2E Author", "https://example.com/e2e-test-blog")
      await expect(page.getByText("a new blog E2E Test Blog by E2E Author added")).toBeVisible()
      await expect(page.getByText("E2E Test Blog E2E Author")).toBeVisible()
    })

    test("a blog can be liked", async ({ page }) => {
      await createBlogWith(page, "Likeable Blog", "Like Author", "https://example.com/likeable-blog")
      await page.getByText("Likeable Blog Like Author").click()
      await page.getByRole("button", { name: "like" }).click()
      await expect(page.getByText("1 likes")).toBeVisible()
    })

    test("a blog created by the user can be deleted", async ({ page }) => {
      await createBlogWith(page, "Deletable Blog", "Delete Author", "https://example.com/deletable-blog")
      await page.getByText("Deletable Blog Delete Author").click()
      page.on("dialog", (dialog) => dialog.accept())
      await page.getByRole("button", { name: "delete" }).click()
      await expect(page.getByText("Deletable Blog Delete Author")).not.toBeVisible()
      await expect(page.getByText("blog Deletable Blog by Delete Author removed")).toBeVisible()
    })

    test("only the creator of a blog sees the delete button", async ({ page, request }) => {
      await createBlogWith(page, "Creator Only Blog", "Creator Author", "https://example.com/creator-only-blog")
      await page.getByRole("button", { name: "log out" }).click()
      await request.post(`${apiUrl}/users`, {
        data: {
          username: "otheruser",
          name: "Other User",
          password: "othersecret",
        },
      })
      await loginWith(page, "otheruser", "othersecret")
      await page.getByText("Creator Only Blog Creator Author").click()
      await expect(page.getByRole("button", { name: "like" })).toBeVisible()
      await expect(page.getByRole("button", { name: "delete" })).not.toBeVisible()
    })

    test("blogs are ordered by the number of likes", async ({ page, request }) => {
      const loginResponse = await request.post(`${apiUrl}/login`, {
        data: {
          username: "mlukkarainen",
          password: "salainen",
        },
      })
      const { token } = await loginResponse.json()
      const blogs = [
        {
          title: "Least Liked",
          author: "Author A",
          url: "https://example.com/least-liked",
          likes: 1,
        },
        {
          title: "Most Liked",
          author: "Author B",
          url: "https://example.com/most-liked",
          likes: 5,
        },
        {
          title: "Middle Liked",
          author: "Author C",
          url: "https://example.com/middle-liked",
          likes: 3,
        },
      ]
      for (const blog of blogs) {
        await request.post(`${apiUrl}/blogs`, {
          headers: { Authorization: `Bearer ${token}` },
          data: blog,
        })
      }
      await page.goto("/")
      await expect(page.locator("li").nth(0)).toContainText("Most Liked")
      await expect(page.locator("li").nth(1)).toContainText("Middle Liked")
      await expect(page.locator("li").nth(2)).toContainText("Least Liked")
    })
  })
})
