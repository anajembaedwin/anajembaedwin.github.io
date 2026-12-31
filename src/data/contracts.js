// Contract work, newest first. The wording for each one is under
// "contracts.items" in src/i18n/<language>.js, using the same id.
//
// Dates are "year-month", or just "year" when only the year should show.
// Leave "to" empty for work that is still going on, and leave it out for a single year.
// "logo" is a file in public/logos.
const CONTRACTS = [
	{
		id: "koni",
		name: "Koni Hospitality",
		logo: "koni.webp",
		from: "2026-06",
		to: "",
		url: "https://konihospitality.com",
		site: "konihospitality.com",
	},
	{
		id: "girllead",
		name: "GirlLEAD",
		logo: "girllead.webp",
		from: "2025-08",
		to: "",
		url: "https://thegirlleadproject.org",
		site: "thegirlleadproject.org",
	},
	{
		id: "cruva",
		name: "Cruva",
		logo: "cruva.webp",
		from: "2024-10",
		to: "2024-11",
		url: "https://www.cruva.com",
		site: "cruva.com",
	},
	{
		id: "netzence",
		name: "Netzence",
		logo: "netzence.webp",
		from: "2024",
		url: "https://netzence.com",
		site: "netzence.com",
	},
	{
		id: "eyemark",
		name: "Eyemark",
		logo: "eyemark.webp",
		from: "2021",
		url: "https://www.eyemark.ng",
		site: "eyemark.ng",
	},
];

export default CONTRACTS;
