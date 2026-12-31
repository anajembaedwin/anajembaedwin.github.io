// Checks that nothing on the site is missing: every language has every line,
// and every logo and game picture is really there.
import fs from "fs";
import path from "path";

import en from "../i18n/en";
import es from "../i18n/es";
import fr from "../i18n/fr";
import pt from "../i18n/pt";
import WORK from "./work";
import JOBS from "./jobs";
import CONTRACTS from "./contracts";
import REPOS, { TOPICS } from "./repos";
import GAMES from "./games";
import PRODUCTS from "./products";
import { PRODUCT_RINGS } from "../site/rings";

// Lists every line of wording as "place.in.the.file".
const places = (value, at = "") =>
	value !== null && typeof value === "object"
		? Object.keys(value).flatMap((key) => places(value[key], `${at}.${key}`))
		: [at];

// Lists the {words} the page fills in, so a translation can't lose one.
const blanks = (value) =>
	value !== null && typeof value === "object"
		? Object.keys(value).flatMap((key) => blanks(value[key]).map((blank) => `${key}.${blank}`))
		: (String(value).match(/\{\w+\}/g) || []).sort();

const exists = (file) => fs.existsSync(path.join(process.cwd(), "public", file));

describe.each([["Spanish", es], ["French", fr], ["Portuguese", pt]])("%s", (name, language) => {
	test("has every line that English has, and no extra ones", () => {
		expect(places(language.ui).sort()).toEqual(places(en.ui).sort());
	});

	test("keeps the same {blanks} as English", () => {
		expect(blanks(language.ui).sort()).toEqual(blanks(en.ui).sort());
	});

	test("translates every product", () => {
		expect(Object.keys(language.products).sort()).toEqual(PRODUCTS.map((p) => p.slug).sort());
	});
});

test("every company has its wording and its logo", () => {
	WORK.forEach((item) => {
		expect(en.ui.work.items[item.id]).toBeDefined();
		expect(exists(`logos/${item.id}.webp`)).toBe(true);
	});
});

test("every job has a known role, and its logo exists", () => {
	JOBS.forEach((job) => {
		expect(job.logo === "" || exists(`logos/${job.logo}`)).toBe(true);
		job.roles.forEach((role) => expect(en.ui.jobs.roles[role.role]).toBeDefined());
	});
});

test("every contract has its wording, its logo and a link", () => {
	expect(Object.keys(en.ui.contracts.items).sort()).toEqual(CONTRACTS.map((c) => c.id).sort());
	CONTRACTS.forEach((contract) => {
		expect(exists(`logos/${contract.logo}`)).toBe(true);
		expect(contract.url).toMatch(/^https:\/\//);
	});
});

test("every product has a logo, a pattern, a link and a known status", () => {
	PRODUCTS.forEach((product) => {
		expect(exists(`logos/${product.slug}.webp`)).toBe(true);
		expect(PRODUCT_RINGS[product.slug]).toBeDefined();
		expect(product.url).toMatch(/^https:\/\//);
		expect(en.ui.status[product.status]).toBeDefined();
	});
});

test("Edwin's logo and the browser icons are there", () => {
	["logo.svg", "favicon.ico", "favicon-32.png", "apple-touch-icon.png"].forEach((file) => {
		expect(exists(file)).toBe(true);
	});
});

test("every code project has its wording and a filter that exists", () => {
	REPOS.forEach((repo) => {
		expect(en.ui.code.items[repo.id]).toBeDefined();
		expect(TOPICS).toContain(repo.topic);
	});
});

test("every game has its wording and its picture", () => {
	GAMES.forEach((game) => {
		expect(en.ui.gamesPage.items[game.slug]).toBeDefined();
		expect(exists(`games/${game.slug}.svg`)).toBe(true);
	});
});
