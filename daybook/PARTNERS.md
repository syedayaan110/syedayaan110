# Daybook partnerships

[Open the public proposal page](https://daybook-exam-planner.snugmill256.chatgpt.site/partners.html) · [Explore the practice library](https://daybook-exam-planner.snugmill256.chatgpt.site/#practice)

## For test providers

Share a sample test, answer explanations, the relevant exam, pricing, validity and proposed terms. The form creates an editable introduction on the device. Copy it and send it to the linked professional profile. Daybook has no automatic submission endpoint. Messages require a separate send action on LinkedIn.

- A **free sample** gives students a real test with solutions. Offer a link that clearly explains any account or app requirement.
- A **sponsored listing** is a fixed-fee arrangement for an agreed period with a visible disclosure.
- An **affiliate listing** uses a provider-issued public tracking link or code. The provider handles checkout, conversion reporting, refunds and settlement. Agree how to handle duplicate referrals, cancellations, attribution windows and the payment schedule before launch.

We do not promise a rank, traffic volume or sales. Payment never changes a study schedule, the order of official resources or the topics selected by the planner. Students choose whether to open each link and schedule each session. Do not request student files or contact lists.

## Publisher setup

1. Confirm you have permission to promote the offer on the intended domain and that the hosting plan permits commercial use. Verify the sample, price, currency, expiry date, tracking rules and destination with the provider. Use campaign-level data only.
2. Use a provider-issued public URL on an exact approved host. Never put login details, personal data, account identifiers meant to remain private, webhook secrets or API keys into source files. All browser code is public.
3. Edit **dist/edition.js**. The example below uses a reserved example domain. Replace every example value and leave the feature disabled until the agreement starts.

```js
const daybookEdition = {
  inquiries: true,
  enabled: false,
  hosts: ['tests.example.org'],
  offers: [{
    type: 'affiliate',
    provider: 'Example provider',
    title: 'BITSAT mock series',
    exams: ['BITSAT'],
    detail: 'Five timed mocks with answer explanations.',
    price: '₹499',
    url: 'https://tests.example.org/series?ref=example',
    campaign: 'bitsat_pilot',
    start: '2027-03-01',
    end: '2027-03-31',
    preserveURL: true
  }]
}
```

4. Use a distinct lowercase campaign name containing letters, numbers, hyphens or underscores. Optional **code** displays a student coupon. Supported types are **sample**, **sponsored** and **affiliate**. For a free offer, use **sample** and state the free access conditions. Use **preserveURL** for signed links or where required by the provider. Otherwise the site adds static UTM tags for paid campaigns. No exam dates, personal names, saved study data or scores are appended.
5. Run `node tests.cjs` and `node practice-tests.cjs`. Increase the cache version in **dist/sw.js** on changes, test the offer on a private preview, then enable and deploy only on a suitable commercial host. Check the disclosure, exact price, redirect, coupon and reported attribution with a provider test link. The dates are inclusive using the visitor’s local calendar. Have the provider enforce expiry at checkout. Saved session notes can still contain the original URL after an offer ends.
6. Reconcile approved conversions and refunds using the partner’s report. Archive a campaign by removing its entry and redeploying. Remove its approved host if no other offer uses it. Disable all partner listings by setting **enabled** to false. A build using **build-free.cjs** always omits offers and the partner page.

The planner does not take payments or provide independent conversion verification. Traffic tags alone do not create an affiliate agreement or qualify a sale.
