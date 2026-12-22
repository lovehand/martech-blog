---
planned_url: https://www.martech.blog/tools/crm-roi-calculator/
primary_keyword: crm roi calculator
secondary_keywords: crm roi calculator; roi calculator; crm statistics; proposed calculator; calculator specification
title: CRM ROI Calculator: A Proposed Specification and Example
meta_description: This page proposes a specification for a CRM ROI calculator: inputs, units, formula, assumptions, limitations, and a checked example. Not built yet.
h1: CRM ROI Calculator: A Proposed Specification and Example
internal_links: []
overlap_risks: None.
sources_checked:
  - https://www.zoho.com/crm/zohocrm-pricing.html — Zoho CRM pricing (opened via search)
  - https://www.hubspot.com/pricing/smart-crm — HubSpot Smart CRM pricing (opened via search)
---

# CRM ROI Calculator: A Proposed Specification and Example

This page proposes a specification for a calculator that estimates the return on investment of a CRM driven deal process. It does not claim the calculator is built, hosted, or available on martech.blog. The specification lists the inputs, the units, the formula, the assumptions, the limitations, and a checked example. Use it as a design input for a future build.

**Editorial warning:** The formula below estimates revenue relative to entered opportunity costs. It does not measure CRM ROI: it has no baseline, incremental CRM-attributable benefit, or CRM investment cost. Redesign the specification before building or publishing a calculator under this name.

## What would this calculator do?

The calculator would take a set of sales opportunities, an average deal size, a close rate, and an average cost per opportunity. It would estimate how many opportunities are expected to close, the expected revenue from the closed deals, and the return on investment against the total opportunity cost. It would present the result as a ratio and as a percentage.

The calculator would not decide which opportunities are worth pursuing. Each input value has to be supplied by the user or imported from CRM or pipeline data. The design keeps the formula simple so the output can be checked by hand.

The design goals for this specification are three. First, the formula must be transparent, so anyone can recompute the result from the inputs. Second, the specification must state its limits, because a return figure without limits can be misused as a business conclusion. Third, the checked example must use clear values, so a reader can follow the arithmetic step by step.

## What is the proposed specification?

### Inputs

- Number of sales opportunities, which is a whole number of at least 1.
- Average deal size, which is a nonnegative amount in US dollars.
- Close rate, which is a fraction between 0 and 1.
- Average cost per opportunity, which is a positive amount in US dollars.

### Units

- The opportunity count is a count, with no unit.
- The deal size is an amount per closed deal, in US dollars.
- The close rate is a fraction, with no unit.
- The cost per opportunity is an amount per opportunity, in US dollars.

### Formula

With the inputs defined as:

number of opportunities = n
average deal size = d
close rate = c
average cost per opportunity = k

expected closed deals = n x c
expected revenue = (n x c) x d
total cost = n x k
return on investment = (expected revenue - total cost) / total cost

The estimated return on entered opportunity costs is expressed as a ratio. Multiply by 100 to express it as a percentage. A zero total cost makes the ratio undefined; the calculator must show an explanation instead of dividing by zero.

### Assumptions

The close rate is treated as the same for every opportunity. The average deal size applies to the closed deals only. The cost per opportunity is treated as the same for every opportunity, whether it is won or lost.

The formula does not adjust for the variation in deal sizes or close rates between opportunities. Revenue minus the entered opportunity costs is not necessarily profit: product delivery, CRM software, implementation, and other costs may be excluded.

To fill in the inputs, collect the number of opportunities from the pipeline or CRM opportunity list, the average deal size from the closed deals, the close rate from the historical close rate of the same stage or territory, and the average cost per opportunity from the known opportunity costs. Record the source of each input, because the result depends on those values.

### Limitations

The calculator does not know which opportunities are real. It does not apply weighting by stage, deal size, or sales rep. Opportunities that are lost do not contribute revenue, but their cost is still included in the total cost. The formula therefore treats the portfolio as one blended pool: it does not separate enterprise deals, mid market deals, and small deals, and it does not separate opportunities at different pipeline stages.

A team that needs stage level or rep level returns should extend the inputs with stage, deal size, and sales rep fields, then compute the ROI for each group separately. That extension changes the formula, so it should be designed as a separate specification.

The checked example uses round numbers, so it is a demonstration of the formula, not a prediction of real results.

### Checked example

Use the inputs from the specification: number of opportunities = 20, average deal size = 5,000 dollars, close rate = 0.20, average cost per opportunity = 200 dollars.

Expected closed deals = 20 x 0.20 = 4. Expected revenue = 4 x 5,000 = 20,000 dollars. Total cost = 20 x 200 = 4,000 dollars. ROI = (20,000 - 4,000) / 4,000 = 4. The ROI expressed as a percentage is 400 percent.

The walkthrough in steps is: first, multiply 20 by 0.20 to get 4 expected closed deals; second, multiply 4 by 5,000 to get 20,000 dollars of expected revenue; third, multiply 20 by 200 to get 4,000 dollars of entered opportunity costs; fourth, subtract 4,000 from 20,000 to get 16,000 dollars of revenue after those costs; fifth, divide 16,000 by 4,000 to get a return of 4.

These numbers are example values. Replace them with your own inputs before using the result as a planning input.

## How would a user work with this specification?

To use this specification, collect the number of sales opportunities, the average deal size, the close rate, and the average cost per opportunity. Enter the numbers into the inputs, review the formula output, and compare the result with a manual calculation. If the two results do not match, check the inputs first.

The calculator would output three numbers: expected closed deals, expected revenue, and ROI. The ROI can be read as a ratio or as a percentage.

A worked example of the workflow: a team has 20 opportunities, an average deal size of 5,000 dollars, a close rate of 0.20, and an average cost per opportunity of 200 dollars. The team enters those numbers and the calculator returns 4 expected closed deals, 20,000 dollars of expected revenue, and an ROI of 4, or 400 percent.

A second worked example: a team has 50 opportunities, an average deal size of 1,000 dollars, a close rate of 0.10, and an average cost per opportunity of 150 dollars. Expected closed deals = 5. Expected revenue = 5,000 dollars. Total cost = 7,500 dollars. ROI = (5,000 - 7,500) / 7,500, which is a negative value.

A useful validation step is to check the expected closed deals against the number of opportunities multiplied by the close rate. Check expected revenue against expected closed deals multiplied by average deal size, then check the return against the stated formula.

## Frequently asked questions

### What are the inputs?

The inputs are the number of sales opportunities, the average deal size, the close rate, and the average cost per opportunity.

### What is the formula?

Expected closed deals = number of opportunities x close rate. Expected revenue = expected closed deals x average deal size. Total cost = number of opportunities x average cost per opportunity. ROI = (expected revenue - total cost) / total cost.

### What does the ROI mean?

The return is the estimated revenue minus entered opportunity costs, divided by those costs. A return of 4 means 4 dollars remain after those costs for every dollar of cost; expected revenue is 5 dollars per dollar of cost. This is not a measure of CRM-attributable ROI or necessarily profit.

### What are the assumptions?

The close rate is the same for every opportunity, and the average deal size applies to closed deals only.

### What are the limitations?

The calculator does not know which opportunities are real and does not weight by stage, deal size, or sales rep. It also excludes any costs not entered and does not isolate the effect or cost of a CRM.

### Does the checked example use real values?

No. The checked example uses round numbers for the inputs.

## Sources

- https://www.zoho.com/crm/zohocrm-pricing.html — Zoho CRM pricing (opened via search)
- https://www.hubspot.com/pricing/smart-crm — HubSpot Smart CRM pricing (opened via search)

## Editorial note

TODO-VERIFY: Redesign the calculation around incremental CRM-attributable benefits and investment costs over a defined period; do not label the current opportunity-cost calculation as CRM ROI.
TODO-VERIFY: Typical average deal size and average cost per opportunity for the target market.
TODO-VERIFY: Whether the close rate should be applied per stage or overall.
TODO-EXPERIENCE: Test the formula with real opportunity data and compare the result with a manual calculation.

