# 尖塔手札

[打开 GitHub Pages](https://yczhu-cs.github.io/spire-deck-journal/) · [构筑数据](./builds.ts) · [版本卡池与组件](./guide.ts)

iPad 使用 Safari 打开链接，在分享菜单选择「添加到主屏幕」。无需电脑保持开机。浏览器之间不会同步牌组。在原设备点「存档 → 导出 JSON」，将文件传到 iPad 后在新页面导入。授权图片需在 iPad 另行导入。建议在主屏幕方式打开后导入，避免 Safari 标签和主屏幕应用使用独立数据区。

当前站点从 main 分支的 docs 目录发布。更新时运行 npm run build，将 dist 的内容同步至 docs，保留 docs/.nojekyll 和 STS2-LICENSE.txt，提交 docs 与源文件即可。

## 流派数据

builds.ts 含两代 9 职业的 37 个目标方案。每条依次定义最低运转位、理想补充位、可选换件、前期过渡、启动条件、三幕策略与建议总量。星号表示数量，加号表示升级。guide.ts 负责范围、功能职责、权重和明确的替换差距。理想示例逐张列出保留的基础牌，候选不用全拿。两份完成度都以方案为参照，不是胜率。核心仅看关键牌数量与必要升级，完整构筑计入理想配额，替代打折，冗余牌不加分。


本地 React 18 + TypeScript + Vite 应用。无需账号或 API 密钥。项目以中文使用，运行时从本地打包的快照读取卡牌。

## 开发

使用 Node 18 或 20，在项目根目录依次执行 npm ci 和 npm run dev。打开 http://127.0.0.1:5177/ 。如果 Windows 限制 PowerShell 执行脚本，使用 npm.cmd。

- npm run check 做 TypeScript 检查。
- 开着开发服务，在另一终端运行 npm test。需要已安装的 Chrome。Playwright 使用独立浏览器上下文，验证职业、流派、卡池引用、组件得分、刷新、三选一、跳过、重置、初始牌组及多宽度溢出。
- npm run build 生成 dist，使用相对资源路径。通过 HTTP 提供 dist，直接双击 HTML 可能触发浏览器模块加载限制。
- GitHub Pages 可在 Actions 使用 Node 20 执行 npm ci 和 npm run build，然后以 actions/upload-pages-artifact 上传 dist，再用 actions/deploy-pages 发布。Vercel 选择 Vite，构建命令 npm run build，输出目录 dist。发布前确认具体数据与素材的分发权限。

## 实战使用

1. 先选游戏、职业和流派。空牌组可快速填入初始模板。按当前游戏实际情况调整起始牌。
2. 卡片的加号记入普通版。点名称查效果和替代。升级现有牌时，在详情中将普通版减一、升级版加一。卡库能搜索当前支持范围内的牌。
3. 右侧设置幕数。在抓牌决策中搜索并添加最多三张奖励。可以选择一张或跳过。奖励支持普通版本。完成度是目标组件覆盖程度，无法预测胜率。
4. 顶部存档按钮支持新建、切换、重置和 JSON 导入导出。每个存档按职业与版本分开，切换同一职业的流派复用已有牌。浏览器按来源保存，切换端口、设备或清除站点数据前先导出。导入创建独立记录。

## 数据、卡图与许可核实

- **模型与引擎**：`model.ts` 定义卡牌、遗物、流派、槽位、下位替代、玩家牌组和推荐评分；`builds.ts` 与 `guide.ts` 维护两代共 37 条构筑流派及多候选下位替代；`engine.ts` 负责职业卡池（含无色、诅咒、状态）、完整度计算、跨流派转型提示、通用强卡识别、牌组厚度惩罚与抓牌推荐排序。
- **一代卡牌库 (`one.ts`)**：覆盖 Slay the Spire v2.3.4 全部 4 职业（铁甲战士 75、静默猎手 75、故障机器人 75、观者 75）+ 35 张无色牌 + 12 张诅咒 + 5 张状态，共 **352 张**卡牌；统一费用编码（`-2` 为 X 费，`-1` 为不可打出）。可对照 [一代中文维基](https://sts.huijiwiki.com/wiki/飞剑回旋镖) 与 [slaythespire.wiki.gg](https://slaythespire.wiki.gg/)。
- **二代卡牌库 (`two.json` / `data.py`)**：来自 [vitechliu/sts2_database](https://github.com/vitechliu/sts2_database/tree/2a26a96fa4d4808c2532291f70163af2b0361beb)（代码与结构 MIT，见 `STS2-LICENSE.txt`）的 EA 0.107.1 全量 **580 张**快照；已通过 `data.py` 完整解析全部动态模板与纯关键词诅咒/状态牌（0 条残缺/待核文本），并为储君（Regent）关键星辰费用牌补充 `☆` 费用标注。社区另可参考 `nkhoit/spire-archive` 与 `ptrlrd/spire-codex`（PolyForm Noncommercial 1.0.0）。
- **卡图素材使用权限核实**：
  - 依据 Mega Crit 官方 Content Policy，原版游戏卡图、立绘及美术素材版权归 Mega Crit, LLC 所有，**无**可自由再分发的开源官方卡图包。
  - 社区 Wiki（如 `slaythespire.wiki.gg` / `sts.huijiwiki.com`）文字条目采用 CC BY-SA 4.0，但游戏原图版权仍归 Mega Crit，且 wiki.gg 限制直接外链。
  - 因此本应用实现了完整的五层卡图机制：
    1. **按卡牌 ID 自动匹配本地导入图片**（`artwork.tsx` + `images.ts` IndexedDB），忽略大小写/空格/下划线/连字符，兼容英文名匹配。
    2. **引用允许外链的 HTTPS 卡图**，须附带非空 `permission` 许可说明，外链加载失败时自动回退占位图。
    3. **独立卡图映射表 (`card-images.json`)**，支持按版本与 `卡牌ID` 或 `职业/卡牌ID` 批量维护，并在应用内支持模板下载、JSON 批量导入与完整 `card-images.json` 导出。
    4. **默认占位图**：内置类型图标 + 稀有度色标，不阻塞构筑与抓牌决策功能。
    5. **批量导入**：顶部「卡图」支持拖拽、多文件选择、整目录导入（`webkitdirectory`）与一键清空；单卡详情支持单卡上传、删除及外链编辑。

## 验收边界

浏览器视口测试覆盖 1440、1194、1024、390 像素宽。横屏使用模拟视口，未做 iPad 实机测试。游戏不会自动上传战斗信息，当前牌组及奖励由玩家输入。
