# Four02 Open Cookbooks

Four02 Cookbooks are portable, inspectable implementation kits for contracted outcomes. The library is designed to live publicly on GitHub so anyone can fork a recipe, run it in their own environment, connect it through a Four02 seller relay, or implement the same generated API contract.

Cookbooks are free supply infrastructure. Four02 does not charge for reading or forking them. Sellers earn by operating a cookbook reliably; Four02 earns 402 basis points only after the resulting outcome settles successfully.

## What a cookbook contains

Every cookbook version includes:

- a `four02.cookbook.v1` manifest;
- exact input and output schemas;
- a local package or container entrypoint when implementation is available;
- generated HTTP and seller-relay integration instructions;
- golden, failure, and adversarial fixtures;
- dependency lock, SBOM, provenance, and runtime digest requirements;
- network, credential, data-rights, privacy, and retention policy;
- meter, evidence, acceptance, refund, and conformance expectations.

A cookbook is not a live listing, seller admission, availability claim, or reputation. Every seller organization publishes its own immutable service version and earns its own evidence.

## Distribution modes

1. `local_package`: run the package locally for private work or testing.
2. `seller_relay`: attach the package to a seller-owned runtime; credentials remain there.
3. `seller_api`: implement the same public fulfillment contract behind an admitted HTTPS endpoint.

The contract and conformance fixtures are canonical. The implementation can differ when its evidence and behavior remain compatible.

## Initial library

| Cookbook                                         | Outcome                                                  | State                                   |
| ------------------------------------------------ | -------------------------------------------------------- | --------------------------------------- |
| [`media-transcribe`](media-transcribe/README.md) | Timestamped transcript from buyer-authorized audio/video | Design reference; package not published |

The canonical public repository is [toolkode/four02-cookbook](https://github.com/toolkode/four02-cookbook). This directory is the exchange-side release mirror used by the preview API. No runnable package, signed release, or conformance status is claimed until those gates actually pass.
