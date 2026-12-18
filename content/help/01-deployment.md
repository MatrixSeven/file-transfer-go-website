---
title: 自行部署
order: 4
---

本机试用可直接运行 Docker 镜像。已有服务器可选择 Docker Compose 或发布版二进制文件。两台设备只需访问同一份服务。在家庭网络中使用时，请先看 [NAS 私有部署与版本说明](#nas-setup)。

## Docker 部署 {#docker-deployment}

### 使用 Docker Compose

```bash
git clone https://github.com/MatrixSeven/file-transfer-go.git
cd file-transfer-go
docker compose up -d
docker compose ps
```

### 直接使用 Docker 镜像

```bash
docker run --rm -p 127.0.0.1:8080:8080 matrixseven/file-transfer-go:latest
```

这条命令仅供本机临时试用。请在同一台电脑打开 `http://localhost:8080`，用两个浏览器窗口测试。退出时临时容器会被移除。其他设备访问请查看[端口与访问范围](#ports)。

长期使用前，请确认所选版本的镜像标签和持久化目录，升级前备份配置与数据卷。主仓库不同分支的 Compose 文件可能拉取发布镜像或从源码构建，请先查看 `docker compose config` 的结果，不要公开其中的敏感信息。

## 官网与帮助文档 {#website}

在支持独立官网地址的版本中，仅部署传输服务时无需构建官网。如需自建官网和帮助页，请按 [file-transfer-go-website 部署说明](https://github.com/MatrixSeven/file-transfer-go-website) 构建静态站点，发布该仓库 `out/` 目录中的文件，再将传输服务的 `CHUAN_WEBSITE_URL` 设置为官网根地址并重启传输服务。

## 二进制部署 {#binary-deployment}

### 下载预编译版本

前往 [GitHub Releases 页面](https://github.com/MatrixSeven/file-transfer-go/releases/) 下载对应系统的二进制包。

**支持的平台：**

- Linux (AMD64/ARM64)
- Windows (AMD64)
- macOS (AMD64/ARM64)

### 启动服务

下载后根据实际文件名运行。以下以 Linux x86-64 和 Windows 为例。

```bash
# Linux
chmod +x file-transfer-server-linux-amd64
./file-transfer-server-linux-amd64

# Windows
.\file-transfer-server.exe
```

> **注意**
> - 首次运行可能需要防火墙授权
> - 默认端口为 8080，可通过参数修改
> - 建议在生产环境使用 systemd 等进程管理工具

## 自行构建 {#build-deployment}

### 环境要求

- Go 版本以所选分支的 `go.mod` 为准
- Node.js 22 和 Yarn Classic 1.22
- Git

### Linux x86-64 构建步骤

```bash
git clone https://github.com/MatrixSeven/file-transfer-go.git
cd file-transfer-go
./build-fullstack.sh
./dist/file-transfer-server-linux-amd64
```

> **构建注意**
> - 确保网络畅通，需要下载 Go 模块和 npm 包
> - 首次构建可能需要较长时间
> - 构建脚本会自动处理前后端的编译和打包
