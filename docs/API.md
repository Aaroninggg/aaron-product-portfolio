# API

> 当前项目未接入真实后端。本文件定义现有本地数据协议，以及后续接入真实 API 时必须保持的请求、响应和字段语义。

## 1. 当前实现方式

当前前后台联动使用 `localStorage` 和浏览器事件。

| Key / Event | 类型 | 说明 |
|---|---|---|
| `aaron-published-site-data` | localStorage | 前台读取的已发布站点数据。 |
| `aaron-draft-site-data` | localStorage | 后台维护中的草稿数据。 |
| `aaron-site-config` | localStorage | SEO、状态、版本、索引策略等站点配置。 |
| `aaron-admin` | localStorage | Mock 登录态。 |
| `aaron-site-published` | CustomEvent | 发布后通知前台同步已发布数据。 |
| `aaron-site-config` | CustomEvent | SEO / 站点设置更新后通知前台同步配置。 |

## 2. 通用响应格式

后续如接入真实接口，统一响应格式必须为：

```json
{
  "code": 0,
  "message": "success",
  "data": {}
}
```

错误响应：

```json
{
  "code": 400,
  "message": "请求参数错误",
  "data": null
}
```

## 3. 当前本地操作协议

### 3.1 读取已发布内容

当前函数：`readStoredData(PUBLISHED_DATA_KEY, initialData)`

行为：

1. 从 `aaron-published-site-data` 读取 JSON。
2. 如果不存在或解析失败，回退到 `initialData`。
3. 通过 `reviveSiteData` 修复缺失字段和图标引用。

等价后端接口建议：

```txt
GET /api/site/published
```

响应：

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "siteData": {}
  }
}
```

### 3.2 读取草稿内容

当前函数：`readStoredData(DRAFT_DATA_KEY, data)`

等价后端接口建议：

```txt
GET /api/admin/site/draft
```

要求：

- 需要管理员登录。
- 读取失败时不得覆盖已发布内容。

### 3.3 保存草稿

当前函数：`persistData(DRAFT_DATA_KEY, draft)`

等价后端接口建议：

```txt
PUT /api/admin/site/draft
```

请求体：

```json
{
  "siteData": {}
}
```

响应：

```json
{
  "code": 0,
  "message": "草稿已保存",
  "data": {
    "draftVersion": "string",
    "updatedAt": "ISO-8601"
  }
}
```

关键规则：

- 保存草稿不得影响前台已发布内容。
- 保存前必须执行基础字段校验。

### 3.4 发布内容

当前行为：

1. 校验草稿。
2. `setData(draft)`。
3. 写入 `aaron-published-site-data`。
4. 保留 `aaron-draft-site-data`。
5. 更新站点状态。
6. 弹出“发布成功，前台内容已更新。”。

等价后端接口建议：

```txt
POST /api/admin/site/publish
```

请求体：

```json
{
  "draftVersion": "string",
  "operator": "admin"
}
```

响应：

```json
{
  "code": 0,
  "message": "发布成功",
  "data": {
    "publishedVersion": "string",
    "publishedAt": "ISO-8601"
  }
}
```

关键规则：

- 发布必须二次确认。
- 发布后前台读取已发布内容。
- 发布失败不得污染已发布内容。

### 3.5 更新站点配置

当前函数：`updateSiteConfig(field, value)`

等价后端接口建议：

```txt
PATCH /api/admin/site/config
```

请求体：

```json
{
  "seoTitle": "Aaron | Product Manager",
  "seoDescription": "Aaron 产品经理 / 产品总监求职网站，聚焦医疗科技、AI 产品、企业软件和产品落地能力。",
  "status": "已发布",
  "version": "v2.4.1",
  "robots": "允许索引"
}
```

前台要求：

- 同步 `document.title`。
- 同步 `meta[name="description"]`。

## 4. 登录协议

当前为前端 Mock：

```txt
账号：admin
密码：admin123
登录态：localStorage["aaron-admin"] = "1"
```

后续接口建议：

```txt
POST /api/admin/login
POST /api/admin/logout
GET /api/admin/session
```

登录请求：

```json
{
  "account": "admin",
  "password": "admin123",
  "remember": true
}
```

登录响应：

```json
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "token": "mock-token",
    "user": {
      "name": "Aaron",
      "role": "admin"
    }
  }
}
```

## 5. 上传协议

当前只使用 `URL.createObjectURL(file)` 做本地预览，不持久化文件。

约束：

- 支持 JPG / PNG。
- 最大 5MB。
- Hero 背景建议 1920 x 1080。
- 项目封面建议 16:9。
- 二维码建议正方形 PNG。

后续接口建议：

```txt
POST /api/admin/assets
```

响应：

```json
{
  "code": 0,
  "message": "上传成功",
  "data": {
    "url": "/assets/example.png",
    "name": "example.png",
    "size": 1024,
    "mimeType": "image/png"
  }
}
```

## 6. 错误码建议

| code | message | 场景 |
|---:|---|---|
| 0 | success | 成功 |
| 400 | 请求参数错误 | 字段缺失或格式错误 |
| 401 | 未登录 | 访问后台接口但未登录 |
| 403 | 无权限 | 登录用户无权限 |
| 404 | 资源不存在 | 数据或文件不存在 |
| 409 | 数据版本冲突 | 草稿版本过旧 |
| 500 | 服务异常 | 未预期错误 |

## 7. 兼容要求

后续接入真实 API 时，必须保持：

- 前台读取已发布内容。
- 后台编辑草稿内容。
- 发布后前台更新。
- 字段结构兼容 `docs/Schema.md`。
- 任何字段变更都必须更新 `docs/Schema.md` 和 `docs/DecisionLog.md`。
