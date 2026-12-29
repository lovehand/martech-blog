---
planned_url: https://martech.blog/blog/what-is-identity-resolution/
primary_keyword: what is identity resolution
secondary_keywords: identity matching, identity graph, entity resolution, deterministic matching, probabilistic matching
title: "What Is Identity Resolution? Matching, Links, and Risk"
meta_description: "Learn how identity resolution links records, how matching methods differ, and what to test before using a link in marketing or service."
h1: "What Is Identity Resolution? Matching and Risk"
author: Kurma Prasad
author_profile: /author/kurma-prasad/
pubDate: "2026-12-29"
updatedDate: "2026-12-29"
editorial_components:
  byline: "Use ArticleByline.astro below the H1."
  author_bio: "Use AuthorBio.astro after Sources."
schema_pattern: "Use editorialGraph(); Person author and MarTech Blog Organization publisher."
internal_links:
  - /blog/customer-identity-resolution/ — "Read the customer identity resolution guide"
  - /blog/deterministic-vs-probabilistic-identity-resolution/ — "Compare matching methods"
  - /blog/identity-resolution-algorithms/ — "Read about identity resolution algorithms"
  - /comparisons/cdp-vs-identity-resolution-platforms/ — "Compare CDPs with identity platforms"
overlap_risks: "This broad entity-matching explainer complements the customer-specific guide to pilots and activation."
sources_checked:
  - "https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html — AWS Entity Resolution overview (checked 2026-12-29)"
  - "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/ — ICO data minimisation guidance (checked 2026-12-29)"
---

# What Is Identity Resolution? Matching and Risk

**Identity resolution compares records to decide whether they refer to the same person, household, organization, or other defined entity, using evidence and rules appropriate to a specific purpose and allowing records to be linked without necessarily merging their underlying source data.** A match does not authenticate a user or grant permission to use their data.

I define the entity before selecting identifiers. In B2B data, two contacts can belong to the same account without being the same person. You need a different rule for each relationship and a way to correct a wrong link.

This introduction covers the definition and the basics of deterministic and probabilistic matching. For customer profile operations, use the [customer identity resolution guide](/blog/customer-identity-resolution/); for graph and pipeline architecture, see [identity resolution technology](/blog/identity-resolution-technology/).

## How does identity resolution work?

**A workflow collects approved records, prepares comparable fields, generates candidate pairs, applies matching rules or a model, and sends the results to an appropriate destination.** **A decision might be to link two records, ask a steward to review them, or leave them separate.**

<figure class="article-figure article-figure--detail" tabindex="0">
<img src="/assets/images/editorial/identity-resolution-review.svg" alt="Approved records become candidate pairs, matching rules assess the evidence, and results are linked, reviewed, or kept separate with a correction path." width="1200" height="560" loading="lazy" decoding="async">
<figcaption>Define the entity and evidence before matching, and keep a way to review or correct a link. On narrow screens, scroll horizontally to see the full diagram.</figcaption>
</figure>

Preparation can standardize whitespace, phone formats, or domain names. Keep the original value and its source where policy allows. *An aggressive transformation can remove distinctions and produce identical comparison keys for different entities.*

AWS describes rule-based, machine-learning, and provider-led matching in its [Entity Resolution overview](https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html), checked December 29, 2026. That describes AWS's service, not a guarantee of matching quality or a requirement to use its products.

Identity resolution is broader than marketing: an organization may need to distinguish suppliers with similar names, connect records for the same company, or associate records with a device or household. The entity and permitted use change the evidence required. For a customer-record pilot, shared households, and activation controls, read the [customer identity resolution guide](/blog/customer-identity-resolution/).

## How do matching methods differ?

An exact rule compares specified values. A probabilistic approach weighs evidence under a model.

**An identity graph represents entities, identifiers, and relationships.** *A graph is a data structure rather than a separate proof that any edge is correct.*

| Approach | How it can help | Question before acting |
|---|---|---|
| Exact rule | Makes a match condition inspectable | Can this identifier be shared, recycled, or mistyped? |
| Probabilistic model | Combines evidence when fields differ | Is the score calibrated for this population and use? |
| Graph | Shows relationships and connected records | Can a weak edge join unrelated clusters? |
| Manual review | Allows an uncertain case to be investigated | Does the reviewer have enough context and a clear policy? |

No method guarantees accuracy. A shared email can satisfy an exact rule and still refer to several people.

A model can score similar records highly without proving that they represent one person. Compare the trade-offs in the [deterministic versus probabilistic guide](/blog/deterministic-vs-probabilistic-identity-resolution/).

I review the evidence that would block a link as carefully as the evidence that supports it. You should specify how conflicting account IDs, shared inboxes, and changed identifiers affect the decision before enabling automatic merges.

## What is the difference between linking and merging?

Linking records an association while the source records may remain separate. Merging combines records or fields into a representation governed by product-specific rules. Neither operation has the same reversal behavior in every platform.

Ask what an operator can see after a decision: source records, identifiers, rule or model version, timestamp, and correction history. Then ask how a wrong link is split and whether the correction reaches reports, CRM records, audience exports, and vendor destinations.

For a hypothetical example, two employees share a role-based support address but have different CRM contact IDs. A person-level process should not merge them solely because the inbox matches. An account-level relationship may still be useful if the company association is verified for that purpose.

Before activation, test the full correction path. Remove an incorrect link, rerun the process, and check that the same rule does not immediately recreate it. If the destination cannot receive corrections, record that limitation and avoid using the link for an action with unacceptable consequences.

## How do you measure matching quality?

Create a reviewed sample of matches and non-matches relevant to the intended workflow. Include shared identifiers, incomplete records, renamed businesses, similar names, and sources with different data quality. Document cases where reviewers cannot determine the correct answer.

Precision is the proportion of proposed links in the evaluated set that are correct. Recall is the proportion of known true links in the evaluated set that the process finds. Both depend on reliable labels and a sample that represents the population being assessed.

**Worked example (hypothetical):** Reviewers label all **200 proposed links** in a sample and judge **180** correct. Precision for that reviewed sample is **90%** (180 ÷ 200), with **20 incorrect links**. The result does not reveal recall unless the team also evaluates true links the process missed.

For example, precision asks how many suggested supplier links were correct; recall asks how many of the true supplier links in the reviewed set were found. A method can suggest fewer links and improve precision while leaving more records unmatched. The right balance depends on the action and the quality of the review labels.

I look at results by source and record type, not just one combined percentage. You should also review false negatives and uncertain pairs. A strong overall figure can hide a source where shared identifiers create a high rate of wrong links.

Set thresholds based on the consequences of a mistake and the capacity to review. A low-risk aggregate analysis and a workflow exposing private account history need different safeguards. Record why a threshold was chosen and revisit it when sources change.

## What privacy and access decisions come first?

Identify the purpose, permitted inputs, recipients, retention period, and responsible owner. Matching records does not establish a legal basis for combining or activating the resulting data. Requirements vary by jurisdiction and purpose, so involve qualified privacy and legal reviewers.

The UK Information Commissioner's Office discusses limiting personal data to what is needed for a purpose in its [data minimisation guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/), checked December 29, 2026. Check the guidance's status and whether it applies to your context. Hashing an identifier does not automatically make it anonymous or authorize its use.

Identity resolution is separate from authentication. A link can help find candidate records, but a person requesting access still needs the verification required by the service. Do not use a marketing match score as proof that someone is entitled to account details.

[NIST's Digital Identity Guidelines](https://csrc.nist.gov/pubs/sp/800/63/4/final) address digital identity services, including authentication. *A marketing match is not authentication*; use the access verification appropriate to the service.

Map how corrections, deletions, and preference changes reach downstream systems. A source may be corrected while an old audience remains active elsewhere. Assign a destination owner and a way to confirm that the update arrived.

## What should you test in a pilot?

Choose one decision and a limited, authorized data sample. Document the entity, approved identifiers, intended action, owner, and safe fallback. Compare a reviewed reference set with the proposed matching method before allowing automated changes.

I ask the operations team to demonstrate three cases: a straightforward match, an ambiguous shared identifier, and an incorrect link that must be reversed. You should measure reviewer effort and correction time as well as precision and recall. A high match count can hide a queue that no one has capacity to inspect.

Check source changes before expansion. A new CRM import may introduce role accounts or omit an identifier used in the original sample. Reevaluate the rule by source and keep a way to pause activation while the team investigates unexpected changes.

For model design questions, see the [identity resolution algorithms guide](/blog/identity-resolution-algorithms/). If the choice is between a broader customer data platform and a dedicated capability, use the [CDP versus identity platform comparison](/comparisons/cdp-vs-identity-resolution-platforms/).

## What are common implementation mistakes?

- **Treating a shared value as a person.** Distinguish person, household, and account relationships.
- **Optimizing only for match volume.** Check false links, missed links, review effort, and downstream harm.
- **Over-normalizing source data.** Preserve enough context to inspect a questionable match.
- **Assuming a model score is a probability.** Verify how the score is defined and calibrated.
- **Combining matching and authorization.** Apply access verification and data-use permissions separately.
- **Ignoring reversals.** Test the correction path through every destination before making automated decisions.
- **Using one metric for all sources.** Review representative samples and error patterns for each important feed.

## Sources

- [What is AWS Entity Resolution?](https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html), AWS, checked December 29, 2026.
- [Data minimisation](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/), UK Information Commissioner's Office, checked December 29, 2026.

## Frequently asked questions

### What is identity resolution in simple terms?

It compares records to decide whether they refer to the same defined entity, based on evidence and rules appropriate to a use.

### Does an exact match prove two records belong to one person?

No. Exact values can be shared, incorrect, or reused. Consider the identifier's meaning and conflicting evidence.

### Is identity resolution the same as authentication?

No. Resolution links records; authentication verifies an identity for access or another protected action.

### Do I have to merge records to resolve identity?

No. Some systems can link source records while preserving them separately. Verify the behavior and correction path in your implementation.

### How should I evaluate a matching rule?

Use reviewed, representative examples to assess correct and incorrect links, missed matches, review effort, and downstream correction.
