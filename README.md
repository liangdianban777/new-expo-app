# 示例 Demo 的 EAS 自动构建与发布

这个项目已经接入 EAS 的基础配置，仓库内现在包含：

- `eas.json`：定义 `development`、`preview`、`production` 三个构建 profile
- `.eas/workflows/build-preview.yml`：推送到 `main` 时自动触发预发构建
- `.eas/workflows/release.yml`：推送 `v*` tag 或手动触发时，自动构建并提交 iOS/Android 生产包

当前约定很直接：

- `preview` 和 `development` 使用 `APP_ENV=test`
- `production` 使用 `APP_ENV=production`
- 生产构建开启 `autoIncrement`

## 首次接入要做的事

仓库里还没有真实的 Expo `projectId`，所以第一次需要你在本地把项目绑定到 Expo 项目：

```bash
npx eas-cli@latest login
npx eas-cli@latest init
```

执行后，Expo 会把真实项目 ID 写回配置。这个 ID 是线上真实资源标识，不能在仓库里凭空猜。

如果你要启用自动提交到 TestFlight 和 Google Play，还需要先完成各平台凭证配置：

```bash
npx eas-cli@latest credentials
```

然后确认 App Store Connect 和 Google Play 的提交权限已经在 Expo 侧配置完成。

## 自动化规则

`main` 分支：

- 触发 `.eas/workflows/build-preview.yml`
- 自动跑双平台 `preview` 构建

`v*` tag：

- 触发 `.eas/workflows/release.yml`
- 自动分别构建 iOS 和 Android 的 `production` 包
- 构建成功后自动执行提交

如果你不想用 tag 发版，也可以在 Expo 控制台里手动触发 `Production Release` 工作流。

## 本地手动命令

```bash
npm run eas:build:preview
npm run eas:build:production
npm run eas:submit:production
```

## 建议的发布节奏

平时把测试代码合到 `main`，让 EAS 自动产出 `preview` 包。需要正式发版时，先更新版本号，再推一个 `v1.0.1` 这种 tag，EAS 就会自动走生产构建和提交流程。
