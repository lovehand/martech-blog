import { editorialFaq, source, sources, type FAQ } from "../model.ts";

const local = {
  gaSettings: source("[GA4] Select attribution settings", "https://support.google.com/analytics/answer/10597962?hl=en", "Google Analytics Help"),
  gaConsentModeling: source("[GA4] Behavioral modeling for consent mode", "https://support.google.com/analytics/answer/11161109?hl=en", "Google Analytics Help"),
  adsModels: source("About attribution models", "https://support.google.com/google-ads/answer/6259715?hl=en", "Google Ads Help"),
  adsDda: source("About data-driven attribution", "https://support.google.com/google-ads/answer/6394265?hl=en", "Google Ads Help"),
  adsWindows: source("About conversion windows", "https://support.google.com/google-ads/answer/3123169?hl=en", "Google Ads Help"),
  adsViewThrough: source("About view-through conversions", "https://support.google.com/google-ads/answer/16542520?hl=en", "Google Ads Help"),
  adsModeled: source("About modeled online conversions", "https://support.google.com/google-ads/answer/10081327?hl=en", "Google Ads Help"),
  adsOffline: source("About offline conversion imports", "https://support.google.com/google-ads/answer/2998031?hl=en", "Google Ads Help"),
  adobeModels: source("Attribution components", "https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/attribution/models", "Adobe Experience League"),
  hubspotAttribution: source("Create attribution reports", "https://knowledge.hubspot.com/reports/create-attribution-reports", "HubSpot Knowledge Base"),
  salesforceInfluence: source("CampaignInfluence", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaigninfluence.html", "Salesforce Developers")
};

const faqs: FAQ[] = [
  editorialFaq({
    id: "faq-marketing-attribution-definition", category: "marketing-attribution", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is marketing attribution?",
    answer: "Marketing attribution is a method for assigning credit for a measured outcome, such as a purchase or a qualified lead, to the marketing touchpoints recorded before it, using defined rules or a statistical model. It describes how credit is allocated, not necessarily the causal effect of each channel.\n\nFor example, a buyer who clicks a paid social ad, later reads a blog post from organic search and then books a demo from an email link has three recorded touchpoints. A last-touch rule gives the email all the credit; a linear rule splits it three ways. The result depends on the conversion definition, the touchpoints you can observe, the lookback window and the model, so record all four next to every attribution report. The [marketing attribution models guide](/blog/marketing-attribution-models/) walks through one order under each model.",
    articles: ["/blog/marketing-attribution-models/", "/blog/what-is-attribution-modeling/", "/blog/dark-social-and-journey-analytics/"],
    related: ["marketing-analytics", "marketing-mix-modeling", "incrementality-testing"],
    sources: [sources.gaAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-touchpoint", category: "marketing-attribution", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What counts as a touchpoint in marketing attribution?",
    answer: "A touchpoint is any recorded interaction between a person or account and your marketing that the attribution system can tie to the same identity before the conversion. Typical examples are an ad click, a tagged email click, an organic search visit, a form fill, a webinar attendance or a sales meeting logged in the CRM.\n\nWhat counts is a configuration choice, not a fact about the buyer. Many web tools only see sessions with a known source, while impressions, podcast mentions, word of mouth and private shares rarely appear at all. [Dark social and journey analytics](/blog/dark-social-and-journey-analytics/) explains why those gaps should be labeled rather than guessed. Before comparing reports, list which interaction types are eligible, how each is identified (UTM, click ID or CRM activity) and whether impressions are included, because adding or removing one touchpoint type changes every channel's share.",
    articles: ["/blog/dark-social-and-journey-analytics/", "/blog/marketing-attribution-models/", "/blog/utm-campaign-tracking-guide/"],
    related: ["marketing-analytics", "identity-resolution"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-lookback-window", category: "marketing-attribution", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is an attribution lookback window?",
    answer: "A lookback window is the period before a conversion during which touchpoints are eligible for credit. With a 30-day window, a click 45 days before the purchase receives nothing, even though it was recorded.\n\nPlatforms use different defaults and options. Google Analytics documents a 30-day default for acquisition key events and 90 days for other key events, with shorter options, and applies lookback changes going forward. Google Ads uses a separate conversion window counted from the ad interaction, with a 30-day click-through default. Adobe Analytics offers the reporting window or fixed windows such as 30 or 90 days. Choose a window that covers your typical time to conversion, and note it on every report, because two tools with different windows will disagree even when they receive identical data. [Attribution modeling basics](/blog/what-is-attribution-modeling/) lists the other settings to record.",
    articles: ["/blog/what-is-attribution-modeling/", "/blog/marketing-attribution-models/"],
    related: ["google-analytics-4", "ppc-advertising"],
    sources: [local.gaSettings, local.adsWindows, local.adobeModels]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-single-vs-multi-touch", category: "marketing-attribution", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What is the difference between single-touch and multi-touch attribution?",
    answer: "Single-touch attribution gives 100% of the credit to one interaction, usually the first or the last recorded touchpoint. Multi-touch attribution splits credit across several touchpoints in the path, either with fixed rules such as linear or position-based weights, or with a data-driven model.\n\nSingle-touch models are easy to explain and audit, which makes them useful for a narrow question such as which channels most often open or close journeys. They ignore everything in between. Multi-touch models show more of the path, but they need consistent tracking and identity across sessions and devices, and they still only distribute credit among the touchpoints you captured. Neither type measures incremental lift. The [marketing attribution models guide](/blog/marketing-attribution-models/) compares the same order under both approaches.",
    articles: ["/blog/marketing-attribution-models/", "/blog/what-is-attribution-modeling/"],
    related: ["marketing-analytics", "marketing-mix-modeling"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-view-through", category: "marketing-attribution", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is the difference between click-through and view-through attribution?",
    answer: "Click-through attribution credits a conversion to an ad someone clicked; view-through attribution credits an ad someone saw but did not interact with before converting. In Google Ads, for example, view-through conversions exclude people who also interacted with another of your ads, use a separate window counted from the impression, and for most campaign types appear in their own column rather than the main Conversions column.\n\nView-through credit is weaker evidence. A person who scrolled past a display ad may have bought anyway, and Google notes that a longer view-through window usually records more conversions. Report click-through and view-through results separately, keep windows short and documented, and never fold view-through conversions into a blended total without a label. If a display or video budget depends on view-through numbers, test the channel with a holdout as the [incrementality testing guide](/blog/incrementality-testing-in-marketing/) describes.",
    articles: ["/blog/incrementality-testing-in-marketing/", "/blog/marketing-attribution-models/"],
    related: ["programmatic-advertising", "ppc-advertising", "incrementality-testing"],
    sources: [local.adsViewThrough]
  }),
  editorialFaq({
    id: "faq-attribution-models", category: "marketing-attribution", subtopic: "Attribution models", origin: "Authoritative documentation",
    question: "What are common marketing attribution models?",
    answer: "Common rule-based models are first touch, last touch, linear, time decay and position-based, which gives fixed shares to the first and last touchpoints and splits the rest. Data-driven or algorithmic models estimate credit from your own converting and non-converting paths. Some tools add others: Adobe Analytics, for example, also documents participation and same-touch models.\n\nEach model answers a different question, and availability varies by tool. Google Analytics offers data-driven and two last-click models after retiring first click, linear, time decay and position-based in November 2023, while HubSpot lists first touch, last touch, linear, time decay and an empirical model. Whatever you choose, document the model, eligible touchpoints, lookback window and conversion definition. The [marketing attribution models guide](/blog/marketing-attribution-models/) shows how one order's credit moves under each rule.",
    articles: ["/blog/marketing-attribution-models/", "/blog/what-is-attribution-modeling/", "/best-tools/analytics-attribution/"],
    related: ["marketing-analytics", "marketing-mix-modeling", "incrementality-testing"],
    sources: [sources.gaAttribution, local.adobeModels, local.hubspotAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-first-vs-last-touch", category: "marketing-attribution", subtopic: "Attribution models", origin: "MarTech Blog content",
    question: "When should you use first-touch versus last-touch attribution?",
    answer: "Use first touch when the question is which channels start journeys, and last touch when it is which channels are present right before conversion. Both give one touchpoint 100% of the credit, so each hides the rest of the path.\n\nOn a $900 order that began with a paid search click and ended with an organic search visit, first touch credits the full $900 to paid search and last touch credits it to organic search. Neither figure says which visit made the sale happen. First touch is sensitive to how far back your data goes and how often cookies reset, so a returning customer can look new. Last touch tends to favor channels that capture existing demand, such as branded search and retargeting. Read both side by side; the [marketing attribution models guide](/blog/marketing-attribution-models/) has the full worked example.",
    articles: ["/blog/marketing-attribution-models/", "/blog/what-is-attribution-modeling/"],
    related: ["marketing-analytics", "ppc-advertising"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-linear", category: "marketing-attribution", subtopic: "Attribution models", origin: "MarTech Blog content",
    question: "How does linear attribution work?",
    answer: "Linear attribution splits credit equally across every eligible touchpoint in the path. With three recorded touchpoints on a $900 order, each channel receives $300; with six, each receives $150.\n\nThe model is simple and transparent, and it stops any single channel from taking all the credit. Its weakness is that it treats every interaction as equally important: an accidental banner click counts as much as a pricing-page visit or a sales demo. It also rewards long paths, so a channel that produces many low-value repeat visits can gain share without contributing more. Use linear as a readable reference point for participation across a journey, and check the path lengths behind the totals. [Attribution modeling basics](/blog/what-is-attribution-modeling/) compares it with the other rule-based models.",
    articles: ["/blog/what-is-attribution-modeling/", "/blog/marketing-attribution-models/"],
    related: ["marketing-analytics"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-time-decay", category: "marketing-attribution", subtopic: "Attribution models", origin: "Authoritative documentation",
    question: "How does time-decay attribution assign credit?",
    answer: "Time-decay attribution gives more credit to touchpoints closer to the conversion and less to earlier ones, usually through a half-life: a touchpoint one half-life before the conversion gets half the weight of one at the moment of conversion. Adobe Analytics, for example, documents a default half-life of 7 days that you can change.\n\nThe model suits short purchase cycles with a clear decision phase, such as a promotion or a renewal. It undervalues awareness work and the early research common in long B2B cycles, because a webinar 60 days before a deal receives very little credit. Choose the half-life from your own time-to-conversion data rather than a default, and record it with the report. HubSpot and Adobe include the model, while Google Analytics retired it, so check availability in your tool and in the [attribution software buying guide](/best-tools/analytics-attribution/).",
    articles: ["/best-tools/analytics-attribution/", "/blog/marketing-attribution-models/"],
    related: ["marketing-analytics", "account-based-marketing"],
    sources: [local.adobeModels, local.hubspotAttribution, sources.gaAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-position-based", category: "marketing-attribution", subtopic: "Attribution models", origin: "Authoritative documentation",
    question: "What are U-shaped, W-shaped and J-shaped attribution models?",
    answer: "These are position-based models that give fixed shares of credit to particular touchpoints and split the remainder across the middle. In Adobe Analytics' definitions, U-shaped gives 40% to the first touch, 40% to the last and 20% across the rest; J curve gives 60% to the last, 20% to the first and 20% to the middle; inverse J reverses that. W-shaped models, offered by some B2B tools, add a third anchored touchpoint in the middle of the journey, such as lead creation.\n\nThe shares are conventions, not estimates from your data. They encode a belief that opening and closing a journey matter most. Use them when that belief matches how your team sells and you can explain it to finance. Vendors change these options: HubSpot, for example, has replaced its U, W, J and inverse J models with an empirical model, so confirm current support in the [attribution software buying guide](/best-tools/analytics-attribution/).",
    articles: ["/best-tools/analytics-attribution/", "/blog/marketing-attribution-models/"],
    related: ["account-based-marketing", "crm-software"],
    sources: [local.adobeModels, local.hubspotAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-data-driven", category: "marketing-attribution", subtopic: "Attribution models", origin: "Authoritative documentation",
    question: "How does data-driven attribution work?",
    answer: "Data-driven attribution estimates each touchpoint's share of credit from your own path data instead of fixed rules. It compares paths that converted with paths that did not and asks how the likelihood of conversion changes when a touchpoint is present. Google describes a counterfactual approach that produces fractional credit summing to one per conversion, and Adobe's algorithmic model uses a game-theory method related to the Shapley value.\n\nThe model is specific to your account and conversion action, so results shift as data changes. It needs volume: Google Ads recommends at least 200 conversions and 2,000 ad interactions within 30 days for its model. It cannot credit touchpoints it never observes, and it is still built on observed patterns rather than an experiment. Ask any vendor which paths are used, how often the model retrains and how it handles low volume. The [marketing attribution models guide](/blog/marketing-attribution-models/) covers these limits.",
    articles: ["/blog/marketing-attribution-models/", "/best-tools/analytics-attribution/"],
    related: ["google-analytics-4", "ppc-advertising", "incrementality-testing"],
    sources: [sources.gaAttribution, local.gaSettings, local.adsDda, local.adobeModels]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-choose-model", category: "marketing-attribution", subtopic: "Attribution models", origin: "MarTech Blog content",
    question: "How do you choose an attribution model?",
    answer: "Choose the model that matches the question you need answered, then check how much the answer changes under a second model. Which channels start journeys calls for first touch; which channels are present at the decision calls for last touch; how credit spreads across a long path calls for linear, position-based or data-driven.\n\nThen check practical limits. Data-driven needs enough conversions and consistent tracking, rule-based models need weights you can defend, and every model needs a lookback window that covers your sales cycle. Agree the model with the people who will act on it, usually marketing, sales operations and finance, and keep it fixed for a reporting period so trends stay comparable. If a decision would flip between two reasonable models, attribution cannot settle it and an experiment is the better next step. The [attribution software buying guide](/best-tools/analytics-attribution/) lists which models common tools support.",
    articles: ["/best-tools/analytics-attribution/", "/blog/marketing-attribution-models/"],
    related: ["marketing-analytics", "incrementality-testing"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-data-requirements", category: "marketing-attribution", subtopic: "Data and setup", origin: "MarTech Blog content",
    question: "What data do you need for multi-touch attribution?",
    answer: "You need a reliable record of touchpoints, a reliable record of conversions and a way to join them to the same person or account. In practice that means consistent campaign tags or click IDs on paid and owned links, timestamps, a stable identifier such as a first-party cookie, login or CRM contact ID, and a conversion event with a value where revenue matters.\n\nFor B2B, add CRM fields that tie contacts to accounts and opportunities, plus offline activity such as events and sales meetings. Cost data by campaign lets you compare credit with spend. Audit the gaps before building models: if 20 of 100 CRM conversions lack a campaign field, 20% of the credit is unassigned before any model runs. The [UTM campaign tracking guide](/blog/utm-campaign-tracking-guide/) and [customer identity resolution](/blog/customer-identity-resolution/) cover the two most common gaps.",
    articles: ["/blog/utm-campaign-tracking-guide/", "/blog/customer-identity-resolution/", "/best-tools/analytics-attribution/"],
    related: ["identity-resolution", "crm-software", "first-party-data"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-campaign-tags", category: "marketing-attribution", subtopic: "Data and setup", origin: "MarTech Blog content",
    question: "How do inconsistent campaign tags affect attribution?",
    answer: "Inconsistent tags split one campaign or channel into several rows, or push traffic into the wrong channel, so credit lands on labels that do not reflect what ran. If 180 visits arrive tagged with the medium email and 20 with Email, a report filtered to the lowercase value misses 10% of that campaign.\n\nCommon causes are mixed capitalization, synonyms such as newsletter and e-mail, missing medium values, UTMs on internal links that overwrite the original source, and manual tags that conflict with platform auto-tagging. Fix the problem upstream: publish a naming dictionary with approved source, medium and campaign values, generate links from a shared builder and review new values weekly. Historical data can be remapped in a transformation layer, but keep a record of every mapping so trends stay explainable. The [UTM campaign tracking guide](/blog/utm-campaign-tracking-guide/) and the [bulk UTM builder](/tools/bulk-utm-builder/) help standardize links.",
    articles: ["/blog/utm-campaign-tracking-guide/", "/tools/bulk-utm-builder/"],
    related: ["google-analytics-4", "data-governance"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-cross-device", category: "marketing-attribution", subtopic: "Data and setup", origin: "MarTech Blog content",
    question: "How do cross-device journeys affect attribution?",
    answer: "Cross-device journeys break attribution when the same person appears as two or more unrelated visitors. Someone who clicks a social ad on a phone and later buys on a work laptop can show up as a social visit with no conversion plus a direct or organic conversion with no earlier touch.\n\nTools narrow the gap by joining devices through a shared identifier, such as a login, a CRM contact ID or an email captured at sign-up, or through platform signals where the person is signed in. Each method covers only part of the audience, linking requires permissions that may not be available, and probabilistic matching adds uncertainty. Measure the gap instead of assuming it is small: compare results for known, logged-in users with anonymous visitors, and treat first-touch credit for anonymous users with caution. [Customer identity resolution](/blog/customer-identity-resolution/) explains deterministic and probabilistic matching.",
    articles: ["/blog/customer-identity-resolution/", "/blog/dark-social-and-journey-analytics/", "/blog/marketing-attribution-models/"],
    related: ["identity-resolution", "first-party-data"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-consent-privacy", category: "marketing-attribution", subtopic: "Data and setup", origin: "Authoritative documentation",
    question: "How do consent choices and privacy controls affect attribution?",
    answer: "Consent choices, browser restrictions and ad blockers remove touchpoints from the record, so attribution credits only the journeys it can still see. If people who decline analytics cookies are more common on some channels or devices, those channels lose credit for reasons unrelated to performance.\n\nSome platforms fill part of the gap with modeling. Google Analytics, for example, can estimate the behavior of users who decline cookies from similar consenting users, but only when the property meets consent mode and volume requirements, and the result is an estimate rather than observed data. Respect the choices rather than working around them. Track the share of traffic and conversions in each consent state, show it next to attribution results, and treat a sudden channel decline after a banner or tag change as a measurement change first. [Cookieless marketing strategies](/blog/cookieless-marketing-strategies/) covers measurement options when identifiers are limited.",
    articles: ["/blog/cookieless-marketing-strategies/", "/blog/consent-management-platforms/"],
    related: ["consent-management", "first-party-data", "google-analytics-4"],
    sources: [local.gaConsentModeling]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-direct-traffic", category: "marketing-attribution", subtopic: "Data and setup", origin: "Authoritative documentation",
    question: "How should attribution treat direct and unattributed traffic?",
    answer: "Treat direct and unattributed conversions as a known gap, not as a channel that earned credit. Direct usually means the visit arrived without a referrer or campaign information: a typed URL or bookmark, but also untagged email links, links opened from apps or documents, and broken redirects.\n\nGoogle Analytics, for example, excludes direct visits from attribution credit unless the whole path is direct, which shifts credit to the last known channel. Other tools keep direct as its own row. Either way, report the share of conversions with no known source, trend it over time and investigate jumps before moving budget. Do not relabel direct traffic as dark social or word of mouth without evidence; [dark social and journey analytics](/blog/dark-social-and-journey-analytics/) explains how to keep observed visits, self-reported answers and estimates separate.",
    articles: ["/blog/dark-social-and-journey-analytics/", "/blog/utm-campaign-tracking-guide/"],
    related: ["google-analytics-4", "marketing-analytics"],
    sources: [sources.gaAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-offline-conversions", category: "marketing-attribution", subtopic: "Data and setup", origin: "Authoritative documentation",
    question: "How do you include offline conversions and sales activity in attribution?",
    answer: "Include offline outcomes by recording them in a system that already holds the marketing touchpoints, usually the CRM, and by sending them back to ad platforms with an identifier captured at the original click or form fill. Google Ads, for example, supports offline conversion imports that tie a later sale or qualified call to an earlier ad click.\n\nThe workflow has three parts. Capture identifiers when the lead arrives, such as a click ID and the campaign fields on the contact record. Record the offline outcome, such as an opportunity stage or closed sale, with a date and value. Then import or sync it on a schedule and check the match rate. Sales meetings and events can be logged as touchpoints too, labeled as sales-recorded activity. The [CRM integration guide](/blog/crm-integration/) and [CRM analytics](/blog/crm-analytics/) cover the record structure this depends on.",
    articles: ["/blog/crm-integration/", "/blog/crm-analytics/"],
    related: ["crm-software", "ppc-advertising", "lead-management"],
    sources: [local.adsOffline]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-self-reported", category: "marketing-attribution", subtopic: "Data and setup", origin: "MarTech Blog content",
    question: "Should you add a self-reported attribution question to your forms?",
    answer: "A self-reported question, such as a field asking how someone heard about you, is worth adding as a separate signal rather than a replacement for tracked attribution. It can surface influences that tracking misses, such as podcasts, peer recommendations, communities and events.\n\nAnswers are recollections. People forget the first exposure, name the most recent one or pick the most convenient option, and the wording and placement of the question shape the answers. Store the response in its own field labeled as self-reported, note the response rate and code free-text answers into a short list of themes. Compare those themes with tracked first-touch data instead of merging the two; when they disagree, the gap itself is useful information. [Dark social and journey analytics](/blog/dark-social-and-journey-analytics/) shows how to report observed and self-reported evidence side by side.",
    articles: ["/blog/dark-social-and-journey-analytics/", "/blog/marketing-attribution-models/"],
    related: ["lead-management", "marketing-analytics"]
  }),
  editorialFaq({
    id: "faq-attribution-causality", category: "marketing-attribution", subtopic: "Interpreting results", origin: "Authoritative documentation",
    question: "Does marketing attribution prove that a channel caused a conversion?",
    answer: "Attribution on its own does not prove that a channel caused a conversion. Most methods allocate credit based on observed paths or configured rules, and that association does not show what would have happened without the marketing activity. A retargeting ad can sit last in many paths simply because it targets people who were already close to buying.\n\nEven data-driven models, which compare converting and non-converting paths, work only with the touchpoints they can observe and the patterns in past data. Causal questions, such as whether a channel adds sales you would not otherwise get, are better answered with a holdout or geo experiment, or with a calibrated marketing mix model. The [incrementality testing guide](/blog/incrementality-testing-in-marketing/) explains how to set up that comparison.",
    articles: ["/blog/marketing-attribution-models/", "/blog/incrementality-testing-in-marketing/", "/blog/what-is-marketing-mix-modeling/"],
    related: ["incrementality-testing", "marketing-mix-modeling", "marketing-analytics"],
    sources: [sources.gaAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-why-use", category: "marketing-attribution", subtopic: "Interpreting results", origin: "MarTech Blog content",
    question: "If attribution cannot prove causation, why use it?",
    answer: "Attribution is useful for describing journeys and making fast, low-cost comparisons that experiments cannot provide every day. It shows which campaigns, keywords and content appear in converting paths, how long journeys take and where tracking is broken, at a level of detail that marketing mix models and holdout tests rarely reach.\n\nUse it for questions it can answer: which creative variants appear in more converting paths, which campaigns introduce new contacts, how credit shifts when a channel is paused. Treat the output as a directional signal and confirm larger budget moves with an experiment. One workable split is attribution for weekly optimization, a [marketing mix model](/blog/what-is-marketing-mix-modeling/) for annual budget allocation and holdout tests to check both, as the [attribution software buying guide](/best-tools/analytics-attribution/) outlines.",
    articles: ["/blog/what-is-marketing-mix-modeling/", "/best-tools/analytics-attribution/", "/blog/marketing-attribution-models/"],
    related: ["marketing-mix-modeling", "incrementality-testing"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-platforms-disagree", category: "marketing-attribution", subtopic: "Interpreting results", origin: "MarTech Blog content",
    question: "Why do different platforms claim credit for the same conversion?",
    answer: "Each ad platform attributes conversions with its own data, model and windows, and it can see only its own touchpoints, so several platforms can each claim the same sale. A buyer who saw a social ad, clicked a search ad and opened an email may be counted as a conversion by the social platform through a view, by the search platform through a click, and by the email tool.\n\nDifferences also come from counting rules, time zones, modeled conversions and whether results are dated by the ad interaction or the conversion. Do not add platform-reported conversions together, because the sum will usually exceed actual orders. Keep one deduplicated record of outcomes, such as orders or CRM opportunities, and read each platform's figure as its own view of influence. [Attribution modeling basics](/blog/what-is-attribution-modeling/) lists the checks for reconciling two systems.",
    articles: ["/blog/what-is-attribution-modeling/", "/blog/cookieless-marketing-strategies/"],
    related: ["ppc-advertising", "social-media-marketing", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-model-comparison", category: "marketing-attribution", subtopic: "Interpreting results", origin: "Authoritative documentation",
    question: "How do you compare attribution models side by side?",
    answer: "Run the same conversions, date range, lookback window and touchpoint set through two or more models, then compare each channel's share of credit rather than the totals, which should match. Google Ads and Google Analytics both include model comparison reports for this.\n\nLook for channels whose share moves a lot between models. A channel that gains under first touch and loses under last touch mostly opens journeys; one that does the opposite mostly closes them. Channels that stay stable are less sensitive to the rules you choose. For example, if paid social holds 10% of credit under last touch and 25% under first touch, the budget case depends on how much you value introductions. Agreement between models does not prove causation; it only means the rules agree on the observed paths. The [marketing attribution models guide](/blog/marketing-attribution-models/) uses one order to show the effect.",
    articles: ["/blog/marketing-attribution-models/", "/blog/what-is-attribution-modeling/"],
    related: ["google-analytics-4", "ppc-advertising"],
    sources: [local.adsModels, sources.gaAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-fractional-conversions", category: "marketing-attribution", subtopic: "Interpreting results", origin: "Authoritative documentation",
    question: "Why does attribution show fractional conversions?",
    answer: "Fractional conversions appear because multi-touch models split one conversion across several touchpoints. Under a linear model, a sale with three touchpoints gives each channel 0.33 of a conversion, and data-driven attribution in Google Analytics assigns fractional credit that sums to one per conversion.\n\nThe decimals are correct, but they confuse readers. A campaign can show 12.4 attributed conversions while its own ad platform claims 20, and a row-level export may not add up to whole numbers until you sum every channel. Round only for display, keep full precision in calculations and label the column as attributed conversions so nobody compares it with counts of orders or leads. Cost per attributed conversion uses the same fractional denominator, so explain it before it appears in a budget discussion. [Attribution modeling basics](/blog/what-is-attribution-modeling/) covers how credit is split.",
    articles: ["/blog/what-is-attribution-modeling/", "/blog/marketing-attribution-models/"],
    related: ["google-analytics-4", "marketing-reporting"],
    sources: [local.gaSettings]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-modeled-conversions", category: "marketing-attribution", subtopic: "Interpreting results", origin: "Authoritative documentation",
    question: "What are modeled conversions in attribution reports?",
    answer: "Modeled conversions are conversions whose link to an ad interaction a platform estimates because it cannot observe that link directly, for example because of consent choices, browser restrictions or cross-device gaps. In Google Ads, modeling estimates which ad interaction led to a conversion; it does not decide whether a conversion took place.\n\nGoogle reports modeled and observed conversions together in the same columns and notes that recent figures can take several days to settle and may rise after the fact. That changes how you read recent results: a campaign can look weak on Monday and better by Friday. Avoid judging the last few days, note which platforms include modeled figures, and compare platform totals with observed outcomes, such as CRM opportunities, before using them in budget decisions. [Cookieless marketing strategies](/blog/cookieless-marketing-strategies/) explains why modeled values should be labeled in reports.",
    articles: ["/blog/cookieless-marketing-strategies/", "/blog/what-is-attribution-modeling/"],
    related: ["ppc-advertising", "consent-management"],
    sources: [local.adsModeled]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-assisted-conversions", category: "marketing-attribution", subtopic: "Interpreting results", origin: "Authoritative documentation",
    question: "What is an assisted conversion?",
    answer: "An assisted conversion is a conversion where a channel or campaign appeared in the path but was not the final credited touchpoint. A channel with many assists and few last-touch conversions tends to introduce or re-engage buyers rather than close them. Google Ads, for example, shows assisted conversions in its attribution reports.\n\nAssist counts help you avoid cutting a channel that looks weak under last touch. They have limits: an assist means presence, not contribution, and a channel that sends many low-intent visits can collect assists simply by being frequent. Read assists alongside the ratio of assisted to last-touch conversions, and look at the conversion paths behind them. If the decision is whether to keep funding an assisting channel, a holdout test planned with the [incrementality holdout planner](/tools/incrementality-holdout-planner/) gives a clearer answer than more path data.",
    articles: ["/tools/incrementality-holdout-planner/", "/blog/marketing-attribution-models/"],
    related: ["ppc-advertising", "incrementality-testing"],
    sources: [local.adsWindows]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-budget-decisions", category: "marketing-attribution", subtopic: "Channel and budget decisions", origin: "MarTech Blog content",
    question: "How should you use attribution data when setting budgets?",
    answer: "Use attribution data to rank and adjust spend within a channel and to spot problems, and use experiments or marketing mix models for large shifts between channels. Attributed revenue tends to favor channels that capture existing demand, so moving budget purely by attributed return can starve the channels that create it.\n\nStart with data quality: unknown sources, missing CRM links and recent tracking changes. Compare at least two models, and look at cost per attributed outcome alongside volume. Move budget in steps, set a review date and watch outcomes you trust, such as orders or qualified opportunities, rather than attributed totals alone. When a decision would move a large share of budget, test it with a holdout or geo experiment first. The [ROAS break-even calculator](/tools/roas-break-even-calculator/) and the [marketing budget planner](/tools/marketing-budget-planner/) help frame the targets.",
    articles: ["/tools/roas-break-even-calculator/", "/tools/marketing-budget-planner/", "/blog/marketing-attribution-models/"],
    related: ["marketing-mix-modeling", "incrementality-testing", "ppc-advertising"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-branded-search", category: "marketing-attribution", subtopic: "Channel and budget decisions", origin: "MarTech Blog content",
    question: "Why does branded search get so much attribution credit?",
    answer: "Branded search often sits at the end of a journey because people search for a company name when they are ready to act, so last-touch and many position-based models give it a large share of credit. The demand behind that search was frequently created elsewhere, by a recommendation, an ad, an event or content.\n\nThat makes branded search a demand-capture channel in most reports. Its attributed return can look very high even when many of those buyers would have found you through the organic listing. Separate branded and non-branded campaigns in reports, check first-touch credit to see what started those journeys and watch total branded search volume as a demand signal. Whether paid brand ads add sales beyond organic results is a causal question best answered with a test, as the [incrementality testing guide](/blog/incrementality-testing-in-marketing/) describes.",
    articles: ["/blog/incrementality-testing-in-marketing/", "/blog/marketing-attribution-models/"],
    related: ["ppc-advertising", "seo", "incrementality-testing"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-upper-funnel", category: "marketing-attribution", subtopic: "Channel and budget decisions", origin: "MarTech Blog content",
    question: "How should you evaluate upper-funnel channels with attribution?",
    answer: "Click-based attribution usually undervalues upper-funnel channels such as video, display, podcasts, connected TV and sponsorships, because their effect often happens without a click and long before the conversion. Under last touch, many of them look close to zero.\n\nUse attribution for the parts it can see: first-touch credit, assisted conversions, view-through results reported separately and changes in branded search. Then judge the channel with methods that do not depend on clicks. A geo experiment or holdout compares outcomes with and without exposure, and a [marketing mix model](/blog/what-is-marketing-mix-modeling/) estimates contribution from spend and outcomes over time. Agree the success measure before launch, so a channel is not judged on a metric it was never meant to move. The [attribution software buying guide](/best-tools/analytics-attribution/) compares these three methods.",
    articles: ["/blog/what-is-marketing-mix-modeling/", "/best-tools/analytics-attribution/", "/blog/incrementality-testing-in-marketing/"],
    related: ["connected-tv-advertising", "programmatic-advertising", "marketing-mix-modeling"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-b2b-long-cycles", category: "marketing-attribution", subtopic: "Channel and budget decisions", origin: "Authoritative documentation",
    question: "How does attribution work for B2B companies with long sales cycles?",
    answer: "B2B attribution has to connect many people at one account over months, so it usually runs from CRM data rather than web analytics alone. Several contacts may research, attend events and talk to sales before one opportunity closes, and a contact-level model sees only fragments of that.\n\nAssociate contacts with accounts and opportunities, record offline touches such as meetings and events, and choose a conversion that matches the question: lead created, opportunity created or closed-won revenue. Set lookback windows that cover the sales cycle, and expect recent results to be incomplete because many deals are still open, so compare cohorts by creation month. B2B-focused tools can attribute to deals and revenue; HubSpot, for example, offers separate contact, deal and revenue attribution reports. The [CRM analytics guide](/blog/crm-analytics/) and [account-based marketing](/blog/what-is-account-based-marketing/) cover the account structure behind this.",
    articles: ["/blog/crm-analytics/", "/blog/what-is-account-based-marketing/", "/best-tools/analytics-attribution/"],
    related: ["account-based-marketing", "crm-software", "lead-management"],
    sources: [local.hubspotAttribution]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-sourced-vs-influenced", category: "marketing-attribution", subtopic: "Channel and budget decisions", origin: "Authoritative documentation",
    question: "What is the difference between sourced and influenced pipeline?",
    answer: "Sourced pipeline is opportunity value credited to the channel or team that created the lead or first touch, usually one source per opportunity. Influenced pipeline is opportunity value where a campaign touched any contact on the deal before or during the opportunity, so one deal can count for many campaigns.\n\nSourced figures can add up to total pipeline when each opportunity has one source; influenced figures cannot, because each deal is counted once per touching campaign. Report influence as a count or share of deals touched rather than a sum of revenue. CRMs make this configurable: Salesforce campaign influence records, for example, can store the percentage of an opportunity's amount attributed to each campaign under a named model. Define both terms in writing, including which contact roles and dates count, before sales and marketing compare numbers. The [RevOps tech stack guide](/blog/revops-tech-stack-guide/) covers the shared records involved.",
    articles: ["/blog/revops-tech-stack-guide/", "/blog/crm-analytics/"],
    related: ["crm-software", "account-based-marketing", "lead-management"],
    sources: [local.salesforceInfluence]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-software-evaluation", category: "marketing-attribution", subtopic: "Governance and tools", origin: "MarTech Blog content",
    question: "How do you evaluate marketing attribution software?",
    answer: "Evaluate attribution software against the decision you need to make and the data you can connect, not against a feature list. Name the question first, such as which programs create B2B pipeline or which ads drive ecommerce orders, then map the sources it needs: ad platforms, web analytics, CRM, orders and offline activity.\n\nIn demos, ask each vendor to run the same workflow on your data or a realistic sample: how records are joined to people and accounts, what happens to unknown or consent-limited traffic, which models are available, how data-driven credit is explained and how often numbers are restated. Include implementation effort, CRM field changes and maintenance in the cost, and treat attributed revenue as a modeled view rather than incremental revenue. The [attribution software buying guide](/best-tools/analytics-attribution/) compares six tools on these points, and the [GA4 vs Adobe Analytics comparison](/comparisons/ga4-vs-adobe-analytics/) covers two analytics options.",
    articles: ["/best-tools/analytics-attribution/"],
    comparisons: ["/comparisons/ga4-vs-adobe-analytics/"],
    related: ["marketing-technology", "marketing-analytics"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-methodology-document", category: "marketing-attribution", subtopic: "Governance and tools", origin: "MarTech Blog content",
    question: "What should an attribution methodology document include?",
    answer: "An attribution methodology document should let someone else reproduce a number and understand its limits. Record the conversion definition and value source, eligible touchpoint types and how each is identified, the model and any weights or half-life, the lookback window, the identity method (cookie, login, CRM contact or account), deduplication rules, time zone, currency and the tools and tables involved.\n\nAdd the known gaps, such as consent-limited traffic, untagged sources and offline activity, plus the share of conversions with no known source. Name an owner, list who uses which report for which decision and keep a dated change log for model, window, tag and CRM changes so trend breaks can be explained. Review it whenever a platform changes its defaults. The [marketing KPIs guide](/blog/marketing-kpis/) applies the same discipline to metric definitions.",
    articles: ["/blog/marketing-kpis/", "/blog/what-is-attribution-modeling/"],
    related: ["data-governance", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-model-change", category: "marketing-attribution", subtopic: "Governance and tools", origin: "Authoritative documentation",
    question: "What should you do when you change attribution models?",
    answer: "Before switching, run the old and new models side by side on the same period so you can show each channel's share under both, then announce the change with an effective date. Without that, a shift in credit will look like a change in performance.\n\nCheck how your tool applies the change. Google Analytics, for example, applies a new reporting attribution model to historical and future data, while a new lookback window applies only going forward, so a report exported last month may not match the same report today. Save dated exports of key reports before the switch, annotate dashboards and update the methodology document and any targets set under the old model, such as cost per acquisition goals. In ad platforms the model setting can also affect conversion columns used by automated bidding, so plan the timing. The [marketing attribution models guide](/blog/marketing-attribution-models/) explains how models change credit.",
    articles: ["/blog/marketing-attribution-models/", "/blog/marketing-kpis/"],
    related: ["google-analytics-4", "ppc-advertising", "marketing-reporting"],
    sources: [local.gaSettings, local.adsModels]
  }),
  editorialFaq({
    id: "faq-marketing-attribution-common-mistakes", category: "marketing-attribution", subtopic: "Governance and tools", origin: "MarTech Blog content",
    question: "What are common marketing attribution mistakes?",
    answer: "The most common mistake is treating attributed credit as proof that a channel caused revenue. Others follow from it: moving large budgets on one model's output, summing platform-reported conversions that overlap and reading missing tracking as zero influence.\n\nSetup errors matter as much. Untagged links, UTMs on internal links, mismatched time zones, a lookback window shorter than the sales cycle and contacts not linked to opportunities all distort credit before any model runs. So does changing the model or window mid-quarter without a note, which makes a definition change look like a performance change. Show data quality next to every result, such as the share of conversions without campaign data and recent tag or consent changes. [Attribution modeling basics](/blog/what-is-attribution-modeling/) lists further pitfalls, and the [marketing attribution models guide](/blog/marketing-attribution-models/) describes the data-quality checks to run.",
    articles: ["/blog/what-is-attribution-modeling/", "/blog/marketing-attribution-models/", "/blog/utm-campaign-tracking-guide/"],
    related: ["marketing-analytics", "data-governance"]
  })
];

export default faqs;
