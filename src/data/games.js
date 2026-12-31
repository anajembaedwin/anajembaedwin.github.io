// Games shown on /games. Text lives in src/i18n/<language>.js under
// "gamesPage.items", keyed by slug. Pictures are in public/games/<slug>.svg.
// play: the page where the game can be played, or "" if it isn't ready yet.
const GAMES = [
	{ slug: "tiny-wars", play: "/games/tiny-wars/play" },
	{ slug: "daily-bug-hunt", play: "/games/daily-bug-hunt/play" },
	{ slug: "deploy-rush", play: "/games/deploy-rush/play" },
	{ slug: "code-race", play: "" },
	{ slug: "tiny-kingdom", play: "" },
	{ slug: "pixel-canvas", play: "" },
	{ slug: "quiz-night", play: "" },
];

export default GAMES;
