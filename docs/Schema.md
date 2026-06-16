# Schema

> 本文件定义当前站点数据结构。任何字段新增、删除、重命名或语义变化，都必须同步更新本文件、`docs/API.md`、`docs/TestCases.md` 和 `docs/DecisionLog.md`。

## 1. 顶层结构

```ts
type SiteData = {
  hero: HeroContent;
  experiences: Experience[];
  projects: Project[];
  strengths: Strength[];
  contact: Contact;
};
```

当前默认数据定义在 `src/App.jsx` 的 `initialData`。

## 2. HeroContent

```ts
type HeroContent = {
  name: string;
  title: string;
  intro: string;
  ctas: HeroCta[];
  stats: HeroStat[];
};
```

字段说明：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `name` | string | 是 | 首屏姓名，默认 `AARON`。 |
| `title` | string | 是 | 首屏职业标题，默认 `PRODUCT MANAGER`。 |
| `intro` | string | 是 | 首屏简介，建议不超过 120 字。 |
| `ctas` | HeroCta[] | 是 | 首屏按钮。 |
| `stats` | HeroStat[] | 是 | 首屏统计卡片。 |

```ts
type HeroCta = {
  label: string;
  type: "primary" | "secondary";
};

type HeroStat = {
  value: string;
  label: string;
  icon?: unknown;
};
```

注意：

- `icon` 当前为 React 图标引用，不能直接跨后端序列化；后续真实 API 应改为字符串枚举。
- `reviveSiteData` 会用 `initialData` 中的图标补齐缺失引用。

## 3. Experience

```ts
type Experience = {
  id: string;
  startDate: string;
  endDate: string;
  company: string;
  role: string;
  bullets: string[];
};
```

字段说明：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | string | 是 | 经历唯一标识。 |
| `startDate` | string | 是 | 开始时间，当前格式如 `2021.05`。 |
| `endDate` | string | 是 | 结束时间，当前可为 `至今`。 |
| `company` | string | 是 | 公司或组织名称。 |
| `role` | string | 是 | 职位名称。 |
| `bullets` | string[] | 是 | 职责与成果描述。 |

## 4. Project

```ts
type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  metrics: Metric[];
  background: string[];
  role: string[];
  actions: string[];
  results: string[];
};
```

字段说明：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | string | 是 | 项目唯一标识。 |
| `index` | string | 是 | 项目序号，如 `01`。 |
| `title` | string | 是 | 项目名称。 |
| `subtitle` | string | 是 | 项目副标题。 |
| `description` | string | 是 | 项目卡片简介。 |
| `tags` | string[] | 是 | 项目标签。 |
| `image` | string | 是 | 项目图片路径。 |
| `metrics` | Metric[] | 是 | 指标卡片。 |
| `background` | string[] | 是 | 项目背景。 |
| `role` | string[] | 是 | 我的角色。 |
| `actions` | string[] | 是 | 关键动作。 |
| `results` | string[] | 是 | 项目成果。 |

```ts
type Metric = {
  value: string;
  label: string;
};
```

## 5. Strength

```ts
type Strength = {
  index: string;
  title: string;
  description: string;
  icon?: unknown;
  highlighted?: boolean;
};
```

字段说明：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `index` | string | 是 | 优势序号，如 `01`。 |
| `title` | string | 是 | 优势标题。 |
| `description` | string | 是 | 优势说明。 |
| `icon` | unknown | 否 | 当前为 React 图标引用。 |
| `highlighted` | boolean | 否 | 是否默认高亮。 |

注意：

- 当前前台默认第 2 个优势高亮。
- 后续如果让 `highlighted` 真正控制前台默认高亮，需要同步更新实现和测试。

## 6. Contact

```ts
type Contact = {
  phone: string;
  wechat: string;
  email: string;
  targetRole: string;
  city: string;
};
```

字段说明：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `phone` | string | 是 | 手机号，可脱敏展示。 |
| `wechat` | string | 是 | 微信号。 |
| `email` | string | 是 | 邮箱，后台保存和发布前必须校验格式。 |
| `targetRole` | string | 是 | 求职方向。 |
| `city` | string | 是 | 城市与沟通范围。 |

## 7. SiteConfig

```ts
type SiteConfig = {
  seoTitle: string;
  seoDescription: string;
  status?: string;
  version?: string;
  robots?: string;
};
```

当前存储 key：`aaron-site-config`。

字段说明：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `seoTitle` | string | 是 | 前台 `document.title`。 |
| `seoDescription` | string | 是 | 前台 meta description。 |
| `status` | string | 否 | 后台显示的站点状态。 |
| `version` | string | 否 | 后台显示版本。 |
| `robots` | string | 否 | 索引策略。 |

## 8. Storage Keys

```ts
const PUBLISHED_DATA_KEY = "aaron-published-site-data";
const DRAFT_DATA_KEY = "aaron-draft-site-data";
const SITE_CONFIG_KEY = "aaron-site-config";
```

规则：

- 前台只读 `PUBLISHED_DATA_KEY`。
- 后台编辑写入 `DRAFT_DATA_KEY`。
- 发布时将草稿写入 `PUBLISHED_DATA_KEY`。
- SEO 配置写入 `SITE_CONFIG_KEY`。

## 9. 数据迁移规则

如果需要改字段：

1. 先更新本文件。
2. 在 `docs/API.md` 写明接口兼容方式。
3. 在 `docs/DecisionLog.md` 记录原因和影响范围。
4. 在代码中提供兼容旧数据的恢复逻辑。
5. 更新 `docs/TestCases.md` 和 `docs/AcceptanceCriteria.md`。
