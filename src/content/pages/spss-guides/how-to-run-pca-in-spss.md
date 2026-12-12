---
title: "How to Run Principal Component Analysis (PCA) in SPSS"
description: "Step-by-step principal component analysis in SPSS: menu path, KMO and Bartlett's test, choosing components, rotation, and reading the output."
h1: "How to Run Principal Component Analysis (PCA) in SPSS"
headerImage: "/how-to-run-pca-in-spss.webp"
section: "outer"
pillar: false
pathway: "SPSS Guides"
priority: "medium"
bridgesTo:
  - "principal-component-analysis-pca-assignment-help"
publishOrder: 109
draft: false
---

## What PCA Does

Principal component analysis reduces a set of related variables to a smaller number of **components** that capture most of their variance. Researchers use it to simplify a questionnaire, check how items group, or create combined scores.

## Before You Start

- Use continuous or well-behaved ordinal items that are correlated with each other.
- Aim for a reasonable sample. Guides vary, but many suggest at least 5 to 10 cases per variable and not fewer than about 100 cases in total.

## Run It in SPSS

1. Go to **Analyze > Dimension Reduction > Factor**.
2. Move the items into **Variables**.
3. Click **Descriptives** and tick **KMO and Bartlett's test of sphericity**.
4. Click **Extraction**. Keep **Method: Principal components**, tick **Scree plot**, and base extraction on **Eigenvalues greater than 1** (you can also fix the number of components).
5. Click **Rotation** and choose **Varimax** if you expect the components to be unrelated, or **Direct Oblimin** if they may correlate.
6. Click **Options**, tick **Sorted by size** and **Suppress small coefficients** (for example .30), then **OK**.

## Read the Output

- **KMO** should be about .60 or higher, and **Bartlett's test** should be significant (*p* < .05). Together they say the data suit PCA.
- **Total Variance Explained** shows how much variance each component accounts for.
- The **scree plot** helps you decide how many components to keep. Look for the bend.
- The **Rotated Component Matrix** shows which items load on which component. Loadings above about .40 are usually treated as meaningful.
- **Communalities** show how much of each item's variance the retained components explain. Low values suggest an item does not fit.

## Common Problems

- Items that load on several components. Consider removing or rewording them.
- Components with only one or two items, which are weak.
- Treating PCA as the same as factor analysis. PCA describes variance. Factor analysis models shared variance.

For help with the analysis and write-up, see our [PCA assignment help](/principal-component-analysis-pca-assignment-help/).
