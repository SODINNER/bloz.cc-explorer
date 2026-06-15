"use strict";

const btc = require("./coins/btc.js");
const bloz = require("./coins/bloz.js");

module.exports = {
	"BTC": btc,
	"BLOZ": bloz,

	"coins": ["BTC", "BLOZ"]
};
