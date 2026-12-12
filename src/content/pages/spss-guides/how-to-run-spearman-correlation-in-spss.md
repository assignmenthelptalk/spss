---
title: "How to Run Spearman Correlation in SPSS (Step by Step)"
description: "Run Spearman's rank correlation in SPSS: when to use it, the menu path, how to read rho and the p value, and how to report the result."
h1: "How to Run Spearman Correlation in SPSS"
headerImage: "/how-to-run-spearman-correlation-in-spss.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "spearmans-rank-correlation-assignment-help"
publishOrder: 114
draft: false
---

## When to Use Spearman Correlation

Spearman's rank correlation tests the strength and direction of a **monotonic** relationship between two variables: as one goes up, the other tends to go up (or down), though not necessarily in a straight line. Use it when:

- One or both variables are ordinal.
- Continuous data are clearly not normal.
- The relationship is curved but consistently rising or falling.
- Outliers would distort a Pearson correlation.

## Run It in SPSS

1. Go to **Analyze > Correlate > Bivariate**.
2. Move both variables into **Variables**.
3. Under **Correlation Coefficients**, untick **Pearson** and tick **Spearman**.
4. Keep **Two-tailed** selected and **Flag significant correlations** ticked, then click **OK**.

Check the relationship first with **Graphs > Chart Builder > Scatter/Dot**. The points should show a consistent upward or downward trend.

## Read the Output

The **Correlations** table gives:

- **Correlation Coefficient**, which is Spearman's rho (*r*<sub>s</sub>), from −1 to +1.
- **Sig. (2-tailed)**, the *p* value.
- **N**, the number of cases.

As a rough guide to size, .10 is small, .30 is medium and .50 is large. The sign shows direction.

## How to Report It

> There was a significant moderate positive relationship between study hours and exam rank, *r*<sub>s</sub>(48) = .42, *p* = .002.

The number in brackets is the degrees of freedom, which is *N* − 2. Drop the leading zero on *r*<sub>s</sub> and *p*, and write *p* < .001 when SPSS shows .000.

## Assumptions

- Both variables are at least ordinal.
- Observations are independent.
- The relationship is monotonic.

For help with a correlation analysis in an assignment, see our [Spearman's rank correlation assignment help](/spearmans-rank-correlation-assignment-help/).
