---
title: 端口与反向代理
order: 5
---

## WebSocket 异常关闭 1006 或升级失败 {#ws-error}

`1006` 表示连接异常结束，没有收到正常关闭帧。仅凭这个编号无法确定是哪一层出了问题。先在浏览器开发者工具中打开「网络 → WS」，再创建一次房间，检查 `/api/ws/webrtc`。启用 WS 数据中继时还会用到 `/api/ws/relay`，部分版本使用 `/ws/` 前缀。

| 观察结果 | 下一步 |
| --- | --- |
| HTTPS 页面发起 `ws://` 请求 | 应使用 `wss://` 和外部域名。核对部署版本和客户端生成的地址，清除过期静态资源缓存 |
| 代理返回 200 和网页内容，或 404 | 检查 WebSocket 请求是否被静态页面的兜底路由接走，保留原路径和查询参数 |
| 400 或日志提示 Upgrade 失败 | 检查代理链各层是否转发协议升级头 |
| 403、429 | 检查访问策略、来源校验、频率限制与重试时间 |
| 502、504 | 从代理所在主机或容器检查上游服务地址、端口和进程 |
| HTTP/1.1 握手返回 101，随后固定时间断开 | 对照两端关闭时间、代理空闲超时、移动端休眠和服务重启记录 |

如果 WS 一直正常，只有 RTC 不通，转到 [P2P 排查](#p2p-fail)。参见 [MDN 关闭码说明](https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent/code)、[公网部署报 1006 #53](https://github.com/MatrixSeven/file-transfer-go/issues/53)、[HTTPS 下请求地址错误 #55](https://github.com/MatrixSeven/file-transfer-go/issues/55)。

## Nginx 怎么转发 WebSocket？ {#nginx}

以下示例适用于独立域名，Nginx 和应用运行在同一主机，应用监听 8080。先在已有 HTTPS 配置中核对这些指令，避免添加重复的 `location /`。

```nginx
# 放在 http 块中
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}
```

```nginx
# 放在该站点的 server 块中
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection $connection_upgrade;
    proxy_read_timeout 300s;
}
```

Nginx 也在容器内时，`127.0.0.1` 通常指 Nginx 容器自身。请改为同一 Docker 网络中的应用服务名和容器端口。用 `nginx -t` 检查语法，通过后按现有方式重载。重新建房，确认握手成功，测试一次小文件收发，再观察空闲后能否继续。

参考 [Nginx WebSocket 代理说明](https://nginx.org/en/docs/http/websocket.html) 和[项目中的升级失败案例 #41](https://github.com/MatrixSeven/file-transfer-go/issues/41)。

## 服务端口和路由器怎么设置？ {#ports}

文件快传默认在 8080 端口提供网页和信令。二进制可通过 `-port 18080` 修改。容器保持内部 8080 时，可用 `-p 18080:8080` 将宿主机端口改为 18080。端口映射未指定地址时可能暴露到外部网络，请先限制可访问来源。

仅在同一局域网内使用，无需给路由器做公网端口映射。使用 HTTPS 反向代理时，可以只向预期访客开放代理入口，避免同时暴露应用端口。给 Web 服务开放更多端口不能保证两台浏览器打洞成功。独立部署的 TURN 还需按它自己的配置管理端口。参见[家庭网络端口问题 #32](https://github.com/MatrixSeven/file-transfer-go/issues/32)。
