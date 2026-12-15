---
title: 'Topic 8. Investment appraisal'
description: Summary of topic 8 of Business and Organisations for revision.
sidebar:
  label: '8. Investment appraisal'
  order: 8
---

## The basics

- [[inversion|Investment]]: paying an initial outlay ($A$) today in exchange for future receipts.
  Replacement, modernisation, expansion or strategic.
- [[flujo-de-caja|Cash flow]]: $F_t = \text{receipts}_t - \text{payments}_t$. From profit: add
  depreciation back.
- [[valor-del-dinero-en-el-tiempo|Time value of money]]: a euro today is worth more than one
  tomorrow. Discounting: $V_0 = \dfrac{V_n}{(1 + k)^n}$, with $k$ the discount rate.

## Methods

| Method | Calculation | Accept if |
|---|---|---|
| [[plazo-de-recuperacion\|Payback period]] | $A / F$, or add cash flows until $A$ is reached | It does not exceed the maximum set |
| [[tasas-contables-de-inversion\|Accounting rate of return (TRC)]] | Average annual profit / investment | It exceeds the minimum |
| [[tasas-contables-de-inversion\|Cost saving rate (TAC)]] | Annual saving / net investment | It exceeds the minimum |
| [[valor-actual-neto\|NPV]] | $-A + \sum \dfrac{F_t}{(1 + k)^t}$ | $\text{NPV} > 0$ |
| [[tasa-interna-de-rentabilidad\|IRR]] | The rate at which $\text{NPV} = 0$ | $\text{IRR} > k$ |
| [[indice-de-rentabilidad\|Profitability index]] | $\text{NPV} / A$ | $\text{PI} > 0$ |

The first three are **static**: they do not take into account when the money arrives. Payback, moreover,
does not look at what happens after the investment is recovered.

## Deciding

- A single project, or choosing one among several: **NPV**.
- Limited money for several projects: rank by **profitability index**.
- NPV and IRR may rank differently: IRR is a percentage and does not say how many euros are earned.
- If $k$ rises, NPV falls.
- The initial outlay is not discounted.
- IRR can be solved directly with one or two years; with more, by trial and error: positive NPV, raise
  the rate; negative, lower it.
