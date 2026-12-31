// Checks that the job title is the same everywhere, so one page can't keep
// an old title when it is changed, and that dropped wording stays out.
import fs from "fs";
import path from "path";

import en from "../i18n/en";
import es from "../i18n/es";
import fr from "../i18n/fr";
import pt from "../i18n/pt";

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), "utf8");
const page = read("public/index.html");

test.each([
	[en, "Full-Stack Software Engineer"],
	[es, "Ingeniero de software full stack"],
	[fr, "Ingénieur logiciel full stack"],
	[pt, "Engenheiro de software full stack"],
])("the home page shows the current job title in each language", (language, title) => {
	expect(language.ui.home.title).toBe(title);
});

test("the browser tab and share text show the current job title", () => {
	expect(page).toContain("<title>Edwin Anajemba | Full-Stack Software Engineer</title>");
});

test("wording Edwin dropped does not come back", () => {
	const everything = [page, read("README.md"), read("scripts/prerender.js"), JSON.stringify([en, es, fr, pt])].join("\n");
	expect(everything).not.toMatch(/software product engineer|product team lead|team lead|mathematician|5\+ years/i);
});

test("the share picture named in the page exists", () => {
	const image = page.match(/og:image" content="[^"]*\/([^/"]+)"/)[1];
	expect(fs.existsSync(path.join(process.cwd(), "public", image))).toBe(true);
});
