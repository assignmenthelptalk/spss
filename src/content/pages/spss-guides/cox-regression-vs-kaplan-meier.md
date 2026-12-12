---
title: "Cox Regression vs Kaplan-Meier: Which Should You Use?"
description: "Cox regression or Kaplan-Meier? What each method answers, how they differ in SPSS, and when to use one, the other, or both."
h1: "Cox Regression vs Kaplan-Meier"
headerImage: "/cox-regression-vs-kaplan-meier.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "survival-analysis-assignment-help"
publishOrder: 107
draft: false
---

## The Short Answer

Use **Kaplan-Meier** to describe and compare survival over time for groups. Use **Cox regression** when you want to test the effect of one or more predictors on the risk of the event, especially if some predictors are continuous or you need to adjust for other variables. Many studies use both.

## Side by Side

| | Kaplan-Meier | Cox regression |
|---|---|---|
| Question answered | What does survival look like over time, and do groups differ? | How much do predictors change the hazard of the event? |
| Predictors | One categorical grouping factor | Several, categorical or continuous |
| Adjusts for other variables | No | Yes |
| Main output | Survival curve, median survival time, log-rank test | Hazard ratios with confidence intervals |
| Key assumption | Non-informative censoring | Proportional hazards, plus non-informative censoring |
| SPSS menu | Analyze > Survival > Kaplan-Meier | Analyze > Survival > Cox Regression |

## When Kaplan-Meier Is Enough

If you have one grouping variable, such as treatment against control, and you want to show the curves and test the difference with the log-rank test, Kaplan-Meier answers the question. It cannot control for age, stage or any other variable.

## When You Need Cox Regression

If you want to know whether a treatment effect holds after adjusting for age and severity, or if your predictor is continuous, Cox regression is the right model. It gives a hazard ratio you can report with a confidence interval.

## Using Both

A common pattern is to show Kaplan-Meier curves to illustrate the groups, then report the Cox model for the adjusted effect. The curves make the result easy to see, and the hazard ratio gives the size of it.

For the step-by-step method, see [how to run Cox regression in SPSS](/spss-guides/cox-regression-in-spss/). If you want the whole analysis done and written up, see our [survival analysis assignment help](/survival-analysis-assignment-help/).
