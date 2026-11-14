# Blog list 前端

第 5 部分的博客前端：登录、创建博客、点赞、删除、按点赞数排序，使用 React Router 路由与 Material UI 样式。

## 运行

后端在 part4/bloglist，本地 MongoDB 需要先启动（见 part4/bloglist/README.md）。

```bash
cd part5/bloglist-frontend
npm install
npm run dev
```

打开 http://localhost:5173，开发服务器把 /api 代理到 http://localhost:3003。

## 路由

- `/` 博客列表，按点赞数从高到低排序
- `/blogs/:id` 单篇博客：链接、点赞数、点赞按钮、创建者可见的删除按钮
- `/login` 登录页
- `/create` 新建博客页，仅登录用户可见，未登录会跳转到登录页

## 登录

登录后 token 保存在 localStorage（键名 loggedBlogappUser），刷新后仍保持登录；导航栏可退出登录。登录失败会显示 wrong username or password。

## 脚本

- `npm run dev` 开发服务器
- `npm run build` 生产构建
- `npm test` 组件测试（Vitest + Testing Library）
- `npm run lint` ESLint 检查

## 练习

完成 5.1–5.31：登录与持久化（5.1–5.2）、新建博客与通知（5.3–5.4）、Togglable 与 BlogForm（5.5–5.6）、博客详情、点赞、排序与删除（5.7–5.11）、ESLint（5.12）、组件测试（5.13–5.16）、路由（5.24–5.28）与 Material UI 样式（5.29–5.31）。端到端测试在 part5/bloglist-e2e（5.17–5.23）。

说明：5.5 的 Togglable 组件在 5.26 改为独立的创建博客路由后不再使用；5.13–5.15 的博客组件测试按 5.27 的要求改为单篇博客视图的版本。
