# Version One · Complete Broadsheet SVG Kit

这套资产对应主页版本一：三个入口仍属于原来的内容区域，而不是独立的三张 Column 卡片。它现在包含“故事窗系统 + 报纸骨架 + 内容微件”，可用 HTML/CSS 和真实文字、照片拼回完整主页。

## 文件

- `portal-work.svg`：附着在左侧履历区上沿，目标 `/work-log`
- `portal-life.svg`：附着在右上生活卡片右上沿，目标 `/life-notes`
- `portal-photo.svg`：附着在右下照片区右上沿，目标 `/photo-diary`
- `label-work-log.svg`：Work Log 独立撕纸入口便签
- `label-life-notes.svg`：Life Notes 独立撕纸入口便签
- `label-photo-diary.svg`：Photo Diary 独立撕纸入口便签
- `story-entry-outline.svg`：内容区的错版印刷描边；用 CSS 变量 `--story-accent` 换色
- `editorial-sparkles.svg`：可单独定位和轻微闪烁的装饰层
- `dotted-guide.svg`：用于讲故事动线，不要作为三个入口的主导航
- `broadsheet-outer-frame.svg`、`broadsheet-rules.svg`、`newsprint-dot-grid.svg`：页面外框、横向规则与纸张点阵
- `column-flag.svg`、`tri-color-register-rule.svg`、`utility-button-frame.svg`、`editorial-icons.svg`：栏目旗标、三色套印线与顶部工具条
- `story-badge-work.svg`、`story-badge-life.svg`、`story-badge-photo.svg`：三个入口的 01 / 02 / 03 编号章
- `card-outline-work.svg`、`card-outline-life.svg`、`card-outline-photo.svg`：三块入口所属内容区域的彩色错版描边
- `timeline-rail.svg`、`finance-bookmark.svg`、`life-audio-wave.svg`：履历时间轴、金融卡书签和生活卡声波
- `polaroid-frame.svg`、`pushpin-blue.svg`、`pushpin-red.svg`、`pushpin-yellow.svg`、`gallery-heading-ornaments.svg`：照片墙拍立得、图钉与标题装饰
- `botanical-sprig.svg`：右下角的枝叶装饰

所有 SVG 的画布背景均透明。窗框、窗台、纸条、文字、闪光和描边是真矢量；人物保留为透明 PNG 并已用 Data URI 内嵌在 SVG 文件中，以避免低质量自动描摹。每个 SVG 都是可独立搬运的单文件资产，不依赖站点中的原 PNG 路径。真实的中英文内容与照片应由 HTML 传入，避免文字在 SVG 中不可编辑。

## HTML 使用

```html
<a class="story-portal story-portal--work" href="/work-log" aria-label="进入 Work Log">
  <img src="/design-assets/version-one/portal-work.svg" alt="" />
</a>
```

```css
.story-portal { position: absolute; z-index: 8; display: block; }
.story-portal img { display: block; width: 100%; height: auto; }
.story-portal--work { top: -96px; left: 9px; width: 380px; }
.story-portal--life { top: -94px; right: -2px; width: 210px; }
.story-portal--photo { top: -88px; right: 14px; width: 340px; }
.story-portal:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) { .story-portal { transition: none; } }
```

## 动效分层

SVG 内的主要层都带有稳定 `id` 和 `data-layer`：`window`、`character`、`character-foreground`、`sill`、`label`、`sparkles`。如果需要分别控制这些层，建议把 SVG inline 到 HTML；使用普通 `<img>` 时则对整个组件做位移、缩放或透明度动画。

三个独立入口便签也分别提供 `print-shadow`、`torn-paper`、`arrow-line` 和 `label-text` 图层，可在 inline SVG 中单独改色或制作按压反馈。

不要给页面添加开场动画。仅在 hover/focus 或安静的 idle 状态下使用 0–3px 位移，持续时间 180–280ms，并为 `prefers-reduced-motion` 关闭循环动画。
