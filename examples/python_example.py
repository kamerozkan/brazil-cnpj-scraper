"""Run brazil-cnpj-scraper on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'cnpjs': ['00.000.000/0001-91', '33.000.167/0001-01', '60.746.948/0001-12'],
 'activeOnly': False,
 'includeQsa': True,
 'includeSecondaryCnaes': True,
 'maxItems': 10}
run = client.actor("kamerozkan/brazil-cnpj-scraper").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
