---
planned_url: https://martech.blog/blog/what-is-incrementality-testing/
primary_keyword: what is incrementality testing
secondary_keywords: incremental lift, marketing holdout test, geo experiment, causal measurement, incremental ROAS
title: "What Is Incrementality Testing? Holdouts and Causal Lift"
meta_description: "Learn how incrementality tests estimate marketing lift, choose a holdout, interpret uncertainty, and avoid common experiment mistakes."
h1: "What Is Incrementality Testing? Holdouts and Lift"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/incrementality-testing-in-marketing/ — "Read the incrementality testing implementation guide"
  - /tools/incrementality-holdout-planner/ — "Use the incrementality holdout planner"
  - /blog/marketing-attribution-models/ — "Read the marketing attribution models guide"
  - /blog/marketing-mix-modeling-tools/ — "Read the marketing mix modeling tools guide"
overlap_risks: "This cross-channel introduction defines causal comparisons; the linked marketing guide covers detailed test planning and execution."
sources_checked:
  - "https://support.google.com/google-ads/answer/12003020 — Google Ads Conversion Lift overview (checked 2026-12-29)"
  - "https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/ — Microsoft Research experiment quality paper (checked 2026-12-29)"
---

# What Is Incrementality Testing? Holdouts and Lift

**Incrementality testing estimates the additional outcomes caused by a marketing intervention by comparing outcomes under different assigned conditions, often a campaign-eligible group and a holdout, with the result depending on the assignment, measurement, execution, and uncertainty of the particular test.** It answers a different question from attribution.

I start with the decision the test should inform. If you cannot say which campaign change is under consideration, a lift estimate may arrive too late or measure the wrong intervention.

This introduction explains the core concepts. For holdout design, ownership, and measurement workflows, use the [incrementality testing implementation guide](/blog/incrementality-testing-in-marketing/).

## How does an incrementality test work?

An eligible population is assigned to conditions before the outcome is observed. One group is eligible for an intervention, such as a message or a campaign, while a comparison group is not offered that same intervention. The team compares outcomes across the assigned groups over a defined period.

<figure class="article-figure article-figure--detail" tabindex="0">
<img src="/assets/images/editorial/incrementality-holdout-design.svg" alt="An eligible population is randomly assigned to a campaign-eligible group and a holdout; outcomes are compared with uncertainty and assignment checks." width="1200" height="560" loading="lazy" decoding="async">
<figcaption>Compare outcomes by assigned group; exposure and analysis limitations still need review. On narrow screens, scroll horizontally to see the full diagram.</figcaption>
</figure>

The control group's outcome provides an estimate of what the treatment group's outcome might have been without the intervention. It is not a direct observation of what would have happened to those same people. Randomization improves comparability on average, but a particular test can still be affected by chance, tracking errors, or differences in execution.

Google describes a product-specific controlled experiment in its [Conversion Lift documentation](https://support.google.com/google-ads/answer/12003020), checked December 29, 2026. Its eligibility requirements, available controls, and reporting behavior should be checked for the account and campaign involved.

## What should you decide before launch?

Write down the population, intervention, comparison, primary outcome, assignment unit, test duration, and decision rule. Decide whether the question is about adding a channel, changing its spend, or replacing one creative. Those are different interventions and should not be described as the same result.

The assignment unit might be a person, household, business account, or geographic area. For example, an email experiment may assign people while an in-store campaign may compare areas. The choice changes the population represented and the analysis required.

I define what the holdout excludes before comparing any outcomes. You should specify whether other email, sales outreach, or advertising continues in both groups. A holdout from one campaign is not necessarily a holdout from all marketing.

Record the owner who can pause the test, the minimum useful effect for the decision, and how the team will act on an uncertain or negative estimate. Do not promise that a short test will produce a conclusive answer.

## Which holdout design fits the question?

An audience holdout can suit channels where eligible people or accounts can be assigned and exclusions enforced. A geographic test can help when individual suppression is not feasible, but neighboring markets may influence one another and differ in demand.

| Design | Comparison | Question to resolve before launch |
|---|---|---|
| Person-level holdout | Assigned people are eligible or held out | Can assignment and exclusion persist across devices? |
| Account-level holdout | Assigned companies receive different treatment | Can contacts be mapped to the correct account? |
| Geographic test | Areas receive different campaign levels | Are there enough suitable areas, and can effects cross borders? |
| Creative comparison | Eligible groups receive different creative | Is the question the creative's effect rather than no advertising? |

These are design choices, not a menu of interchangeable tests. For a longer implementation walkthrough, see the [incrementality testing guide](/blog/incrementality-testing-in-marketing/). The [holdout planner](/tools/incrementality-holdout-planner/) can organize assumptions, but it does not validate the experimental design or guarantee a detectable result.

## How do you calculate incremental lift?

**Worked example (hypothetical):** Suppose **1,000 assigned treatment users** produce **120 conversions** and **1,000 assigned control users** produce **100**. Their observed conversion rates are **12%** and **10%**; the estimated difference is **2 percentage points**, or **20 conversions** when applied to 1,000 treated users.

That arithmetic is an estimate, not proof of exactly 20 incremental conversions. It ignores uncertainty for illustration.

If group sizes differ, compare rates or an appropriately adjusted estimator rather than subtracting raw totals. For revenue or account-level assignment, use an analysis suited to the assignment unit and outcome.

Relative lift expresses the difference relative to a stated baseline. In the hypothetical example, two percentage points divided by the control's 10% rate is **20% relative lift**. *Relative lift is not the same as a percentage-point change.*

Incremental return on ad spend divides an appropriately estimated incremental revenue amount by the corresponding incremental spend. Define the cost and revenue windows, attribution of costs, and treatment scale before calculating it. If the estimated effect is uncertain or near zero, a ratio can be unstable and should not be presented as precise.

## What should you check before interpreting lift?

Check assignment, exclusions, exposure, outcome logging, and the analysis population. A user assigned to treatment may never see an ad. Comparing only people who saw it with people who did not can introduce selection bias; analyzing by assigned group generally answers the effect of assignment, not necessarily the effect of actual exposure.

Inspect whether the observed allocation differs unexpectedly from the configured split. Microsoft Research describes possible causes of [sample ratio mismatch](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/), including assignment and processing problems, in a paper checked December 29, 2026. Investigate the cause rather than assuming an alert identifies it.

I compare conversion logging and exclusions between arms before discussing a winner. If a form submission reaches the CRM for one group but not the other, the apparent difference may reflect measurement rather than customer behavior. You should also review account matching, duplicate outcomes, and any changes to the underlying sales process.

Report the estimate with an appropriate uncertainty interval and the planned analysis method. A result compatible with both a meaningful benefit and no effect is inconclusive; it is not evidence that the campaign has no value. Conversely, a statistically detectable difference may be too small to justify its cost.

## How is incrementality different from attribution and MMM?

Attribution allocates credit across observed touchpoints according to a rule or model. An experiment compares assigned conditions to estimate an intervention's effect. Marketing mix modeling (MMM) uses aggregated historical data and assumptions to estimate relationships and support planning; some MMM approaches explicitly target causal effects, but their estimates depend on those assumptions.

Use the [attribution models guide](/blog/marketing-attribution-models/) to understand credit allocation, and the [MMM tools guide](/blog/marketing-mix-modeling-tools/) to evaluate broader modeling workflows. An experiment can inform a model, but a result from one campaign, audience, and period should not automatically be applied to every channel.

I keep these measures in separate columns rather than forcing attributed revenue to equal experimental lift. Explain what each covers, the dates, and the assumptions. That makes differences useful for investigation instead of turning them into a reconciliation error.

## What mistakes can invalidate a test?

- **Changing the intervention midway.** Record unavoidable changes and assess whether the original question can still be answered.
- **Allowing control contamination.** Check whether excluded people or accounts receive the campaign through another route.
- **Ignoring spillover.** Account colleagues, households, or neighboring markets may affect one another.
- **Stopping at the first favorable result.** Follow the declared analysis plan or use a method designed for interim monitoring.
- **Using raw totals for unequal groups.** Analyze outcomes at the correct assignment unit and account for group size.
- **Reporting only favorable segments.** Label exploratory breakdowns and avoid treating small post hoc groups as confirmed findings.
- **Confusing measurement coverage with treatment effect.** Check that outcome collection works consistently in both conditions.

## How do you use the result?

Compare the estimated effect and its uncertainty with the decision threshold. Include campaign costs, practical constraints, and any harms or opportunity costs of changing the program. If the result is inconclusive, consider better instrumentation, more observations, or a different question before repeating the same test.

Document the population, assignment, dates, intervention, exclusions, analysis, interval, and known limitations. Share the result with sales and marketing owners who can act on it. Revisit the evidence when targeting, spend, creative, market conditions, or the sales process changes materially.

## Sources

- [About Conversion Lift](https://support.google.com/google-ads/answer/12003020), Google Ads Help, checked December 29, 2026.
- [Diagnosing Sample Ratio Mismatch in Online Controlled Experiments](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/), Microsoft Research, checked December 29, 2026.

## Frequently asked questions

### What is incrementality testing in simple terms?

It estimates the additional outcome caused by a marketing intervention by comparing outcomes under different assigned conditions.

### What is a holdout?

A holdout is a group excluded from the specified intervention so its outcomes can help estimate what might have happened without that intervention.

### Does a holdout need to be the same size as treatment?

Not necessarily. Unequal allocation can be appropriate, but the analysis and planning must account for the group sizes and assignment unit.

### Is incrementality the same as attribution?

No. Attribution allocates observed credit; a well-designed experiment estimates an intervention's effect under its specific conditions.

### What does an inconclusive test mean?

The observed data do not distinguish the relevant possibilities precisely enough for the planned decision. Review uncertainty, execution, and the test's ability to detect a useful effect.
