---
title: "Non-Parametric Tests in SPSS: Which One to Use"
description: "Which non-parametric test to use in SPSS, when to choose one over a parametric test, and where to find each in the menus."
h1: "Non-Parametric Tests in SPSS"
headerImage: "/non-parametric-tests-in-spss.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "spss-statistical-tests-explained"
publishOrder: 110
draft: false
---

## When to Use a Non-Parametric Test

Non-parametric tests make fewer assumptions about the shape of your data. They are used when the outcome is ordinal, when the data are clearly not normal, or when the sample is small and you cannot rely on normality. They usually work on ranks rather than raw values.

The trade-off is power. If your data meet the assumptions of the parametric test, that test is more likely to detect a real effect.

## Which Test Replaces Which

| Design | Parametric test | Non-parametric test | SPSS path |
|---|---|---|---|
| Two independent groups | Independent samples t-test | Mann-Whitney U | Analyze > Nonparametric Tests > Legacy Dialogs > 2 Independent Samples |
| Two related measurements | Paired samples t-test | Wilcoxon signed-rank | Legacy Dialogs > 2 Related Samples |
| Three or more independent groups | One-way ANOVA | Kruskal-Wallis H | Legacy Dialogs > K Independent Samples |
| Three or more related measurements | Repeated measures ANOVA | Friedman | Legacy Dialogs > K Related Samples |
| Relationship between two variables | Pearson correlation | Spearman correlation | Analyze > Correlate > Bivariate |

## How to Decide in Practice

1. Check the outcome type. Ordinal data call for a non-parametric test.
2. For continuous data, look at the histogram and Q-Q plot from **Analyze > Descriptive Statistics > Explore**. Strong skew or extreme outliers point to a non-parametric test.
3. Consider sample size. With small groups, a normality test may not detect a problem that still affects the result, so lean on the plots and on what is known about the variable.

## Reporting

Report medians and interquartile ranges, not means and standard deviations, and give the test statistic, *p* value and an effect size.

## Start With the Most Common Two

Most assignments use one of these. See [how to run a Mann-Whitney U test in SPSS](/spss-guides/how-to-run-mann-whitney-u-test-in-spss/) for two groups, or [how to run Spearman correlation in SPSS](/spss-guides/how-to-run-spearman-correlation-in-spss/) for a relationship between two variables.
