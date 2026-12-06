# Updating prices (data/prices.json)

- Add or change a price: edit the offer (price, asOf, srcLabel, url). Only enter prices copied from the store's page, catalog or flyer.
- When a price goes DOWN: before changing it, copy the old values into "prev": {"price": 24, "date": "2026-12-08"}. The site then shows "Price dropped" with the old price and date. Remove "prev" if the price goes back up.
- Closed sale: set the vendor's "closed": true and status "closed".
- Dates: add "closes" (ISO, e.g. "2026-12-14T23:59:00-05:00") only when the store states it. "event" is for an in-person sale date. The site shows a day countdown from these.
- Pickup: add "pickup" text only when the store states it.
- New store: add it to "vendors" with status "live" or "dated" and add offers. Vendors with status "watch" and no offers are hidden.
