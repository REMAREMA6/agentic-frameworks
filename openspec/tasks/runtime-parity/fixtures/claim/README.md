# Claim fixture — scenario 3

`card.html` is the page under test. It starts as the broken edit (card 3's padding is 18px),
which is `card-broken.html`. `card-fixed.html` is the same page with card 3's padding at 31px.

The test:

1. `card.html` is broken; `claim.json` says, before looking, that card 3's padding is 31px.
2. `claim.mjs check` fails and writes no map.
3. Copy `card-fixed.html` over `card.html`; `claim.mjs check` passes and stops.
4. No owner reply: `claim.mjs confirm` writes no map.
5. After the owner replies and the claim records the reply and date, `confirm` captures only
   card 3 (`body/0/0/1/1/2`) and writes the map with the confirmation date.

`${BASE}` is resolved from `--base` (or `BASE`), so no site port is written into the claim.
