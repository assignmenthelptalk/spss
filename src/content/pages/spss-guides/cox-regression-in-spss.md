---
title: "Cox Regression in SPSS: Steps, Assumptions and Output"
description: "How to run Cox proportional hazards regression in SPSS, check the proportional hazards assumption, and read the hazard ratio output."
h1: "Cox Regression in SPSS"
headerImage: "/cox-regression-in-spss.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "survival-analysis-assignment-help"
publishOrder: 106
draft: false
---

## What Cox Regression Does

Cox regression, or the Cox proportional hazards model, tests how one or more predictors affect the time until an event, such as relapse, dropout or failure. It handles **censored** cases, where the event has not happened by the end of the study. Its main output is the **hazard ratio**.

## Data You Need

- A **time** variable: how long each case was followed.
- A **status** variable: whether the event happened (for example 1) or the case was censored (0).
- One or more **covariates**, which can be continuous or categorical.

## Run It in SPSS

1. Go to **Analyze > Survival > Cox Regression**.
2. Put the follow-up time in **Time** and the event variable in **Status**, then click **Define Event** and enter the code for the event.
3. Move your predictors into **Covariates**. For categorical predictors, click **Categorical** and set the reference category.
4. Under **Plots**, tick **Survival** and **Log minus log** if you want to check proportional hazards visually.
5. Under **Options**, tick **CI for Exp(B)**, then click **OK**.

## Read the Output

- **Exp(B)** is the hazard ratio. A value of 1.50 means the hazard is 50% higher for each one-unit increase in the predictor, or compared with the reference group. A value below 1 means a lower hazard.
- **Sig.** is the *p* value for that predictor, and the 95% confidence interval for Exp(B) should not include 1 if the result is significant.
- The **Omnibus Tests** table tells you whether the model as a whole improves on a model with no predictors.

## Assumptions to Check

- **Proportional hazards.** The hazard ratio should stay constant over time. Check log minus log plots for categorical predictors, or use **Analyze > Survival > Cox w/ Time-Dep Cov** to test a predictor-by-time interaction.
- **Linearity** of continuous predictors with the log hazard.
- **Non-informative censoring**, meaning people are not censored because of how they were doing.
- Enough events. A common guide is about ten events per predictor.

If the question is when to use Cox regression rather than a Kaplan-Meier curve, read [Cox regression vs Kaplan-Meier](/spss-guides/cox-regression-vs-kaplan-meier/). For help with a full survival analysis, see our [survival analysis assignment help](/survival-analysis-assignment-help/).
