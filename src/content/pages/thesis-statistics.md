---
title: "Thesis Statistics"
description: "What statistics a thesis needs, how to choose the right test, and how to plan, run and report the analysis in SPSS from Chapter 3 to Chapter 5."
h1: "Thesis Statistics"
headerImage: "/spss-dissertation-thesis-statistics-help.webp"
section: "core"
pillar: true
pathway: "Dissertation and Research Chapters"
priority: "high"
contextualBorderQuestion: "Which chapter are you working on: the analysis plan, the results, or the discussion?"
bridgesTo:
  - "spss-statistical-tests-explained"
publishOrder: 3
draft: false
---

## What Statistics Does a Thesis Need?

For a quantitative thesis, the statistics are the analysis that answers your research questions, written up as evidence. That usually means three layers: descriptive statistics that summarise your sample (means, standard deviations, frequencies), an inferential test for each research question or hypothesis (a t-test, ANOVA, correlation, regression or chi-square, depending on the question), and the effect sizes and confidence intervals that show how large and how certain each result is. A qualitative thesis needs little or none of this, and a mixed-methods thesis needs it for the quantitative strand only. [SPSSassignment.help](/) supports students with exactly this, every day.

"Thesis" and "dissertation" mean different things in different countries (in the US a thesis is usually the master's project and the dissertation is the doctoral one; in the UK it is often the reverse), but the statistics are the same, so this guide covers both. If you are writing a doctoral dissertation, [SPSS dissertation help](/spss-dissertation-help/) covers the advanced methods and committee expectations that go beyond this guide.

## How to Choose the Right Test for Your Thesis

The test follows from your research question and the type of data you collected, not from whichever test you already know how to run.

| If your research question asks... | Usual test | If the assumptions fail |
|---|---|---|
| Do two groups differ on a measure? | Independent-samples t-test | Mann-Whitney U |
| Did the same people change between two time points? | Paired-samples t-test | Wilcoxon signed-rank |
| Do three or more groups differ? | One-way ANOVA | Kruskal-Wallis |
| Are two continuous variables related? | Pearson correlation | Spearman's rho |
| Do several variables predict an outcome? | Multiple linear regression (continuous outcome) or logistic regression (yes/no outcome) | n/a |
| Are two categorical variables associated? | Chi-square test | n/a |

The right choice also depends on how many variables you have, whether your groups are independent, and whether your data meet each test's assumptions. The full [SPSS statistical test guide](/spss-statistical-tests-explained/) walks through that decision for every test.

## Step 1: Plan the Statistics Before You Collect Data (Chapter 3)

Your methodology chapter has to commit to the analysis in advance. It should specify:

- Your research design (correlational, experimental, or quasi-experimental) and why it fits your research questions
- How each variable is operationalised and measured
- The exact statistical test planned for each research question or hypothesis
- An a priori power analysis justifying your target sample size
- The validity and reliability evidence for any instrument or scale you're using

A Chapter 3 that only says "the data will be analysed using SPSS" is not an analysis plan: name the test for each hypothesis. Power analysis combines four numbers: your alpha level (conventionally .05), your target power (conventionally .80), the effect size you expect, and the sample size that results. Committees generally expect it to be calculated before data collection, not after. See the [Chapter 3 statistical analysis plan guide](/dissertation-chapter-3-statistical-plan-help/) for how to build this section, and the [power analysis and sample size guide](/power-analysis-sample-size-assignment-help/) for the sample-size step. The [SPSS sample size calculator](/spss-sample-size-calculator/) gives you a first estimate in your browser.

## Step 2: Run and Report Your Results (Chapter 4)

Report in this order:

1. Restate each research question or hypothesis
2. Give descriptive statistics for your sample and key variables
3. Report the assumption checks for each inferential test, and what you did if one failed
4. Report the test results, organised by research question
5. Present tables and figures in APA format

The rule that catches the most students: **every statistic needs its full APA sentence**, for example *t*(48) = 2.31, *p* = .025, *d* = 0.66, not just "the result was significant." See the [Chapter 4 results guide](/dissertation-chapter-4-results-help/) for worked examples, and the guide to [reporting SPSS output in APA format](/reporting-spss-output-apa-format/) for the table rules.

## Step 3: Interpret the Findings (Chapter 5)

Chapter 5 answers "so what?", not "what?". Summarise your findings against each research question, compare them with prior literature (do they confirm, contradict or extend it?), discuss practical as well as statistical significance, and state the limitations honestly, including a small sample or a violated assumption. Any statistic the reader has not already seen in Chapter 4 belongs in Chapter 4. See the [Chapter 5 discussion guide](/dissertation-chapter-5-discussion-help/) for how to structure it.

## Common Thesis Statistics Mistakes

- Choosing the test after seeing which one gives a significant result
- Skipping the assumption checks, or running them without reporting them
- Reporting p-values with no effect sizes or confidence intervals
- Collecting data without a power analysis, then finding the sample is too small to detect anything
- Reading "not significant" as "there is no effect"
- Introducing new statistics in the discussion chapter

## Thesis Statistics by Degree: Master's, PhD, DNP, and EdD

The statistical bar shifts with the degree:

- **[Master's theses](/masters-thesis-spss-help/)** typically stay within single-test or moderate-complexity designs.
- **PhD dissertations** more often require multivariate methods (SEM, multilevel modelling, complex mediation) and defence-ready justification for every choice. See [SPSS dissertation help](/spss-dissertation-help/) for that level.
- **[DNP scholarly projects](/dnp-project-spss-help/)** are practice-improvement focused: pre/post intervention comparisons and quality-improvement metrics, usually paired t-tests or chi-square rather than advanced multivariate work.
- **[EdD dissertations](/edd-dissertation-spss-help/)** lean toward applied, practitioner-focused designs: program evaluation and quasi-experimental classroom or school comparisons.

## Getting Help With Your Thesis Statistics

If you're stuck at any step, [send us your details](/get-started/): your research questions, your dataset (SPSS .sav, Excel, or CSV), your analysis plan or chapter draft if you have one, and your deadline and formatting guide. We confirm the right test and its assumptions before any analysis starts, then run it in SPSS, interpret the output, and write it up in the format your committee expects.
