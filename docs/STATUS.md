# ISSSC
This is a static application. Follow app.js into billing.js, room-allocation.js, workspaces.js or reports.js. scripts/build.mjs replaces dist from an explicit asset list. Check that list for new files. Keep local schema fixtures separate from hosted migrations.

Reuse candidate for other event tools: a synthetic attendee, role and expected export columns. Keep the access rules and field mappings specific to this event.

## Handover · 24 December 2026

Reports use workbook.js with the local labels and text policy. Room requests and inventory use field-search.js. Keep the new modules in the build and service worker. The local workbook round trip and static build passed. Check offline loading in a browser.

Portable helpers are stored locally for independent releases. Compare csv-cell.js and field-search.js against the [reference revision](https://github.com/elliottbrown77-cpu/ukafwsa-isssc/tree/main) before adopting changes. Run matching tests in both projects.
