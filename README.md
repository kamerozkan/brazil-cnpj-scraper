# Brazil CNPJ Scraper - Receita Federal & ReceitaWS Lookup

Bulk Brazil CNPJ lookup and Receita Federal company registry scraper. Extract legal name, trade name, status, CNAE codes, share capital, Simples/MEI, address, phone, email and QSA partners without login.

**[Run it on Apify Store](https://apify.com/kamerozkan/brazil-cnpj-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/brazil-cnpj-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/brazil-cnpj-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/brazil-cnpj-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "cnpjs": [
    "00.000.000/0001-91",
    "33.000.167/0001-01",
    "60.746.948/0001-12"
  ],
  "activeOnly": false,
  "includeQsa": true,
  "includeSecondaryCnaes": true,
  "maxItems": 10
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/brazil-cnpj-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~brazil-cnpj-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "cnpj": "18236120000158",
    "cnpjFormatted": "18.236.120/0001-58",
    "legalName": "NU PAGAMENTOS S.A. - INSTITUICAO DE PAGAMENTO",
    "tradeName": null,
    "status": "ATIVA",
    "statusCode": 2,
    "statusDate": "2013-06-04",
    "statusReason": "SEM MOTIVO",
    "isActive": true,
    "branchType": "MATRIZ",
    "openingDate": "2013-06-04",
    "legalNature": "Sociedade Anônima Fechada",
    "legalNatureCode": 2054,
    "companySize": "DEMAIS",
    "shareCapitalBrl": 10872130000,
    "mainCnaeCode": "6619-3/99",
    "mainCnaeDescription": "Outras atividades auxiliares dos serviços financeiros não especificadas anteriormente",
    "simplesNacional": null,
    "simplesOptInDate": null,
    "mei": null,
    "meiOptInDate": null,
    "phone": "+1 555 0100",
    "phone2": null,
    "email": null,
    "street": "RUA CAPOTE VALENTE",
    "number": "120",
    "complement": "ANDAR 01 AO 8 E 9 ANDAR CONJ 902 E 16 ANDAR",
    "neighborhood": "PINHEIROS",
    "city": "SAO PAULO",
    "cityIbgeCode": 3550308,
    "state": "SP",
    "postalCode": "05409-000",
    "fullAddress": "RUA CAPOTE VALENTE, 120, ANDAR 01 AO 8 E 9 ANDAR CONJ 902 E 16 ANDAR, PINHEIROS, SAO PAULO - SP, 05409-000",
    "partnersCount": 16,
    "source": "brasilapi.com.br",
    "fetchedAt": "2026-12-11T09:14:00.242213+00:00",
    "partners": [
      {
        "name": "ARTHUR FERREIRA VALADAO",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2021-08-03",
        "ageRange": "Entre 31 a 40 anos",
        "maskedDocument": "***897248**"
      },
      {
        "name": "CLAUDIO DE NARDI QUEIROZ",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2026-05-08",
        "ageRange": "Entre 41 a 50 anos",
        "maskedDocument": "***313948**"
      },
      {
        "name": "EDUARDO ALCEBIADES LOPES",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2023-06-16",
        "ageRange": "Entre 41 a 50 anos",
        "maskedDocument": "***160668**"
      },
      {
        "name": "FABRICIO SOUZA DE LIMA",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2025-08-05",
        "ageRange": "Entre 41 a 50 anos",
        "maskedDocument": "***624008**"
      },
      {
        "name": "GABRIELA TUBA",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2026-03-03",
        "ageRange": "Entre 51 a 60 anos",
        "maskedDocument": "***637348**"
      },
      {
        "name": "JANINE ANGERT HEINEMAN",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2026-05-08",
        "ageRange": "Entre 41 a 50 anos",
        "maskedDocument": "***064107**"
      },
      {
        "name": "JEREMY TAYLOR SELESNER",
        "role": "Diretor",
        "roleCode": 10,
        "entryDate": "2025-08-05",
        "ageRange": "Entre 31 a 40 anos",
        "maskedDocument": "***851581**"
      },
      {
        "name": "JOAO RAFAEL MULLER BANZATO",
        "role": "Diret
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/brazil-cnpj-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
