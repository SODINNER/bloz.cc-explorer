"use strict";

const Decimal = require("decimal.js");
const Decimal8 = Decimal.clone({ precision: 8, rounding: 8 });

// Bitcoin-style halving schedule: 50 -> 25 -> 12.5 -> ...
const blockRewardEras = [new Decimal8(50)];
for (let i = 1; i < 34; i++) {
	blockRewardEras.push(new Decimal8(blockRewardEras[i - 1]).dividedBy(2));
}

const currencyUnits = [
	{ type: "native", name: "BLOZ", multiplier: 1, default: true, values: ["", "bloz", "BLOZ", "btc", "BTC"], decimalPlaces: 8 },
	{ type: "native", name: "mBLOZ", multiplier: 1000, values: ["mbloz"], decimalPlaces: 5 },
	{ type: "native", name: "sat", multiplier: 100000000, values: ["sat", "satoshi"], decimalPlaces: 0 },
];

module.exports = {
	name: "Block Zero",
	ticker: "BLOZ",
	logoUrlsByNetwork: {
		"main": "./img/network-mainnet/logo.svg"
	},
	coinIconUrlsByNetwork: {
		"main": "./img/network-mainnet/coin-icon.svg"
	},
	coinColorsByNetwork: {
		"main": "#7c5cff"
	},
	siteTitlesByNetwork: {
		"main": "Block Zero Explorer"
	},
	demoSiteUrlsByNetwork: {
		"main": "https://explorer.bloz.cc"
	},
	knownTransactionsByNetwork: {
		// first SegWit-active block (413) coinbase
		main: "be2573f25ec424ebbd1d37067c46b451da6527042bbe7eb1c9b5dd32ae86307d"
	},
	miningPoolsConfigUrls: [],
	maxBlockWeight: 4000000,
	maxBlockSize: 1000000,
	minTxBytes: 166,
	minTxWeight: 166 * 4,
	difficultyAdjustmentBlockCount: 72,    // BlockZero retargets every 72 blocks (12h at 10min target)
	maxSupplyByNetwork: {
		"main": new Decimal(21000000)
	},
	targetBlockTimeSeconds: 600,
	targetBlockTimeMinutes: 10,
	currencyUnits: currencyUnits,
	currencyUnitsByName: { "BLOZ": currencyUnits[0], "mBLOZ": currencyUnits[1], "sat": currencyUnits[2] },
	baseCurrencyUnit: currencyUnits[2],
	defaultCurrencyUnit: currencyUnits[0],
	feeSatoshiPerByteBucketMaxima: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 50, 75, 100, 150],

	halvingBlockIntervalsByNetwork: {
		"main": 210000
	},

	terminalHalvingCountByNetwork: {
		"main": 32
	},

	coinSupplyCheckpointsByNetwork: {
		"main": [0, new Decimal(0)]
	},

	utxoSetCheckpointsByNetwork: {},

	historicalData: [],

	blockRewardFunction: function(blockHeight, chain) {
		// Defensive: address-view input details can hand us an undefined height
		// when the source coinbase tx is unindexed; return 0 instead of crashing.
		if (typeof blockHeight !== "number" || !isFinite(blockHeight)) return 0;
		const halvings = Math.floor(blockHeight / 210000);
		if (halvings >= 64) return 0;
		const era = blockRewardEras[Math.min(halvings, blockRewardEras.length - 1)];
		return era ? era.toNumber() : 0;
	},

	exchangeRateData: null,

	// External rate APIs disabled — BLOZ has no exchange listings yet
	goldExchangeRateData: null,
	silverExchangeRateData: null,

	genesisBlockHashesByNetwork: {
		"main": "44c1a8c852b3eda21966e1ddb6b0807e22488dffe8a270bf24bf1fa2d66c13bd"
	},
	genesisCoinbaseTransactionIdsByNetwork: {
		"main": "44c1a8c852b3eda21966e1ddb6b0807e22488dffe8a270bf24bf1fa2d66c13bd"
	},
	genesisBlockStatsByNetwork: {
		"main": {
			"height": 0,
			"hash": "44c1a8c852b3eda21966e1ddb6b0807e22488dffe8a270bf24bf1fa2d66c13bd",
			"time": 1780725966,
			"tx_count": 1,
			"reward_block": 50,
			"reward_era": 0,
			"genesis_message": "The Times 06/Jun/2026 Block Zero - a second chance at Genesis"
		}
	},
};
