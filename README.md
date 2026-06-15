# bloz.cc Explorer

Live block explorer for **Block Zero (BLOZ)** at
`https://explorer.bloz.cc`.

This repository contains the bloz.cc Block Zero explorer. It is based on
`btc-rpc-explorer` and is configured for the BLOZ chain.

## Repository name

Recommended GitHub repository name: **`bloz.cc-explorer`**.

The upstream package name in `package.json` is still `btc-rpc-explorer`; that
matches the live server. Use the GitHub repository name to identify it as the
bloz.cc Block Zero explorer.

## Public links

- Explorer: `https://explorer.bloz.cc`
- Project home: `https://bloz.cc`
- Pool: `https://pool.bloz.cc`
- Wallet: `https://wallet.bloz.cc`

## What is included

- Block Zero coin config in `app/coins/bloz.js`.
- BLOZ chain registration in `app/coins.js`.
- Pug view changes for Block Zero wording and bloz.cc navigation.
- Mining-pool tag config for `/bloz.cc/`.
- SEO files in `public/robots.txt`, `public/sitemap.xml` and
  `public/llms.txt`.

## Local development

Install dependencies:

```sh
npm install
```

Run locally:

```sh
npm start
```

The app expects a reachable Block Zero Core node with RPC enabled. Keep RPC
credentials in local environment/config files; do not commit them.

## Publish checklist

Before pushing to GitHub:

- Keep `LICENSE`; the upstream project is MIT-licensed.
- Do not commit `.env`, `node_modules/`, runtime cache, logs, `.DS_Store`, or
  RPC credentials.
- Verify `app/coins/bloz.js` points to `https://explorer.bloz.cc`.
- Verify public navigation links point to `bloz.cc`, `pool.bloz.cc`,
  `wallet.bloz.cc` and `explorer.bloz.cc`.
- Commit `public/txt/mining-pools-configs/BLOZ/pools.json` with the
  `/bloz.cc/` miner tag mapping.

## Upstream and license

This explorer is based on `btc-rpc-explorer`:

- Upstream project: `https://github.com/janoside/btc-rpc-explorer`
- License: MIT, see `LICENSE`.
