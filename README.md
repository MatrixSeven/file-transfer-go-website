# 文件快传官网和帮助文档

本仓库维护 [file-transfer-go](https://github.com/MatrixSeven/file-transfer-go) 的官网和帮助文档。Next.js 将首页 `/` 和帮助页 `/help/` 导出为静态文件。更新内容时只需重新发布本站。

## 本地预览

使用 Node.js 22 和 Yarn Classic 1.22。

```sh
git clone https://github.com/MatrixSeven/file-transfer-go-website.git
cd file-transfer-go-website
yarn install --frozen-lockfile
NEXT_PUBLIC_APP_URL=http://localhost:8080/ yarn dev
```

访问 [官网](http://localhost:3001/) 和 [帮助](http://localhost:3001/help/)。传输应用在主仓库的 `chuan-next/` 目录中单独运行，开发模式的官网链接默认指向 3001 端口。Go 服务需在启动时设置 `CHUAN_WEBSITE_URL=http://localhost:3001/` 才会指向该开发站。

## 部署

```sh
NEXT_PUBLIC_APP_URL=https://transfer.example.org/ yarn build
yarn typecheck
```

将 `out/` 中的全部文件发布到静态托管服务，保留 `_next/`、`help/` 及各级 `index.html`。在传输服务上设置 `CHUAN_WEBSITE_URL=https://www.example.org/`，重启传输服务。访问应用下的 `/official`、`/official/help`、`/help` 即可跳到新地址。旧链接的锚点由浏览器保留，后端不会转发查询参数。

| 变量 | 设置位置 | 用途 |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | 构建官网时 | “打开应用”的目标地址，默认 `https://transfer.52python.cn/`。 |
| `NEXT_PUBLIC_SYNC_APPEARANCE` | 构建官网时 | 默认关闭。设置为 `true` 后，浏览器从上述应用公开的 `api/appearance` 加载 Logo、渐变和页脚，不携带登录凭据。应用不可达时使用默认外观。 |
| `WEBSITE_BASE_PATH` | 构建官网时 | 默认空。部署到子路径时填写如 `/official`，不要加末尾斜杠。 |
| `CHUAN_WEBSITE_URL` | Go 服务启动时 | 官网的完整根地址，可包含子路径。默认 `https://transfer.52python.cn/official/`。 |

如需沿用同域的 `/official/`，构建时设置 `WEBSITE_BASE_PATH=/official`，把 `out/` 的内容挂载到该路径。反向代理需优先将 `/official/` 及其子路径交给静态站点，其他请求交给应用。应用的 `CHUAN_WEBSITE_URL` 也要包含 `/official/`。跨域同步外观时，请使用浏览器可访问的应用地址；HTTPS 官网应搭配 HTTPS 应用。

## 维护内容

- 官网在 `src/app/page.tsx`，帮助页布局和交互在 `src/app/help/`。
- 文档放在 `content/help/`。文件名去掉数字前缀后作为章节锚点，顶部元数据中的 `order` 控制排序。二级标题写成 `## 问题描述 {#id}`，目录和本地搜索索引在构建时自动生成。重复的锚点和失效的文档内部链接会导致构建失败。
- 保留 `#p2p-fail` 和 `#desktop-fail`，传输应用在连接和桌面共享失败时会直接打开对应章节。
