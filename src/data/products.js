// Edwin's own products, shown on the home page and on /products.
//
// The first two get the most room, so put the most important ones first.
//
// status: which label to show. The labels are in src/i18n/<language>.js
//         under "status": test, early, beta, waitlist, preview or live.
//         Keep it honest: change it when the product moves on.
// url:    where the product is.
// action: the words on the link. pitch: what it does, in a sentence or two.
// highlights: short points, only shown for the first two products.
// The logo is public/logos/<slug>.webp.
// Other languages are in src/i18n/<language>.js under "products".

import STORE_URL from "./store";

const PRODUCTS = [
	{
		slug: "myagentbill",
		name: "MyAgentBill",
		status: "test",
		url: "https://myagentbill.tech",
		action: "Visit MyAgentBill",
		pitch: "Pay bills for the people you support. They ask, you approve, and it is paid inside the limits you set.",
		highlights: [
			"For families: airtime, power and data requests in one place",
			"For businesses: a limit for every person",
			"A receipt for every bill, and repeated requests never pay twice",
		],
	},
	{
		slug: "myagentgate",
		name: "MyAgentGate",
		status: "early",
		url: "https://gate.myagentbill.tech",
		action: "Visit MyAgentGate",
		pitch: "Lets the owner of an API charge AI agents for each request. The agent pays first, then gets the answer.",
		highlights: [
			"Owners set a price for each request",
			"If the API fails, the agent is refunded",
			"A record of payments that shows if anything was changed",
		],
	},
	{
		slug: "beezytraffic",
		name: "BeezyTraffic",
		status: "beta",
		url: "https://beezytraffic.pages.dev",
		action: "Visit BeezyTraffic",
		pitch: "Shows which programs are using your internet, who they connect to, and what is open to the outside.",
		highlights: [],
	},
	{
		slug: "beezyapply",
		name: "BeezyApply",
		status: "waitlist",
		url: "https://beezyapply.com/waitlist",
		action: "Join the waitlist",
		pitch: "Helps Nigerian job seekers fit their CV to each job, using AI.",
		highlights: [],
	},
	{
		slug: "beezylabs-store",
		name: "BeezyLabs Store",
		status: "preview",
		url: STORE_URL,
		action: "See the preview",
		pitch: "A shop for the software, integrations, templates and scripts I build. Nothing is on sale yet.",
		highlights: [],
	},
];

export default PRODUCTS;
