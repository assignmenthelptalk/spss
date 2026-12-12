---
title: "How to Interpret Collinearity Diagnostics in SPSS (VIF)"
description: "How to request and interpret collinearity diagnostics in SPSS regression: tolerance, VIF, condition index and variance proportions, with cut-offs."
h1: "How to Interpret Collinearity Diagnostics in SPSS"
headerImage: "/collinearity-diagnostics-in-spss.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "multiple-linear-regression-assignment-help"
publishOrder: 111
draft: false
---

## What Collinearity Is

Multicollinearity happens when two or more predictors in a regression are strongly related to each other. It inflates the standard errors of the coefficients, so a predictor that matters can look non-significant, and coefficients can swing in size or sign when you add or remove a variable.

## Request the Diagnostics

1. Go to **Analyze > Regression > Linear** and set up your model.
2. Click **Statistics** and tick **Collinearity diagnostics**.
3. Click **Continue**, then **OK**.

## Read the Coefficients Table

Two columns appear at the right of the **Coefficients** table:

- **Tolerance** is the share of a predictor's variance not explained by the other predictors. Values below .10 are a common warning sign, and some authors use .20.
- **VIF** (variance inflation factor) is 1 ÷ tolerance. A VIF above 10 is the traditional cut-off, and a stricter guide is 5.

For most student projects, check that every VIF is comfortably below 5 and say so in your results.

## Read the Collinearity Diagnostics Table

This table is harder to read, so only use it if tolerance or VIF raises a concern.

- **Eigenvalues** close to 0 suggest dependence among predictors.
- **Condition Index** values above about 15 suggest a problem, and above 30 a serious one.
- Look across the **Variance Proportions**. If two or more predictors have proportions above about .50 on the same dimension with a high condition index, those predictors are collinear.

## What to Do About It

- Drop or combine predictors that measure the same thing, for example by averaging them into one scale.
- Centre variables before creating interaction or squared terms.
- Collect more data, if that is possible.
- Use principal component analysis to replace correlated predictors with components.

## How to Report It

> Collinearity was not a concern: all tolerance values were above .50 and all VIF values were below 2.

If you need the full regression run and written up, see our [multiple linear regression assignment help](/multiple-linear-regression-assignment-help/).
