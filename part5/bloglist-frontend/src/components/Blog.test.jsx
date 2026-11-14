import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Blog from "./Blog"

const blog = {
  title: "Test Blog",
  author: "Test Author",
  url: "https://example.com/test-blog",
  likes: 5,
  user: {
    username: "mlukkarainen",
    name: "Matti Luukkainen",
  },
}

const creator = {
  username: "mlukkarainen",
  name: "Matti Luukkainen",
  token: "test-token",
}

const otherUser = {
  username: "otheruser",
  name: "Other User",
  token: "other-token",
}

test("renders title, author, url, likes and who added the blog", () => {
  render(<Blog blog={blog} user={creator} onLike={() => {}} onDelete={() => {}} />)

  expect(screen.getByText("Test Blog")).toBeInTheDocument()
  expect(screen.getByText("Test Author")).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "https://example.com/test-blog" })).toBeInTheDocument()
  expect(screen.getByText("5 likes")).toBeInTheDocument()
  expect(screen.getByText("added by Matti Luukkainen")).toBeInTheDocument()
})

test("does not render like or delete buttons when no user is logged in", () => {
  render(<Blog blog={blog} user={null} onLike={() => {}} onDelete={() => {}} />)

  expect(screen.queryByRole("button", { name: "like" })).not.toBeInTheDocument()
  expect(screen.queryByRole("button", { name: "delete" })).not.toBeInTheDocument()
})

test("renders like button but not delete button for a user who did not create the blog", () => {
  render(<Blog blog={blog} user={otherUser} onLike={() => {}} onDelete={() => {}} />)

  expect(screen.getByRole("button", { name: "like" })).toBeInTheDocument()
  expect(screen.queryByRole("button", { name: "delete" })).not.toBeInTheDocument()
})

test("renders like and delete buttons for the creator of the blog", () => {
  render(<Blog blog={blog} user={creator} onLike={() => {}} onDelete={() => {}} />)

  expect(screen.getByRole("button", { name: "like" })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "delete" })).toBeInTheDocument()
})

test("calls the like handler twice when the like button is clicked twice", async () => {
  const onLike = vi.fn()
  const actor = userEvent.setup()
  render(<Blog blog={blog} user={creator} onLike={onLike} onDelete={() => {}} />)

  await actor.click(screen.getByRole("button", { name: "like" }))
  await actor.click(screen.getByRole("button", { name: "like" }))

  expect(onLike.mock.calls).toHaveLength(2)
})
