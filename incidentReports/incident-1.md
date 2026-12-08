# Incident: 2026-12-08 15-32-00

## Summary

On December 8, 2026, the CS 329 chaos exercise caused the Pizza Factory to return HTTP 500 for a valid single-pizza order. The JWT Pizza Service passed the failure back to checkout. I detected the error at approximately 8:32 AM MST and confirmed successful orders again at 8:44 AM MST. That was about 12 minutes from detection to verified recovery. The exact start of the factory failure is do to the neglegant pushing of a button titled "iniciate chaos" by an unnamed emplyee.

Checkout was impaired, while menu browsing continued to work. Earlier in the morning, a trailing slash in the GitHub Actions traffic generator URL caused a separate set of HTTP 404 responses. Correcting that URL restored simulated traffic and made the checkout failure easier to isolate.

## Detection

I spotted HTTP 500 responses for `POST /api/order` in the production service logs at about 8:32 AM MST. At 8:34 AM, I used Grafana Explore to filter production factory logs for status `500`. A failed entry showed a single Veggie pizza and the factory message `chaos monkey`. That distinguished the failure from the generator's deliberate oversized-order test.

An alert on failed valid checkouts or factory HTTP 5xx responses, tested with the phone locked, would reduce reliance on watching the dashboard or waiting for a latency spike.

## Impact

A valid order reached the backend and its order and item inserts appeared in the SQL logs, but the factory returned HTTP 500 and checkout reported a failure. I reproduced the failure on the deployed website. Menu requests continued to return HTTP 200. The available evidence does not establish the number or percentage of users affected or the number of support cases.

## Timeline

Times are approximate. MST is UTC−07:00. Both columns are for December 8, 2026.

| MST | UTC | Event |
| --- | --- | --- |
| 08:00 | 15:00 | Started simulated traffic in GitHub Actions. Requests to routes such as `//api/order/menu` returned HTTP 404. |
| 08:30 | 15:30 | Identified the trailing slash in the workflow input and restarted the run with the corrected base URL. Menu requests returned HTTP 200. |
| 08:32 | 15:32 | Found HTTP 500 responses for order requests in the production logs. |
| 08:34 | 15:34 | Used Grafana Explore to isolate factory HTTP 500 responses and identified the `chaos monkey` error on a single-pizza order. |
| 08:36 | 15:36 | Reproduced checkout failure by ordering one pizza on the deployed website. |
| 08:40 | 15:40 | Found `followLinkToEndChaos` in the failed order response in browser DevTools and followed the recovery link. |
| 08:44 | 15:44 | Confirmed that the order endpoint and Pizza Factory both returned HTTP 200 for a subsequent order. |

## Response

I compared the workflow output with the production logs. The repeated route-level 404s came from a double slash, so I corrected the workflow input and restarted it. When checkout still returned HTTP 500 on a valid order, I traced it from the backend request to the factory response in Grafana Explore. Grafana redacted part of the recovery URL, so I reproduced the failure and inspected the failed `POST /api/order` response in the browser's Network tab to retrieve the link.

## Root cause

The immediate cause of the checkout incident was the Pizza Factory's injected chaos condition. The upstream factory returned HTTP 500 with `chaos monkey` for a valid order, and the backend returned HTTP 500 to the website.

The traffic generator issue had a separate cause. The workflow input ended in `/`, and the script appended a path beginning with `/`, producing routes such as `//api/order/menu`.

## Resolution

I opened the recovery link returned in `followLinkToEndChaos`. The factory responded, “Problem resolved. Pizza is back on the menu!” I confirmed recovery by checking the production logs for a subsequent `POST /api/order` with HTTP 200 and a corresponding Pizza Factory log with HTTP 200.

## Prevention

Normalize the base URL in the traffic script so either form of the workflow input produces a valid route. A successful menu request at startup would catch malformed URLs before the long-running test begins. For checkout failures, alert on failed valid orders.

## Action items

- Normalize the traffic generator URL and verify menu requests return HTTP 200 with and without a trailing slash.
- Configure and test an alert for failed valid checkouts or factory HTTP 5xx responses. Confirm the alert reaches the phone while it is locked.
