# Resource Planning

## Portfolio Resource Governance

这次 Resource Planning 不只是做一张 Resource 表，而是建立一套可持续运行的 Resource Governance 机制。

成熟路径：

```text
Project -> Resource -> Capacity -> Timesheet -> Forecast -> Early Warning
```

## Governance Model

| Step | Focus | Output |
|---|---|---|
| Step 1 - Visibility | 摸清所有项目、所有人、所有人天 | Project-Resource 现状一览表 |
| Step 2 - Validation | 对比 Planning、Resource Plan、Timesheet，识别 Gap | Gap List + Owner + ETA |
| Step 3 - Early Warning | 建立 Dashboard 和预警机制 | Resource Governance Dashboard |

## Current Dashboard

Dashboard:

https://nick-lulu.github.io/lulu-resource-governance-dashboard/

## Current Analysis Scope

分析范围：

- Planning source: `计划工时按工作-STK.xlsx` 的 `Sheet3`
- Actual source: `填报工时原始数据_STK.xlsx` 的 `填报工时原始数据`
- Core team: Operation space resources
- Dedicated QA: Jade Zhang, Daisy Tang, Harry Shi, Mengyi Zhou
- Period definition: Q1 = Feb-Apr, Q2 = May-Jul, Q3 = Aug-Oct
- Conversion: 1 MD = 8 hours

## Executive Snapshot

| Period | Planned MD | Actual MD | Gap |
|---|---:|---:|---:|
| Q1 | 235.76 | 437.83 | +202.05 |
| Q2 | 426.14 | 540.93 | +114.78 |
| Q3 Forecast | 171.90 | N/A | Forecast only |

Key insight:

Q1 and Q2 show that actual effort was materially higher than planned effort. This means the current resource plan did not fully represent the real delivery load. For Q3, the forecast should include both the timesheet planning data and the manually confirmed Q3 work that has not yet been fully reflected in the timesheet plan.

## Q3 Forecast Treatment

The Q3 planned MD should include:

- System planned MD from the timesheet planning file
- Manually confirmed Q3 forecast items that are not yet fully in the timesheet plan

Current Q3 planned MD:

| Source | MD |
|---|---:|
| System Q3 forecast from planning file | 89.03 |
| Manually confirmed Q3 forecast additions | 82.88 |
| Total adjusted Q3 planned MD | 171.90 |

## Q3 Manual Forecast Items

| Project | Q3 Planned MD | Q2 Actual Trace |
|---|---:|---:|
| cve-2026-4-973 fix | 7.50 | 0.00 |
| Legacy to new pipeline migration | 16.00 | 5.91 |
| IP Protection - Baison Omni | 35.50 | 2.91 |
| IP Protection - Samplehub-WMS | 15.00 | 3.81 |
| Helios embedded XXL JOB update | 8.88 | 5.75 |

Takeaway:

Several Q3 forecast projects already have Q2 actual effort traces. This supports treating them as real delivery demand rather than optional or speculative workload. The practical recommendation is to include these items in Q3 planned MD, while keeping a separate trace column to show whether historical effort already exists.

## Dedicated QA Reality

Dedicated QA resources should be reviewed individually because Charley specifically wants to know which people are dedicated to the lululemon team and whether their actual workload matches the expected resource model.

Dedicated QA scope:

- Jade Zhang
- Daisy Tang
- Harry Shi
- Mengyi Zhou

Management takeaway:

For dedicated resources, the question is not only whether total MD is enough. The real governance question is whether dedicated people are consistently planned, actually utilized, and visible in the forecast. Any dedicated QA with actual work but weak forecast coverage should be treated as a planning gap.

## Boss-Ready Message

The first version of the analysis establishes visibility and validation:

- Q1 and Q2 actuals show the true resource demand.
- Q3 forecast shows planned future demand.
- Manually confirmed Q3 items are included in planned MD because they represent known work not fully visible in the current timesheet planning data.
- The next step is to convert this into an early warning dashboard for resource shortage, over-allocation, and forecast coverage gaps.

## Charley Follow-up Insight

Charley 的最新方向可以总结为：

> AI is expected to help PMs see insight, support decisions, and improve efficiency.

对于 resource planning，timesheet 应该被当作项目管理工具，而不只是工时填报工具。它连接了 actual effort、resource usage、forecast coverage 和 early warning。

管理含义：

- Timesheet 可以证明哪些项目已经真实发生 effort。
- Q3 forecast 不能只看系统里已有的计划，也要纳入已经确认但尚未完全进入 timesheet planning 的需求。
- 五个 gateway 应该成为资源治理的抓手，每个 gateway 明确参与角色、关键任务、数据更新和风险信号。
- 当事实还在形成时，可以先“让子弹飞一会儿”，但必须保持数据可见，避免靠感觉判断。

Resource planning 的下一步不是增加新流程，而是把 AI、timesheet 和 gateway governance 连接起来，形成持续运行的 early warning 机制。
