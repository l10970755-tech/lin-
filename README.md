# NOVA · Personal Dev Workbench

一个面向手机与桌面的个人开发工作台。使用 React 19、TypeScript、Vite、Tailwind CSS 4、Zustand 与 Lucide 构建。

## 当前功能

- 响应式侧边导航，手机端抽屉菜单
- 深色 / 浅色主题
- 总览面板：项目、任务、完成率与文件记录统计
- 项目管理：创建、编辑、删除、状态与进度
- 任务管理：创建、删除、优先级、截止日期、状态流转与筛选
- 文件资料库：选择或拖放文件，登记文件名、大小和 MIME 类型
- 本地持久化：Zustand persist + localStorage
- JSON 备份导入 / 导出
- GitHub 仓库入口与安全提示

## 环境要求

- Node.js 20.19+ 或 22.12+
- npm 10+

## 安装与启动

```bash
npm install
npm run dev
```

Vite 会输出本地访问地址。手机与电脑处于同一局域网时，可通过开发服务器的网络地址访问。

## 检查

```bash
npm run lint
npm run test
npm run build
```

## 数据说明

项目、任务和文件记录保存在当前浏览器的 localStorage 中。文件资料库当前只保存文件元数据，不会上传或持久保存文件本体。清理浏览器站点数据可能导致记录丢失，请定期在「设置」中导出 JSON 备份。

## GitHub 仓库

目标仓库：<https://github.com/l10970755-tech/lin->

本项目不在浏览器端保存 GitHub Token。不要将任何 API Key、Token 或密码写入前端代码或提交到公开仓库。
