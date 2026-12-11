#!/usr/bin/env bash
# Run brazil-cnpj-scraper synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~brazil-cnpj-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"cnpjs": ["00.000.000/0001-91", "33.000.167/0001-01", "60.746.948/0001-12"], "activeOnly": false, "includeQsa": true, "includeSecondaryCnaes": true, "maxItems": 10}'
