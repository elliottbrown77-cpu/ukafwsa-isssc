# ISSSC
This is a static application. Follow app.js into billing.js, room-allocation.js, workspaces.js or reports.js. scripts/build.mjs replaces dist from an explicit asset list. Check that list for new files. Keep local schema fixtures separate from hosted migrations.

Reuse candidate for other event tools: a synthetic attendee, role and expected export columns. Keep the access rules and field mappings specific to this event.

## Handover · 24 December 2026

reports.js uses csv-cell.js for CSV and spreadsheet text. Keep it in scripts/build.mjs and the service worker cache. The Node export tests and static packaging passed locally. Confirm the full suite in CI and check offline loading.

Portable CSV cells v1 is vendored for independent deployment. Compare updates with the [reference implementation](https://github.com/elliottbrown77-cpu/ukafwsa-isssc/blob/main/csv-cell.js) and run the same cell cases before adopting a revision. Keep role checks, queries and field lists local.
