---
title: "How to Report Box's M Test in APA (With Example)"
description: "How to find, interpret and report Box's M test in SPSS for MANOVA, with the APA format, the usual significance level, and what to do if it fails."
h1: "How to Report Box's M Test in APA"
headerImage: "/how-to-report-box-m-test-apa.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "manova-assignment-help"
publishOrder: 112
draft: false
---

## What Box's M Tests

Box's M tests whether the **covariance matrices** of your dependent variables are equal across groups. This is an assumption of MANOVA. A significant result means the matrices differ, so the assumption is violated.

## Get It in SPSS

1. Go to **Analyze > General Linear Model > Multivariate**.
2. Enter your dependent variables and your grouping variable (fixed factor).
3. Click **Options** and tick **Homogeneity tests**, then **Continue** and **OK**.

Find **Box's Test of Equality of Covariance Matrices** near the top of the output. It lists **Box's M**, **F**, **df1**, **df2** and **Sig.**

## How to Interpret It

Box's M is very sensitive, especially in larger samples, so many authors judge it at a stricter level of *p* < .001 rather than .05.

- **Sig. above the cut-off:** the assumption holds. Go ahead with MANOVA.
- **Sig. below the cut-off:** the assumption is violated. If group sizes are roughly equal, MANOVA is fairly robust, and **Pillai's trace** is the safest test statistic. If groups are unequal, be more cautious and say so.

## The APA Format

> Box's M test indicated that the assumption of equal covariance matrices was met, Box's *M* = 24.31, *F*(15, 4210.62) = 1.52, *p* = .084.

If the test fails:

> Box's M test was significant, Box's *M* = 48.90, *F*(15, 4210.62) = 2.88, *p* < .001, so Pillai's trace was used because it is more robust to violations.

The values above are examples to show the format. Use your own output, and report *F* with its two degrees of freedom exactly as SPSS gives them.

## Where It Sits in Your Results

Report Box's M in the assumption checks, before the MANOVA results. If you are running MANOVA, our [MANOVA assignment help](/manova-assignment-help/) covers the full analysis and write-up.
