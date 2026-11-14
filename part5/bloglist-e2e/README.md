# Blog list 端到端测试

第 5 部分的 Playwright 端到端测试（5.17–5.23，按 5.28 的路由改写复查）。

## 运行

```bash
cd part5/bloglist-e2e
npm install
npx playwright install chromium
npx playwright install-deps chromium
npm test
```

`npm test` 会自动启动测试模式后端（`npm run start:test`，端口 3003）与前端开发服务器（端口 5173），测试前通过 `POST /api/testing/reset` 清空数据库并创建测试用户。

也可以先手动启动后端与前端，再运行 `npm test`（已有服务会被复用）。

## 测试内容

- 登录表单可见
- 正确凭据登录成功，错误凭据登录失败并显示提示
- 登录后新建博客
- 点赞博客
- 删除自己创建的博客（接受确认框）
- 只有创建者能看到删除按钮
- 博客按点赞数从高到低排序
