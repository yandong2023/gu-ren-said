# 30 天增长复盘

以正式上线次日为第 1 天。GA4 只统计正式主机，排除内部测试。GSC 选域名资源、网页搜索、完整日期，单独标明数据截止日。2026 年 11 月 12 日至 12 月 9 日的 28 天基线用于参考，做变化率对比时取等长窗口。

| 指标 | 基线 | 第 30 天目标 |
| --- | ---: | ---: |
| Google 全站曝光 / 点击 | 15 / 0 | ≥300 / ≥10 |
| 英文核心页 | 12 月 7 日 /en 已发现未收录 | 逐一检查 3 页全部收录 |
| 空结果事件 / 搜索提交事件 | 142 / 590 | <15% |
| 生成配图的独立用户 | 6 | ≥30 |
| 来自古人曰且开始制作情书的独立用户 | 无可比基线 | ≥10 |

## 搜索与复制

- 搜索总次数使用 search_submit。search_entry_typed、search_entry_default、search_entry_example、search_entry_history、search_entry_retry 分别统计手动提交、默认试用、示例、历史、空结果重试。不要把分项加到总数里。单人可能使用多个入口。
- 按 entry 拆分 search_success、search_empty 和 search_error。重试成功也会产生新的搜索，不从原空结果中扣除。中途取消的请求可能没有结束事件。
- 用 result_copy 和 result_copy_error 看原句、原句加出处和解释的复制情况。share_text_copy 单列。share_image_generate 与 card_download 分开统计。配图不再自动复制文案。
- 如需在 GA4 标准报表拆分参数，先确认事件级自定义维度 entry、intent、copy_type 是否已注册。intent 是有限规则分类，不能代表完整的搜索语义。不要导出用户原始查询文本。页面浏览包含自动采集，移除手动虚拟浏览后不宜跨版本比较 PV。

## 情书引流

古人曰看 product_referral_view 和 product_referral_click 的独立用户。Page for Us 按会话来源 gurensaid、媒介 referral、广告系列 poem_letter 筛选，查看 gift_editor_start、gift_preview、gift_publish_success 和实际支付记录。打开编辑器不计为开始，预览不计为发布。两个站点分别统计，不能把两站用户数当作逐人匹配的漏斗。

## 英文搜索

分别检查 /en、/en/topics/love、/en/q/i-love-you 的抓取时间、Google 选择的规范网址、索引状态与实际曝光。收录和排名分别记录。若 30 天后搜索、分享与制作均无明显改善，暂停扩页。
