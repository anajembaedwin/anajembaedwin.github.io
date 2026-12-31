// Work history. Keep it the same as LinkedIn, which is the correct record.
//
// Dates are "year-month". Leave "to" empty for the current job.
// "role" is a key into "jobs.roles" in src/i18n/<language>.js.
// "logo" is a file in public/logos, or "" if there isn't one yet.
const JOBS = [
	{
		company: "JointEarn",
		logo: "jointearn-sq.webp",
		roles: [
			{ role: "lead", from: "2026-10", to: "" },
			{ role: "fullstack", from: "2026-03", to: "2026-09" },
			{ role: "backend", from: "2025-07", to: "2026-03" },
		],
	},
	{
		company: "Maxxed Technical Systems",
		logo: "maxxed-sq.webp",
		roles: [{ role: "fullstack", from: "2024-09", to: "2025-07" }],
	},
	{
		company: "Cruva",
		logo: "cruva-sq.webp",
		roles: [{ role: "fullstackContract", from: "2024-10", to: "2024-11" }],
	},
	{
		company: "Palimart",
		logo: "",
		roles: [
			{ role: "fullstack", from: "2023-09", to: "2024-09" },
			{ role: "backend", from: "2021-02", to: "2023-09" },
		],
	},
	{
		company: "Prince Ebeano & Co.",
		logo: "ebeano-sq.webp",
		roles: [{ role: "inventory", from: "2019-03", to: "2021-02" }],
	},
];

export default JOBS;
