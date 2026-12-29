---
planned_url: https://martech.blog/blog/what-is-email-deliverability/
author: Kurma Prasad
author_profile: /author/kurma-prasad/
draft_updated: "2026-12-23"
editorial_components:
  byline: "Replace draft-only byline and date with src/components/ArticleByline.astro below H1"
  author_bio: "src/components/AuthorBio.astro after Sources"
schema_pattern: "Use editorialGraph(); Person author, MarTech Blog Organization publisher; set datePublished and live dateModified only at publication."
primary_keyword: what is email deliverability
secondary_keywords: email deliverability definition, sender reputation, email authentication, SPF DKIM DMARC, inbox placement, bounce rate, spam complaint rate, email deliverability best practices
title: "What Is Email Deliverability? Inbox Placement and Signals"
meta_description: "Email deliverability concerns whether messages reach the inbox. Examine authentication, sender reputation, placement tests and reporting limits."
h1: "What Is Email Deliverability? Inbox Placement and Signals"
internal_links:
  - /blog/b2b-email-marketing-guide/ — "Read the B2B email marketing guide"
  - /blog/lifecycle-marketing-automation/ — "Read the lifecycle marketing automation guide"
  - /blog/email-deliverability-checklist/ — "Read the email deliverability checklist"
  - /blog/email-marketing-statistics/ — "See email marketing statistics and benchmark limits"
overlap_risks: /blog/b2b-email-marketing-guide/ covers campaign strategy; this page explains inbox placement. /blog/lifecycle-marketing-automation/ covers automation workflows; /blog/email-deliverability-checklist/ covers tactical setup. /blog/email-marketing-statistics/ reports dated figures. Link between them rather than duplicating.
sources_checked:
  - https://support.google.com/mail/answer/81126 — Gmail sender guidelines (checked 2026-12-23)
  - https://support.google.com/a/answer/14229414 — Gmail sender guidelines FAQ (checked 2026-12-23)
  - https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/ — Apple Mail Privacy Protection (checked 2026-12-23)
  - /blog/b2b-email-marketing-guide/ (existing Astro page)
  - /blog/lifecycle-marketing-automation/ (existing Astro page)
  - /blog/email-deliverability-checklist/ (existing Astro page)
---

# What Is Email Deliverability? Inbox Placement and Signals

By [Kurma Prasad](/author/kurma-prasad/), Founder & Lead Reviewer | Performance Marketing & MarTech Specialist (10+ Yrs Experience)

Draft updated: December 23, 2026

**Email deliverability describes whether a message reaches the intended mailbox and where the provider places it. Review server responses, authentication, complaints, and available placement tests together, while accounting for each provider's reporting limits. Investigate changes by provider and campaign before deciding what to adjust;** *server acceptance does not prove inbox placement.*

**Worked example:** Suppose a fictional sender observes **50 rejections** out of **1,000 attempted messages**. The recorded rejection share is **5%** of attempts; it does not measure inbox placement for the accepted messages. I would examine the response codes and affected providers before changing the sending setup.

Mailbox providers use their own filtering systems. Authentication, recipient complaints, sending patterns, and other signals can affect outcomes, but providers do not publish one universal reputation score or a complete ranking formula.

Deliverability is an ongoing result of how you collect addresses, send messages, and meet the requirements of each receiving provider. It is not a setting that guarantees placement.

This explainer focuses on what the term means, how it differs from acceptance and engagement, and how to interpret the available signals. For practical sending and authentication steps, see the [email deliverability checklist](/blog/email-deliverability-checklist/). For dated rates and benchmark samples, see my [email marketing statistics guide](/blog/email-marketing-statistics/).

Provider-specific statements below come from the cited guidance; this draft does not claim an inbox-placement test or sender-reputation measurement.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "What Is Email Deliverability? Inbox Placement and Signals",
  "description": "Email deliverability concerns whether messages reach the inbox. Examine authentication, sender reputation, placement tests and reporting limits.",
  "mainEntityOfPage": "https://martech.blog/blog/what-is-email-deliverability/",
  "dateModified": "2026-12-23",
  "author": {
    "@type": "Person",
    "name": "Kurma Prasad",
    "url": "https://martech.blog/author/kurma-prasad/"
  },
  "publisher": {
    "@type": "Organization",
    "name": "MarTech Blog",
    "url": "https://martech.blog/"
  }
}
</script>

## How does email deliverability work?

**Email passes through several receiving-system checks.** A provider may accept, defer, or reject a message, then apply its own filtering to accepted mail. The order and weight of those checks vary, and providers do not publish a complete decision process.

At connection, authentication, content, and filtering steps, a provider may use different technical or recipient signals. The sender can observe some outcomes, such as a rejection response or authentication result, but cannot infer every placement rule from one campaign.

**Server acceptance and inbox placement are different outcomes.** *A sending platform's "delivered" count may mean the receiving server accepted the message; it does not by itself show whether the inbox, promotions tab, or spam folder received it.*

**Each provider makes its own decision.** A message may reach one provider's inbox and another provider's spam folder. Use provider-specific reporting where available instead of treating one result as universal.

## What is sender reputation?

Sender reputation is a shorthand for how a provider views a sender over time. Providers may assess domains, IPs, complaints, and other signals differently; there is no public cross-provider score you can use as a universal diagnosis.

Invalid addresses and recipient complaints can indicate problems with list sources or expectations. A sudden change in sending volume can also complicate diagnosis. These signals do not reveal a provider's exact reasoning, so compare trends and provider feedback before changing several things at once.

Providers may assess domains and IP addresses separately. A shared IP is used by multiple senders, while a dedicated IP is assigned to one sender or organization. A dedicated IP can isolate some sending factors, but it does not guarantee placement or remove the need to monitor provider feedback.

**A new sending IP or domain has little sending history.** Teams using dedicated infrastructure should coordinate ramp-up with their email service provider and monitor results. The appropriate schedule depends on the system, volume, and recipient provider; avoid treating a generic warm-up timeline as a guarantee.

Some providers offer postmaster tools or complaint feedback. Those tools expose only the data they choose to provide and may aggregate or delay it. They can support an investigation, but they do not reveal every placement decision.

## How do mailbox providers decide where to place a message?

Mailbox providers filter incoming messages using systems that differ by provider. Their exact pipelines and weighting are not fully public, so treat the following as categories of evidence rather than a universal sequence.

**Connection and sender checks:** A provider may assess the sending IP, domain, and connection before or while processing a message. Rejection or deferral data can help identify a technical or reputation issue.

**Authentication:** SPF, DKIM, and DMARC help receiving systems check whether a sender is authorized and whether the visible From domain aligns with authenticated mail. Requirements differ by provider and sender volume.

**Message and recipient signals:** Providers may assess message content and recipient feedback. They do not publish a universal content score, and a particular phrase or layout does not determine placement by itself.

**Recipient feedback:** Complaints, unsubscribes, and other provider-visible responses can affect delivery decisions. Open tracking is not a reliable universal measure of human attention, and providers do not disclose the exact weight of engagement signals.

*The final placement is provider-specific.* Monitor outcomes and error messages instead of trying to reverse-engineer a single hidden score.

## What are SPF, DKIM, and DMARC?

**Email authentication lets receiving systems check whether a domain authorized a message and, for DKIM, whether signed content changed.** SPF, DKIM, and DMARC work together in different ways; they do not guarantee inbox placement.

SPF (Sender Policy Framework) is a DNS record that lists the mail servers and platforms allowed to send mail for your domain. When a receiving server gets a message, it checks the SPF record to confirm the sending server is authorized.

If the server is not listed, the message may fail authentication. SPF checks the envelope from address, which is the return-path used for bounces, not always the visible from address.

DKIM (DomainKeys Identified Mail) adds a digital signature to a message. The signing domain publishes a public key in DNS, and a receiving server can use it to check the signature. The signature travels with the message, though changes to signed content can invalidate it.

DMARC (Domain-based Message Authentication, Reporting and Conformance) builds on SPF and DKIM. It lets a domain owner publish a policy for messages that fail DMARC and can provide reports about authentication results. DMARC checks whether an SPF or DKIM authenticated domain aligns with the visible From domain under the domain's alignment mode.

Requirements depend on the receiving provider and sender volume. For personal Gmail accounts, [Google's sender guidelines](https://support.google.com/mail/answer/81126?hl=en) require all senders to use SPF or DKIM.

The guidelines describe bulk senders as those sending more than 5,000 messages a day to Gmail accounts; [Google's FAQ](https://support.google.com/a/answer/14229414?hl=en) phrases the threshold as "close to 5,000 or more" in 24 hours. Messages from subdomains count toward the same primary domain.

Bulk senders must use SPF, DKIM, and DMARC, align the sender domain for direct mail, and support one-click unsubscribe for marketing and subscribed messages. Google's guidance permits a DMARC policy of `p=none` for this requirement.

Check the current guidance for the exact wording and applicable details.

Google also says senders should keep spam rates reported in Postmaster Tools below 0.3%. These are Gmail-specific requirements and guidance, not a universal threshold for every mailbox provider. Check the [Gmail sender guidelines](https://support.google.com/mail/answer/81126) and [sender guidelines FAQ](https://support.google.com/a/answer/14229414) before applying them to a particular sending program.

The [Gmail FAQ](https://support.google.com/a/answer/14229414?hl=en) adds that senders should aim to stay below 0.1% and avoid reaching 0.3% or higher. That lower figure is Google's recommendation for Gmail, not a general email-industry benchmark. Keep the provider name and measurement source beside any complaint-rate threshold you cite.

## What affects inbox placement?

Several factors can affect placement. List quality matters because messages sent to invalid addresses can bounce, while unexpected mail can prompt complaints. The right suppression and consent rules depend on the program, provider, and applicable law.

Recipient responses provide context, but don't treat opens as a dependable measure of interest. Privacy features can load tracking pixels without a person reading a message, and each provider chooses which signals it uses.

Content and links can also affect how a message is handled. Deceptive sender details, broken links, or compromised destinations can create risks for recipients and providers.

Sending infrastructure matters. SPF, DKIM, DMARC, DNS configuration, and the behavior of your email service provider all affect whether a receiver can validate or accept a message. A separate sending subdomain can help teams organize mail streams, but it does not guarantee inbox placement.

Complaint metrics are provider-specific. Before comparing rates, check how the provider defines the reporting population and period. A complaint rate from one dashboard may not use the same denominator as a rate from another.

Sender identity should be recognizable to recipients. If a team changes its sending domain or From name, explain the change where appropriate and monitor provider-specific results.

## How do you measure email deliverability?

Deliverability is measured by placement and by reputation signals, not just by delivery rate.

Inbox placement is often estimated through seed-list testing: messages go to test addresses across providers, and the sender checks where they land. The reported percentage depends on the test's addresses and calculation, so keep its method beside the result.

Bounce rate reports messages that could not be delivered under the sending platform's definition. Hard bounces are permanent failures, such as invalid addresses; soft bounces are temporary failures, such as a full mailbox. Check the error reason and reporting rules before comparing bounce rates across platforms.

Spam complaint rate is a provider-reported measure of recipient complaints. Some providers offer complaint data or feedback programs; availability and calculation differ.

Authentication pass rate shows the percentage of messages that pass SPF, DKIM, and DMARC checks. Failures indicate misconfigured records or unauthorized sending.

Open, click, and unsubscribe rates provide additional context. Open tracking can be affected by privacy features: [Apple explains that Mail Privacy Protection can download remote content in the background](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/), even when a person does not engage with the message. Read opens alongside placement or provider data rather than treating them as proof that someone read an email.

A table of common deliverability metrics appears below.

| Metric | What it measures | Limitation to keep in view |
|--------|------------------|---------------------------|
| Server acceptance | Messages accepted by a receiving server | Does not reveal inbox or spam placement |
| Seed-test placement | Folder placement for test addresses | Test addresses may not represent every subscriber |
| Hard bounce rate | Permanent delivery failures | The cause and reporting rules vary by provider |
| Spam complaint rate | Provider-reported user complaints | Definitions and thresholds differ by provider |
| Authentication results | SPF, DKIM, and DMARC pass or fail data | A pass does not guarantee inbox placement |
| Opens and clicks | Tracked message and link activity | Tracking and attribution have limitations |

Track metrics with enough detail to compare like with like: the sending domain, provider, campaign type, and measurement period. A change affecting one provider or message type can point to a different investigation from a change across the whole program.

## What can an inbox placement test tell you?

**A seed test sends a message to test mailboxes and records whether those accounts place it in the inbox, spam, or another folder.** It can help compare results across the test providers and addresses used. It cannot observe every subscriber's mailbox or guarantee that a real recipient sees the same placement.

Read the test conditions before acting on the result. Check which providers and account types are represented, whether the test used the same sending domain and authentication as the real campaign, and whether the message used the same content and links. A test from a different domain or sending platform may not diagnose the live campaign.

Use the result with provider feedback and campaign data. If a seed test suggests spam placement but the sending platform reports high acceptance, the two reports may be describing different steps. Keep each data source's definition attached to the result.

## How can you tell whether a problem is provider-specific?

**Compare similar messages across receiving providers, but keep the conditions consistent.** Use the same campaign, sending domain, audience segment, and time period where possible. Then review each provider's rejection or deferral messages, authentication results, postmaster data, and seed-test results.

If one provider shows a change and others do not, check that provider's current requirements and available feedback first. If several providers change at once, look for a shared cause such as a DNS change, a sending-volume shift, or an audience-source change. These patterns help narrow an investigation; they do not prove the cause.

Record the date, message type, audience, provider, and metric definition for each observation. This makes later comparisons more useful and prevents a temporary result from being mistaken for a lasting change.

## What assumptions lead to poor deliverability diagnosis?

**Treating acceptance as inbox placement** leads teams to believe a high "delivered" rate proves that messages reached the inbox. Check what the sending platform means by delivered, then use a placement test or provider feedback for a different signal.

**Treating authentication as a guarantee** confuses sender verification with a placement decision. SPF, DKIM, and DMARC help receivers validate mail and meet provider requirements; they do not ensure that an authenticated message lands in the inbox.

**Treating opens as people** can make a campaign seem more engaging than the evidence supports. Apple says Mail Privacy Protection can download remote email content in the background, and some recipients block it. Use click and conversion measures with their own definitions and limits.

**Treating one threshold as universal** can lead teams to apply one provider's rule to every mailbox. Google's guidance for Gmail is specific to its service and sender categories. Check the rules that apply to the receiving provider and volume.

**Changing several variables together** makes it hard to learn why results changed. Keep a dated record of the affected provider, campaign, audience, sending setup, and metric definitions. Then investigate the most likely difference before making another change.

## What information should a deliverability report include?

**A useful report states the reporting system, date range, message type, audience, sending domain, and metric definitions.** It separates accepted messages from placement tests and recipient actions. If a number comes from a provider's postmaster service, say which provider supplied it.

Keep the raw provider error or response code when available. A summary such as "deliverability declined" hides whether the sender saw a rejection, a temporary deferral, a bounce, or a placement change. The specific event gives the email and infrastructure teams a clearer starting point.

If two dashboards disagree, compare their data sources and denominators before averaging them. One may count accepted messages while another estimates inbox placement. Those numbers can both be valid without measuring the same event.

## How do you investigate a change in deliverability data?

Start by naming the observation, not the assumed cause. A rejection, a rise in hard bounces, a provider-reported complaint increase, and a seed test showing spam placement describe different events. Record the provider, message type, audience, sending domain, date range, and reporting definition before comparing results.

Compare like with like. If one provider or message type changed, check its own error codes and postmaster reports; if several changed together, review shared configuration, recent sending volume, and audience sources. Patterns narrow the investigation but do not prove a cause.

For setup and sending actions, use the [email deliverability checklist](/blog/email-deliverability-checklist/). This page explains what the measurements can and cannot tell you; the checklist covers implementation tasks.

For campaign planning and automation context, see the [B2B email marketing guide](/blog/b2b-email-marketing-guide/) and [lifecycle marketing automation guide](/blog/lifecycle-marketing-automation/).

## Frequently asked questions

### What is email deliverability in simple terms?

Email deliverability is whether a message reaches the recipient's mailbox and where the provider places it, such as the inbox or spam folder. A sending platform's "delivered" status may only mean the receiving server accepted it.

### How is deliverability different from delivery?

Delivery is the hand-off to the receiving server. Deliverability is placement: inbox, promotions, spam, or rejection. A message can be delivered but never seen because it landed in spam.

### What affects sender reputation?

Providers may consider sending domains, IPs, complaints, authentication, and other signals. The exact factors and their weight vary, so use provider feedback instead of assuming one universal reputation score.

### Do I need SPF, DKIM, and DMARC?

Requirements depend on the provider and sending volume. Google requires senders to personal Gmail accounts to use SPF or DKIM. Its [guidelines](https://support.google.com/mail/answer/81126?hl=en) describe bulk senders as sending more than 5,000 messages a day to Gmail accounts; its [FAQ](https://support.google.com/a/answer/14229414?hl=en) says "close to 5,000 or more" in 24 hours. Google counts subdomains under the same primary domain and says bulk-sender status does not expire. Check the current guidance for the requirements that apply.

### How do I measure email deliverability?

Track placement tests, hard bounces, provider-reported complaints, authentication results, and engagement metrics. Keep each metric's source and definition with the result.

### What spam complaint rate should I use?

Use the receiving provider's current guidance. Google's [sender guidelines](https://support.google.com/mail/answer/81126?hl=en) say to keep Gmail Postmaster Tools spam rates below 0.3%; its [FAQ](https://support.google.com/a/answer/14229414?hl=en) recommends staying below 0.1% and warns against reaching 0.3% or higher. Those figures are specific to Gmail and do not establish a universal threshold.

## Sources

- [Google: Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en) (checked 2026-12-23)
- [Google: Email sender guidelines FAQ](https://support.google.com/a/answer/14229414?hl=en) (checked 2026-12-23)
- [Apple: Mail Privacy Protection](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/) (checked 2026-12-23)
- /blog/b2b-email-marketing-guide/ — B2B email marketing guide (existing Astro page)
- /blog/lifecycle-marketing-automation/ — Lifecycle marketing automation guide (existing Astro page)
- /blog/email-deliverability-checklist/ — Email deliverability checklist (existing Astro page)

## Editorial note

The provider-specific authentication and complaint-rate examples above refer to Google's published requirements for personal Gmail accounts. This draft does not claim hands-on testing or state universal rules for other mailbox providers.

Overlap risks:
- /blog/b2b-email-marketing-guide/ covers campaign strategy. This page focuses on inbox placement.
- /blog/lifecycle-marketing-automation/ covers automation workflows. Deliverability affects whether those workflows succeed.
- /blog/email-deliverability-checklist/ is a tactical checklist. This page explains the concepts behind it. Link between them.
