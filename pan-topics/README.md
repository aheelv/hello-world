# 网盘专题资料页 · 仓库结构

本目录对应 GitHub 仓库 `aheelv/hello-world`（`master` 分支）的发布文件，保持与线上一致的相对路径：

```
index.html                      # 站点首页：新增「网盘专题资料汇总」入口
sites.json                      # 对应 assets/sites.json：新增专题汇总条目
pan-docs/index.html             # 网盘文档资料库：顶部新增七专题汇总与子页链接
pan-topics/index.html           # 八专题汇总页
pan-topics/ai/index.html        # 人工智能资料
pan-topics/data/index.html      # 数据分析资料
pan-topics/quant/index.html     # 量化投资资料
pan-topics/ppt/index.html       # PPT模板资料
pan-topics/teaching/index.html  # 教学资料
pan-topics/health/index.html    # 健康养生资料
pan-topics/guoxue/index.html    # 国学资料
pan-topics/cultivation/index.html # 修行资料（丹道·武功·内功）
```

## 设计约定

- 八个专题页均为单文件、无外部依赖；沿用统一的统计卡、搜索/格式筛选、分类标签、分类分组条目、来源路径与页面间跳转。
- 前七个专题以「资料合集」为条目；修行资料页以文件为条目（1,489 条，已按 MD5 去重），粒度不同已在页内说明。
- 条目粒度为网盘中的「资料合集」（目录/主题组），显示名称、内容分类、文件数、主要格式、摘要和来源位置。
- **未提供真实网盘分享链接**：所有条目的链接栏统一显示「待补充」，不编造具体 URL；可依来源路径到百度网盘定位。如后续获得真实分享链接，只修改页面数据中的链接字段即可。
- 数据来源：`data/topics.json`（由 `proj-build/build_topics.py` 从网盘文档合集清单生成）；修行资料数据为 `data/cultivation.json`（`proj-build/build_cultivation.py`）。
- 页面生成：`proj-build/gen_topic_pages.py`（七专题 + 汇总）、`proj-build/gen_cultivation_page.py`（修行资料）。

## 重新生成

在项目根目录依次执行：

```
python proj-build/build_topics.py
python proj-build/gen_topic_pages.py
python proj-build/build_cultivation.py
python proj-build/gen_cultivation_page.py
```
