---
title: "Which SPSS Test Should You Use? A Simple Decision Guide"
description: "Pick the right SPSS test from three questions: what are you comparing, how many groups, and is your data normal? Includes a lookup table."
h1: "Which SPSS Test Should You Use?"
headerImage: "/which-spss-test-to-use.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "high"
bridgesTo:
  - "spss-statistical-tests-explained"
publishOrder: 103
draft: false
---

## Three Questions That Pick the Test

1. **What is your outcome variable?** Continuous (a score), ordinal (ranks, single Likert items) or categorical (yes or no, group membership).
2. **What are you doing?** Comparing groups, testing a relationship, or predicting an outcome.
3. **How is the data structured?** Independent groups, or the same people measured more than once.

If your outcome is continuous, also ask whether it is roughly normal. If it is not, use the non-parametric option in the right-hand column below.

## Lookup Table

| You want to... | Parametric test | Non-parametric alternative |
|---|---|---|
| Compare one sample mean with a known value | One-sample t-test | One-sample Wilcoxon |
| Compare two independent groups | Independent samples t-test | Mann-Whitney U |
| Compare two measurements from the same people | Paired samples t-test | Wilcoxon signed-rank |
| Compare three or more independent groups | One-way ANOVA | Kruskal-Wallis |
| Compare three or more measurements from the same people | Repeated measures ANOVA | Friedman |
| Test a relationship between two continuous variables | Pearson correlation | Spearman correlation |
| Test an association between two categorical variables | Chi-square (Fisher's exact if expected counts are small) | Not needed |
| Predict a continuous outcome | Linear regression | Not applicable |
| Predict a yes or no outcome | Binary logistic regression | Not applicable |

## Check Assumptions Before You Commit

Parametric tests assume independent observations and, for most, approximately normal data and similar variances between groups. In SPSS you can check this with **Analyze > Descriptive Statistics > Explore**, using the normality plots, or with Levene's test inside the t-test and ANOVA dialogs. With very small samples, choose the non-parametric test rather than relying on a normality test that has little power.

## Common Choices That Go Wrong

- Using several t-tests when you have three groups. Use ANOVA, which controls the error rate.
- Treating paired data as independent. If the same person appears twice, use a paired or repeated measures test.
- Running Pearson correlation on ordinal data. Use Spearman.

For a longer explanation of each test, see our [SPSS statistical tests explained](/spss-statistical-tests-explained/) page. If your data is not normal, the [non-parametric tests guide](/spss-guides/non-parametric-tests-in-spss/) covers the alternatives in more detail.
