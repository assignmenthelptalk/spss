---
title: "How to Run a Mann-Whitney U Test in SPSS (Step by Step)"
description: "Run a Mann-Whitney U test in SPSS step by step: set up the data, choose the menu path, read the output, and check the assumptions."
h1: "How to Run a Mann-Whitney U Test in SPSS"
headerImage: "/how-to-run-mann-whitney-u-test-in-spss.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "high"
bridgesTo:
  - "mann-whitney-u-test-assignment-help"
publishOrder: 104
draft: false
---

## When to Use It

The Mann-Whitney U test compares two independent groups on an outcome that is ordinal, or continuous but not normally distributed. It is the usual alternative to the independent samples t-test. If your data meet the t-test assumptions, the t-test has more power, so use that instead.

## Set Up Your Data

You need two columns:

- A **grouping variable** that codes the two groups, for example 1 = control and 2 = treatment.
- An **outcome variable** with one score per person.

Each row is one participant, and no participant can be in both groups.

## Run the Test

1. Go to **Analyze > Nonparametric Tests > Legacy Dialogs > 2 Independent Samples**.
2. Move the outcome variable into **Test Variable List**.
3. Move the grouping variable into **Grouping Variable**, click **Define Groups** and enter the two codes.
4. Make sure **Mann-Whitney U** is ticked, then click **OK**.

The newer **Analyze > Nonparametric Tests > Independent Samples** route also works and gives a Hypothesis Test Summary table with the same *p* value.

## Read the Output

- The **Ranks** table gives the mean rank and sum of ranks for each group. The group with the higher mean rank tends to score higher.
- The **Test Statistics** table gives **Mann-Whitney U**, **Z** and **Asymp. Sig. (2-tailed)**, which is your *p* value.
- If a group is very small, use the **Exact Sig.** value instead.

SPSS does not print an effect size. Calculate it by hand as *r* = |*Z*| ÷ √*N*, where *N* is the total number of cases.

## Assumptions to Check

- The observations are independent.
- The outcome is at least ordinal.
- If you want to say the groups differ in medians, the two distributions should have a similar shape. If the shapes differ, say the distributions differ.

## What to Do Next

Once you have the numbers, you need to write them up. The [guide to reporting a Mann-Whitney U test in APA](/spss-guides/how-to-report-mann-whitney-u-test-apa/) shows the format and a model sentence.

If you want the analysis run and checked for you, see our [Mann-Whitney U test assignment help](/mann-whitney-u-test-assignment-help/).
