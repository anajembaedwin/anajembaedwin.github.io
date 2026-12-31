// Edwin's own products, shown on the home page and on /products.
//
// status: "live" | "beta" | "building"
// url:    where the product is. Leave "" if it isn't open yet; the page then
//         shows a "Get notified" form instead of a link.
// card:   the short text on the home page. pitch: the longer text on /products.
// Other languages are in src/i18n/<language>.js under "products".

import STORE_URL from "./store";

const PRODUCTS = [
	{
		slug: "beezylabs-store",
		name: "BeezyLabs Store",
		status: "beta",
		url: STORE_URL,
		card: "Software, integrations, templates and scripts for developers and small teams. Pay by card, naira or USDC and download straight away.",
		pitch: "A small store for the software, integrations, templates and scripts I build. For developers and small teams who want working code they can drop in.",
		highlights: [
			"Instant downloads, with a licence key for each purchase",
			"Pay by card, naira or USDC",
			"No passwords: sign in with a one-time email link",
		],
	},
	{
		slug: "beezyapply",
		name: "BeezyApply",
		status: "building",
		url: "",
		card: "Helps Nigerian job seekers fit their CV to each job, using AI.",
		pitch: "Helps Nigerian job seekers fit their CV to each job, using AI.",
		highlights: [],
	},
];

export default PRODUCTS;
