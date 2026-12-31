// Draws the woven brass rings used across the site.
//
// One ring is a circle whose edge moves in and out like a wave:
//   distance from centre = radius + wave * cos(petals * angle + turn)
// Drawing it several times, turned a little each time, makes the threads
// cross over each other. Returns the text for an SVG <path d="...">.
export const ring = (radius, wave, petals, threads) => {
	let path = "";
	for (let thread = 0; thread < threads; thread += 1) {
		const turn = (thread / threads) * Math.PI * 2;
		for (let degree = 0; degree <= 360; degree += 1) {
			const angle = (degree / 360) * Math.PI * 2;
			const distance = radius + wave * Math.cos(petals * angle + turn);
			const x = (distance * Math.cos(angle)).toFixed(1);
			const y = (distance * Math.sin(angle)).toFixed(1);
			path += `${degree === 0 ? "M" : "L"}${x} ${y}`;
		}
		path += "Z";
	}
	return path;
};

// The patterns that never change, worked out once.
export const OUTER = ring(262, 34, 16, 8);
export const MIDDLE = ring(184, 36, 12, 8);
export const INNER = ring(108, 32, 8, 6);
export const PRODUCT_RINGS = {
	myagentbill: ring(70, 30, 9, 8),
	myagentgate: ring(66, 36, 5, 9),
	beezytraffic: ring(78, 22, 14, 6),
	beezyapply: ring(66, 34, 6, 9),
	"beezylabs-store": ring(74, 26, 8, 9),
};
