// Sample-size maths for the SPSS sample size calculator page.
// Pure functions, no dependencies, so the same file runs in the browser and in Node tests.
//
// Method: power is computed exactly from the noncentral F and noncentral chi-square
// distributions (the same approach G*Power uses), and the sample size is the smallest n
// whose power reaches the target. Correlation uses the Fisher z approximation.
// All tests are two-tailed, with equal group sizes.

const MAX_ITER = 1000;
const EPS = 1e-14;

// Two-sided z values for the supported alpha / confidence levels, and one-sided z for power.
export const Z_ALPHA = { 0.1: 1.644854, 0.05: 1.959964, 0.01: 2.575829 };
export const Z_POWER = { 0.8: 0.841621, 0.9: 1.281552, 0.95: 1.644854 };

function logGamma(x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x;
  let tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) ser += c[j] / ++y;
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

// Regularised incomplete beta I_x(a, b), continued-fraction form.
function betaCf(x, a, b) {
  const tiny = 1e-300;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAX_ITER; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

function betaInc(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betaCf(x, a, b)) / a : 1 - (bt * betaCf(1 - x, b, a)) / b;
}

// Regularised lower incomplete gamma P(a, x).
function gammaP(a, x) {
  if (x <= 0) return 0;
  const gln = logGamma(a);
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 0; n < MAX_ITER; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * EPS) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - gln);
  }
  const tiny = 1e-300;
  let b = x + 1 - a;
  let c = 1 / tiny;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= MAX_ITER; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < tiny) d = tiny;
    c = b + an / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return 1 - Math.exp(-x + a * Math.log(x) - gln) * h;
}

// Poisson(mu) weights for j = 0..jMax, computed in logs so large mu does not underflow.
function poissonWeights(mu) {
  const jMax = Math.ceil(mu + 12 * Math.sqrt(mu + 1) + 30);
  const w = new Array(jMax + 1);
  for (let j = 0; j <= jMax; j++) w[j] = Math.exp(-mu + j * Math.log(mu || 1e-300) - logGamma(j + 1));
  if (mu === 0) { w.fill(0); w[0] = 1; }
  return w;
}

export function fCdf(x, d1, d2) {
  return betaInc((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2);
}

export function ncFCdf(x, d1, d2, lambda) {
  const t = (d1 * x) / (d1 * x + d2);
  const w = poissonWeights(lambda / 2);
  let sum = 0;
  for (let j = 0; j < w.length; j++) sum += w[j] * betaInc(t, d1 / 2 + j, d2 / 2);
  return sum;
}

export function chiCdf(x, k) {
  return gammaP(k / 2, x / 2);
}

export function ncChiCdf(x, k, lambda) {
  const w = poissonWeights(lambda / 2);
  let sum = 0;
  for (let j = 0; j < w.length; j++) sum += w[j] * gammaP(k / 2 + j, x / 2);
  return sum;
}

function invert(cdf, p) {
  let lo = 0;
  let hi = 1;
  while (cdf(hi) < p) hi *= 2;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (cdf(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export const fCritical = (alpha, d1, d2) => invert((x) => fCdf(x, d1, d2), 1 - alpha);
export const chiCritical = (alpha, k) => invert((x) => chiCdf(x, k), 1 - alpha);

// Power of an F test: P(F' > Fcrit) with noncentrality lambda.
export function fPower(alpha, d1, d2, lambda) {
  return 1 - ncFCdf(fCritical(alpha, d1, d2), d1, d2, lambda);
}

export function chiPower(alpha, k, lambda) {
  return 1 - ncChiCdf(chiCritical(alpha, k), k, lambda);
}

// Smallest integer n >= nMin (and <= nMax) with power(n) >= target. Power rises with n.
function smallestN(powerAt, target, nMin, nMax = 200000) {
  let lo = nMin;
  if (powerAt(lo) >= target) return lo;
  let hi = lo * 2;
  while (powerAt(hi) < target) {
    lo = hi;
    hi *= 2;
    if (hi > nMax) return null;
  }
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (powerAt(mid) >= target) hi = mid;
    else lo = mid;
  }
  return hi;
}

// ---- Public calculators. Each returns { perGroup?, total, power } or null when unreachable. ----

// Independent-samples t test, two-tailed, equal groups. d = Cohen's d. Returns n per group.
export function nIndependentT({ d, alpha, power }) {
  const powerAt = (n) => fPower(alpha, 1, 2 * n - 2, (n * d * d) / 2);
  const n = smallestN(powerAt, power, 2);
  return n && { perGroup: n, total: 2 * n, power: powerAt(n) };
}

// Paired-samples or one-sample t test, two-tailed. d = Cohen's d (paired: mean difference / SD of differences).
export function nPairedT({ d, alpha, power }) {
  const powerAt = (n) => fPower(alpha, 1, n - 1, n * d * d);
  const n = smallestN(powerAt, power, 2);
  return n && { total: n, power: powerAt(n) };
}

// One-way ANOVA, fixed effects, equal groups. f = Cohen's f, k = number of groups.
export function nOneWayAnova({ f, k, alpha, power }) {
  const powerAt = (perGroup) => {
    const N = perGroup * k;
    return fPower(alpha, k - 1, N - k, f * f * N);
  };
  const n = smallestN(powerAt, power, 2);
  return n && { perGroup: n, total: n * k, power: powerAt(n) };
}

// Overall F test of a multiple regression (R-squared different from zero). f2 = Cohen's f-squared, u = predictors.
export function nRegression({ f2, u, alpha, power }) {
  const powerAt = (N) => fPower(alpha, u, N - u - 1, f2 * N);
  const n = smallestN(powerAt, power, u + 3);
  return n && { total: n, power: powerAt(n) };
}

// Chi-square test (goodness of fit or independence). w = Cohen's w, df = degrees of freedom.
export function nChiSquare({ w, df, alpha, power }) {
  const powerAt = (N) => chiPower(alpha, df, w * w * N);
  const n = smallestN(powerAt, power, 2);
  return n && { total: n, power: powerAt(n) };
}

// Pearson correlation, two-tailed, Fisher z approximation. r = expected correlation (non-zero).
export function nCorrelation({ r, alpha, power }) {
  const C = 0.5 * Math.log((1 + r) / (1 - r));
  const za = Z_ALPHA[alpha];
  const zb = Z_POWER[power];
  const n = Math.ceil(((za + zb) / C) ** 2 + 3);
  return { total: n };
}

// Survey sample size for a proportion (Cochran), with optional finite-population correction.
export function nSurvey({ confidence, margin, proportion = 0.5, population = null }) {
  const z = Z_ALPHA[Math.round((1 - confidence) * 100) / 100];
  const n0 = (z * z * proportion * (1 - proportion)) / (margin * margin);
  const n = population ? n0 / (1 + (n0 - 1) / population) : n0;
  return { total: Math.ceil(n), uncorrected: Math.ceil(n0) };
}

// Inflate a required sample size for expected dropout (e.g. 0.1 = 10%).
export function withAttrition(n, dropout) {
  return dropout > 0 ? Math.ceil(n / (1 - dropout)) : n;
}
