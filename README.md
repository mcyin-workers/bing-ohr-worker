# Bing 主页壁纸代理器 - Cloudflare Workers

一个用于代理和缓存 Bing 每日主页壁纸（Bing Wallpaper of the Day）的 Cloudflare Worker。

## 功能特性

- 📸 代理 Bing 每日高清主页壁纸
- 🌍 支持国际版（www.bing.com）和中国版（cn.bing.com）
- ⚡ 长期缓存（1年），提升加载速度
- 🔄 自动处理不同分辨率和格式
- 🌐 支持跨域访问（CORS）
- 🛡️ 错误处理和日志记录

## 工作原理

该 Worker 监听 HTTP 请求，当请求路径匹配特定格式时，会将请求转发到 Bing 的壁纸服务器，并对响应进行优化：

1. 匹配 URL 格式：`/bing-ohr/[id].jpg` 或 `/bing-ohr/cn/[id].jpg`
2. 提取壁纸 ID 和可选的区域标识（cn）
3. 构建目标 URL，指向 Bing 壁纸服务器
4. 转发请求并获取响应
5. 设置优化的缓存策略和 CORS 头
6. 返回处理后的响应

## 部署说明

### 环境要求

- Cloudflare 账号
- Node.js 和 npm（用于使用 Wrangler CLI）

### 部署步骤

1. 克隆或下载本项目

2. 安装 Wrangler CLI（如果尚未安装）：
   ```bash
   npm install -g wrangler
   ```

3. 登录 Cloudflare：
   ```bash
   wrangler login
   ```

4. 部署 Worker：
   ```bash
   wrangler deploy
   ```

5. 配置自定义域（可选）
   - 在 Cloudflare 仪表板中，为 Worker 添加自定义域

## 使用方法

### 基本用法

```
https://your-worker-domain/bing-ohr/[image-id].jpg
```

### 中国版 Bing

```
https://your-worker-domain/bing-ohr/cn/[image-id].jpg
```

### 示例

获取国际版 Bing 高清主页壁纸：
```
https://your-worker-domain/bing-ohr/CathedralRock_ZH-CN7311070878_UHD.jpg
```

获取中国版 Bing 高清主页壁纸：
```
https://your-worker-domain/bing-ohr/cn/CathedralRock_ZH-CN7311070878_UHD.jpg
```

## 技术细节

### URL 格式

支持以下 URL 格式：
- `/bing-ohr/[image-id].jpg` - 国际版 Bing
- `/bing-ohr/cn/[image-id].jpg` - 中国版 Bing

### 缓存策略

- 缓存时间：31536000 秒（1年）
- 缓存控制：`public, max-age=31536000, immutable`
- 确保壁纸资源长期缓存，减少重复请求

### CORS 支持

- 允许所有来源访问：`Access-Control-Allow-Origin: *`
- 支持的 HTTP 方法：`GET, HEAD, OPTIONS`

## 代码结构

```
bing-ohr-worker/
├── worker.js          # 主 Worker 代码
├── wrangler.toml      # Wrangler 配置文件（需自行创建）
└── README.md          # 项目说明文档
```

## 配置示例（wrangler.toml）

```toml
name = "bing-ohr-worker"
main = "worker.js"
compatibility_date = "2024-01-01"

[[env.production]]
binding = "PRODUCTION"
value = true
```

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 注意事项

- 该项目仅用于学习和研究目的
- 请遵守 Bing 的使用条款和版权规定
- 请勿用于商业用途
