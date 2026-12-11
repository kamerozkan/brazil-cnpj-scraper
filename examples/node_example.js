// Run brazil-cnpj-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "cnpjs": [
    "00.000.000/0001-91",
    "33.000.167/0001-01",
    "60.746.948/0001-12"
  ],
  "activeOnly": false,
  "includeQsa": true,
  "includeSecondaryCnaes": true,
  "maxItems": 10
};
const run = await client.actor('kamerozkan/brazil-cnpj-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
