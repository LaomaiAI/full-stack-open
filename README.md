# full-stack-open
My solutions for the University of Helsinki Full Stack Open course.

## Part 2

- part2/courseinfo - exercises 2.1-2.5: rendering a collection of courses, total exercises, separate Course module.
- part2/phonebook - exercises 2.6-2.17: phonebook with filtering, adding, updating, deleting, json-server backend and notifications. Run the backend with npm run server (port 3001) and the app with npm run dev.
- part2/countries - exercises 2.18-2.20: country search with REST Countries data and OpenWeatherMap weather. Copy countries/.env.example to countries/.env and add a free VITE_WEATHER_API_KEY to enable weather; the key is never committed.

## Part 3

- part3/phonebook - exercises 3.1-3.22: phonebook backend (Node.js + Express + Mongoose + MongoDB Atlas), morgan logging, validation (name min. 3 chars, phone number min. 8 chars and NN-NNNNNN / NNN-NNNNNNNN format), ESLint, frontend production build served by the backend. Run with `npm start` (port 3001, needs MONGODB_URI in .env, never committed).
- Deployed application: https://full-stack-open-vnld.onrender.com

## Part 4

- part4/bloglist - exercises 4.1-4.23: blog list backend (Node.js + Express + Mongoose + MongoDB) with Vitest/Supertest tests, user administration and token authentication. Run `npm test` in part4/bloglist (needs a test MongoDB, see part4/bloglist/README.md).

## Part 5

- 博客前端：`part5/bloglist-frontend`（登录、创建博客、点赞、删除、按点赞数排序，React Router 路由，Material UI 样式）
- 端到端测试：`part5/bloglist-e2e`（Playwright）
- 后端补充：`part4/bloglist` 增加测试模式启动脚本与仅测试模式可用的数据库重置接口 `POST /api/testing/reset`；新建博客接口返回填充了创建者信息的博客

测试：前端组件测试 6 个通过、后端测试 36 个通过、端到端测试 8 个通过，前后端 ESLint 均干净。
