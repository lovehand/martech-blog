---
planned_url: https://www.martech.blog/tools/email-marketing-roi-calculator/
primary_keyword: email marketing roi calculator
secondary_keywords: email marketing roi calculator; roi calculator; email marketing statistics; proposed calculator; calculator specification
title: Email Marketing ROI Calculator: A Proposed Specification
meta_description: Proposed specification for an email marketing ROI calculator: inputs, units, formula, assumptions, limitations, and a checked example. Not built yet.
h1: Email Marketing ROI Calculator: A Proposed Specification
internal_links: []
overlap_risks: None.
sources_checked:
  - https://www.dma.org.uk/resources/report/email-benchmarking-report-2025 — DMA: Email Benchmarking Report 2025 (opened via search)
  - https://info.moengage.com/hubfs/Email%20Benchmarks%20Report%20for%202025%20and%20Beyond%20(EBR%20for%202025)/Email%20Benchmarks%20Report%202025_NA.pdf — MoEngage: Email Benchmarks Report 2025 North America (opened via search)
---

# Email Marketing ROI Calculator: A Proposed Specification

This page proposes a specification for a calculator that estimates the return on investment for a set of email marketing campaigns. It does not claim the calculator is built, hosted, or available on martech.blog. The specification lists the inputs, the units, the formula, the assumptions, the limitations, and a checked example. Use it as a design input for a future build.

**Editorial warning:** The proposed formula compares attributed revenue with entered campaign spend. It does not measure incremental revenue or profit, and it omits other costs. Redesign the calculator and its labels before building or publishing it as an ROI calculator.

## What would this calculator do?

The calculator would take the number of email campaigns, the average spend per campaign, and the average attributed revenue per campaign. It would then estimate the total campaign spend, the total attributed revenue, and the revenue-based return relative to the entered spend. It would present that return as a ratio and as a percentage.

The calculator would not attribute revenue on its own. Each input value has to be supplied by the user or imported from campaign records. The design keeps the formula simple so the output can be checked by hand.

The design goals for this specification are three. First, the formula must be transparent, so anyone can recompute the result from the inputs. Second, the specification must state its limits, because a return figure without limits can be misused as a business conclusion. Third, the checked example must use clear values, so a reader can follow the arithmetic step by step.

## What is the proposed specification?

### Inputs

- Number of email campaigns, which is a whole number of at least 1.
- Average spend per email campaign, which is an amount in US dollars.
- Average attributed revenue per email campaign, which is an amount in US dollars.

### Units

- The campaign count is a count, with no unit.
- The spend per campaign is an amount per campaign, in US dollars.
- The revenue per campaign is an amount per campaign, in US dollars.

### Formula

With the inputs defined as:

number of campaigns = n
average spend per campaign = s
average attributed revenue per campaign = r

total spend = n x s
total attributed revenue = n x r
return on investment = (total attributed revenue - total spend) / total spend

The revenue-based return is expressed as a ratio. Multiply by 100 to express it as a percentage. A result of 2 means attributed revenue less entered campaign spend is 2 dollars per dollar of spend; attributed revenue itself is 3 dollars per dollar of spend. This is not necessarily profit or incremental return.

The calculation is undefined when total spend is zero. It does not provide enough information to calculate payback time: that would require a time period and a defensible estimate of benefits over time.

### Assumptions

The formula treats each campaign as contributing its average spend and its average attributed revenue. It does not weight campaigns by size or by the change in revenue between campaigns.

The attributed revenue is treated as received within the period of the campaigns. Late revenue is not carried forward.

The formula does not account for costs other than campaign spend, such as tools, labor, or list maintenance.

To fill in the inputs, collect the number of campaigns from the campaign records, the average spend per campaign from the campaign cost records, and the average attributed revenue per campaign from the attribution records. Record the source of each input, because the result depends on those values.

### Limitations

The calculator does not attribute revenue on its own. It does not know which campaign produced which revenue, and it does not apply attribution models. Revenue can be counted more than once if the source report credits the same sale to multiple campaigns; check the report's attribution and deduplication rules. The calculator also does not adjust for seasonality, list growth, or changes in campaign mix over the period.

The checked example uses round numbers, so it is a demonstration of the formula, not a prediction of real results.

### Checked example

Use the inputs from the specification: number of campaigns = 10, average spend per campaign = 100 dollars, average attributed revenue per campaign = 300 dollars.

Total spend = 10 x 100 = 1,000 dollars. Total attributed revenue = 10 x 300 = 3,000 dollars. ROI = (3,000 - 1,000) / 1,000 = 2. The ROI expressed as a percentage is 200 percent.

The walkthrough in steps is: first, multiply 10 by 100 to get 1,000 dollars for the total spend; second, multiply 10 by 300 to get 3,000 dollars for the total attributed revenue; third, subtract 1,000 from 3,000 to get 2,000 dollars of attributed revenue after entered spend; fourth, divide 2,000 by 1,000 to get a revenue-based return of 2. That difference excludes other costs and is not necessarily profit.

These numbers are example values. Replace them with your own inputs before using the result as a planning input. The arithmetic shown is correct for the chosen inputs.

## How would a user work with this specification?

To use this specification, collect the number of email campaigns in the period, the average spend per campaign from the campaign records, and the average attributed revenue per campaign from the attribution records. Enter the numbers into the inputs, review the formula output, and compare the result with a manual calculation. If the two results do not match, check the inputs first.

The calculator would output three numbers: total spend, total attributed revenue, and the revenue-based return on entered spend. The return can be read as a ratio or as a percentage; the inputs are insufficient to derive payback time.

A useful validation step is to check the total spend against the sum of the individual campaign spends. The total attributed revenue should also be checked against the sum of the individual campaign revenues. If the formula result does not match the sum of the inputs, the inputs or the arithmetic is wrong.

A worked example of the workflow: a team has 10 email campaigns in a quarter. The average spend per campaign is 100 dollars, and the average attributed revenue per campaign is 300 dollars. The team enters 10 campaigns, 100 dollars per campaign, and 300 dollars per campaign. The calculator computes a total spend of 1,000 dollars and a total attributed revenue of 3,000 dollars. The ROI is 2, or 200 percent.

## Frequently asked questions

### What are the inputs?

The inputs are the number of email campaigns, the average spend per email campaign, and the average attributed revenue per email campaign.

### What is the formula?

Total spend = number of campaigns x average spend per campaign. Total attributed revenue = number of campaigns x average attributed revenue per campaign. ROI = (total attributed revenue - total spend) / total spend.

### What does the ROI mean?

The ratio is attributed revenue minus entered spend, divided by entered spend. In the example, attributed revenue is 3,000 dollars and spend is 1,000 dollars: revenue is three times the entered spend, and the difference is twice the spend. This does not establish profit or revenue caused by the campaigns.

A negative result means attributed revenue is less than entered spend. A result of zero means those two amounts are equal, not necessarily that the campaign broke even after all costs. Multiply the ratio by 100 to express it as a percentage.

### What are the assumptions?

Each campaign contributes its average spend and its average attributed revenue. The average values are treated as constant across the period of the campaigns. The result is an average estimate, not a forecast.

### What are the limitations?

The calculator does not attribute revenue on its own and does not correct for campaigns that share revenue.

### Does the checked example use real values?

No. The checked example uses round numbers for the inputs.

## Sources

- https://www.dma.org.uk/resources/report/email-benchmarking-report-2025 — DMA: Email Benchmarking Report 2025 (opened via search)
- https://info.moengage.com/hubfs/Email%20Benchmarks%20Report%20for%202025%20and%20Beyond%20(EBR%20for%202025)/Email%20Benchmarks%20Report%202025_NA.pdf — MoEngage: Email Benchmarks Report 2025 North America (opened via search)

## Editorial note

TODO-VERIFY: Typical spend and attributed revenue values for email campaigns in the target market.
TODO-VERIFY: Whether the average attributed revenue per campaign should be net of campaign spend.
TODO-EXPERIENCE: Test the formula with real campaign records and compare the result with a manual calculation.

