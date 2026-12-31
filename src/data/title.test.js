// Checks that the job title is the same everywhere on the site,
// so one page can't keep an old title when it is changed.
import fs from "fs";
import path from "path";

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), "utf8");

// Each file, and the title it should show in its own language.
const expectedTitles = [
	["src/data/site.js", "Full-stack software engineer."],
	["src/i18n/en.js", "Full-stack software engineer and team lead."],
	["src/i18n/es.js", "Ingeniero de software full stack."],
	["src/i18n/fr.js", "Ingénieur logiciel full stack."],
	["src/i18n/pt.js", "Engenheiro de software full stack."],
	["public/index.html", "Edwin Anajemba | Full-Stack Software Engineer"],
];

test.each(expectedTitles)("%s shows the current job title", (file, title) => {
	expect(read(file)).toContain(title);
});

test.each(expectedTitles)("%s no longer shows the old job title", (file) => {
	expect(read(file)).not.toMatch(/software product engineer/i);
});

test("the share image named in the page exists", () => {
	const image = read("public/index.html").match(/og:image" content="[^"]*\/([^/"]+)"/)[1];
	expect(fs.existsSync(path.join(process.cwd(), "public", image))).toBe(true);
});
