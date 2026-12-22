<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/brand-lockup-dark.svg" />
    <img src="assets/brand/brand-lockup.svg" alt="Empower Your PRD" width="760" />
  </picture>
</p>

<p align="center">
  <a href="https://github.com/Joshuazhang99662200/empoweryourprd/stargazers"><img src="https://img.shields.io/github/stars/Joshuazhang99662200/empoweryourprd?style=flat-square&color=6c805d" alt="GitHub stars" /></a>
  <img src="https://img.shields.io/badge/Agent%20Skill-prd--workbench-6c805d?style=flat-square" alt="Agent Skill" />
  <img src="https://img.shields.io/badge/Output-Interactive%20Review%20Package-6c805d?style=flat-square" alt="Output" />
  <img src="https://img.shields.io/badge/License-MIT-6c805d?style=flat-square" alt="MIT License" />
</p>

<details name="readme-language">
<summary><strong>简体中文</strong></summary>

**把零散的产品资料整理成一套可交互、可逐页评审的 Web 应用方案。**

这是一款适用于不同行业的开源工作台。每个页面都配有交互式原型，评审时可以对照查看产品需求、实现规格、变更记录和验收条件。

## 能产出什么

- **产品需求（PRD）** 说明谁会在什么场景下使用页面，以及希望达成的目标。
- **实现规格（Spec）** 说明触发条件、系统响应、校验规则、权限、数据持久化和异常边界。
- **变更记录（Changes）** 对照原始材料中的行为与拟议方案，记录修改理由和待决事项。
- **验收条件（Acceptance）** 把目标拆成可复现的成功路径、权限检查和边界测试。
- **状态链接（State links）** 将流程状态关联到页面和原型中的具体位置。跳转仅在本地完成，不发送数据，也不修改后端状态。

将示例输入替换为自己的产品资料即可使用。整理时，请把原始材料中有据可查的事实和改进建议分开记录。

## 如何运作

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/prd-workflow-zh-CN-dark.svg" />
    <img src="assets/diagrams/prd-workflow-zh-CN.svg" alt="PRD 工作台从产品资料到页面级规格、交互评审与校验的流程" width="1000" />
  </picture>
</p>

## 交互演示

[下载独立 HTML 演示文件](https://github.com/Joshuazhang99662200/empoweryourprd/raw/refs/heads/main/examples/demo.html)，用浏览器打开即可。无需启动服务器、安装软件或联网。

随附的 Team Planner 示例包含三个页面。你可以在 PRD、Spec、Changes 和 Acceptance 之间切换，也可以打开 **State map**（状态图）跳转到其他页面。评审勾选只在本地生效，不会修改后端数据。

## 开始使用

### 安装为 Skill

在 Codex 或其他兼容的 Agent 环境中，将仓库复制或克隆到本地技能目录。请将命令中的 `<your-fork-url>` 替换成你的仓库地址。

```powershell
git clone <your-fork-url> "$env:USERPROFILE\\.codex\\skills\\prd-workbench"
```

可复用的执行说明位于 [`skills/prd-workbench/SKILL.md`](skills/prd-workbench/SKILL.md)。从仓库根目录发现技能的工具可以直接读取 [`SKILL.md`](SKILL.md)。[`agents/openai.yaml`](agents/openai.yaml) 提供 Agent 所需的元数据。

### 快速启动

应用本身无需额外的运行时依赖，也不需要联网。以下命令使用 Node.js 构建和校验示例，并通过 Python 启动本地服务器。

```text
node scripts/build.mjs
node scripts/validate.mjs
python -m http.server 8080
```

启动后打开 `http://localhost:8080/app/`。应用读取 [`examples/output.json`](examples/output.json)，可以离线使用。

评审包包含多个页面时，通过顶部页面栏切换页面。点击 **State map**，即可查看每条 `stateLinks` 对应的本地跳转入口。跳转只会切换当前页面并更新网址中的哈希片段，不会提交流程状态变更或调用服务。

可以为符合输入格式的资料指定单独的输出文件。以下命令以多页面示例为例。

```text
node scripts/build.mjs --input examples/multi-page-input.json --output examples/multi-page-output.json
node scripts/validate.mjs --input examples/multi-page-output.json
```

## 输入模板

从 [`templates/input.template.json`](templates/input.template.json) 开始，按四个层次组织资料。

1. `product` 说明产品和预期目标。
2. `sourceNotes` 保存原始观察记录及其出处。
3. `screens` 按页面或流程步骤归类资料。
4. 每个页面分别记录现有行为、拟议行为、待确认问题、规格条目、验收思路、原型定位目标和来源编号。

未经确认的假设保留在 `openQuestions` 中，待负责人决策后再写入正式规则。

## 输出模板

[`templates/output.template.json`](templates/output.template.json) 展示应用读取的标准数据结构。[`docs/output-contract.md`](docs/output-contract.md) 用文字说明各项输出约定。

[`scripts/build.mjs`](scripts/build.mjs) 在本地生成输出。该过程不会发起网络请求，也不会添加客户记录或评审勾选标记。

## 示例

- [`examples/input.json`](examples/input.json) 和 [`examples/output.json`](examples/output.json) 组成最小可运行示例。
- [`examples/multi-page-input.json`](examples/multi-page-input.json) 展示由三个页面组成的流程。运行上面的多页面构建命令即可生成 `multi-page-output.json`。
- [`templates/README.template.md`](templates/README.template.md) 提供可供衍生项目复用的 README 模板。

## 仓库目录

| 路径 | 用途 |
| --- | --- |
| `app/` | 离线评审界面，包含原型、产品需求、实现规格、变更记录和验收条件 |
| `skills/prd-workbench/` | 可复用的 Agent 工作流 |
| `templates/` | 输入、输出和 README 模板 |
| `examples/` | 单页面与多页面示例数据 |
| `scripts/` | 构建和校验命令 |
| `docs/` | 输出约定与发布检查清单 |
| `agents/` | 用于发现技能的元数据 |

## 发布前校验

```text
node scripts/build.mjs
node scripts/validate.mjs
node scripts/build.mjs --input examples/multi-page-input.json --output examples/multi-page-output.json
node scripts/validate.mjs --input examples/multi-page-output.json
```

GitHub Actions 也会执行这些检查。创建发行版或发布自己的分支版本前，请逐项核对 [`docs/release-checklist.md`](docs/release-checklist.md)。

## 参与贡献

请参阅 [`CONTRIBUTING.md`](CONTRIBUTING.md)。示例使用虚构数据，保留来源引用以便追溯。调整输出约定时，请同步更新模板。

## 许可证

本项目采用 [MIT 许可证](LICENSE)。

</details>

<details name="readme-language" open>
<summary><strong>English</strong></summary>

**From raw product material to a reviewable web-app package.**

An open-source, domain-neutral workbench. Each screen keeps the PRD, implementation spec, change record, and acceptance conditions together with a small interactive preview.

## What it produces

- **PRD** explains who uses a screen, when they use it, and the outcome they need.
- **Spec** describes triggers, system responses, validation, permissions, persistence, and error boundaries.
- **Changes** records supplied behavior, proposed behavior, rationale, and open decisions.
- **Acceptance** turns the target into reproducible success, permission, and boundary checks.
- **State links** connect workflow states to screens and preview targets without sending data or mutating a backend.

The repository is intentionally generic. Replace the sample input with your own product material and keep source facts separate from proposals.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/prd-workflow-dark.svg" />
    <img src="assets/diagrams/prd-workflow.svg" alt="PRD workbench: product material, screen-level specification, interactive review and validation" width="1000" />
  </picture>
</p>

## Interactive demo

[Download the standalone HTML demo](https://github.com/Joshuazhang99662200/empoweryourprd/raw/refs/heads/main/examples/demo.html) and open it in your browser. No server, installation, or network connection is needed.

The bundled Team Planner example includes three screens. Switch between PRD, Spec, Changes, and Acceptance; open the State map to navigate between screens. Review marks are local and do not change a backend.

## Getting started

### Install as a Skill

For Codex or another compatible agent environment, copy or clone this repository into the local skills directory.

```powershell
git clone <your-fork-url> "$env:USERPROFILE\\.codex\\skills\\prd-workbench"
```

The reusable instructions are in [`skills/prd-workbench/SKILL.md`](skills/prd-workbench/SKILL.md). The root [`SKILL.md`](SKILL.md) is included for tools that discover Skills from the repository root. [`agents/openai.yaml`](agents/openai.yaml) provides agent metadata.

### Quick start

The project has no runtime dependency or network requirement.

```text
node scripts/build.mjs
node scripts/validate.mjs
python -m http.server 8080
```

Open `http://localhost:8080/app/` after starting the server. The app reads [`examples/output.json`](examples/output.json) and works offline.

For a multi-page package, the screen strip switches pages and the **State map** button renders each `stateLinks` entry as a local jump. A jump changes the selected screen and URL hash. It does not submit a transition or call a service.

Build any compatible input package into a separate output file.

```text
node scripts/build.mjs --input examples/multi-page-input.json --output examples/multi-page-output.json
node scripts/validate.mjs --input examples/multi-page-output.json
```

## Input template

Start from [`templates/input.template.json`](templates/input.template.json). It contains four layers.

1. `product` identifies the product and the intended outcome.
2. `sourceNotes` preserves supplied observations and where they came from.
3. `screens` groups material by screen or workflow step.
4. Each screen includes the current behavior, proposed behavior, open questions, spec rows, acceptance ideas, preview targets, and source ids.

Do not turn an unresolved assumption into a confirmed rule. Keep it in `openQuestions` until an owner decides it.

## Output template

[`templates/output.template.json`](templates/output.template.json) shows the normalized shape consumed by the app. [`docs/output-contract.md`](docs/output-contract.md) describes the contract in plain language.

The output is generated locally by [`scripts/build.mjs`](scripts/build.mjs). It contains no network calls and does not add customer records or reviewer check marks.

## Examples

- [`examples/input.json`](examples/input.json) and [`examples/output.json`](examples/output.json) are the smallest working example.
- [`examples/multi-page-input.json`](examples/multi-page-input.json) demonstrates a three-screen workflow. Build it with the command above to create `multi-page-output.json`.
- [`templates/README.template.md`](templates/README.template.md) is a reusable README skeleton for a derived project.

## Repository layout

| Path | Purpose |
| --- | --- |
| `app/` | Offline review surface with prototype, PRD, Spec, Changes, and Acceptance tabs |
| `skills/prd-workbench/` | Reusable agent workflow |
| `templates/` | Input, output, and README templates |
| `examples/` | Single-page and multi-page fixtures |
| `scripts/` | Build and validation commands |
| `docs/` | Output contract and release checklist |
| `agents/` | Agent discovery metadata |

## Validate before publishing

```text
node scripts/build.mjs
node scripts/validate.mjs
node scripts/build.mjs --input examples/multi-page-input.json --output examples/multi-page-output.json
node scripts/validate.mjs --input examples/multi-page-output.json
```

The same checks run in GitHub Actions. Use [`docs/release-checklist.md`](docs/release-checklist.md) before creating a release or publishing a fork.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Keep examples synthetic, preserve source traceability, and update the templates when the output contract changes.

## License

MIT. See [`LICENSE`](LICENSE).

</details>
