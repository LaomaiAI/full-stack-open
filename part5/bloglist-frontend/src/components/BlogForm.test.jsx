import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import BlogForm from "./BlogForm"

test("calls createBlog with the right details when a new blog is created", async () => {
  const createBlog = vi.fn()
  const actor = userEvent.setup()
  render(<BlogForm createBlog={createBlog} />)

  await actor.type(screen.getByLabelText("title"), "New Test Blog")
  await actor.type(screen.getByLabelText("author"), "New Test Author")
  await actor.type(screen.getByLabelText("url"), "https://example.com/new-test-blog")
  await actor.click(screen.getByRole("button", { name: "create" }))

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: "New Test Blog",
    author: "New Test Author",
    url: "https://example.com/new-test-blog",
  })
})
