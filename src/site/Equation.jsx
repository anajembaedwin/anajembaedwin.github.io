import React, { useState } from "react";

import { useI18n } from "../i18n";
import { ring } from "./rings";

const RADIUS = 104;

// The equation behind the brass rings, with three numbers to change.
const Equation = () => {
	const { ui } = useI18n();
	const t = ui.maths;
	const [petals, setPetals] = useState(9);
	const [depth, setDepth] = useState(34); // in hundredths, so 34 means 0.34
	const [threads, setThreads] = useState(7);
	const depthLabel = (depth / 100).toFixed(2);

	const sliders = [
		{ label: t.petals, value: petals, shown: petals, set: setPetals, min: 3, max: 24 },
		{ label: t.depth, value: depth, shown: depthLabel, set: setDepth, min: 5, max: 60 },
		{ label: t.threads, value: threads, shown: threads, set: setThreads, min: 1, max: 14 },
	];

	return (
		<section className="maths" id="maths">
			<div className="wrap maths__grid">
				<div className="maths__text">
					<h2 className="title">{t.title}</h2>
					<p>{t.text}</p>
					<p className="maths__equation">{`r = 1 + ${depthLabel} cos(${petals}θ + φ)`}</p>
					<div className="maths__sliders">
						{sliders.map((slider) => (
							<label key={slider.label}>
								<span className="maths__label">
									<span>{slider.label}</span>
									<span>{slider.shown}</span>
								</span>
								<input
									type="range"
									min={slider.min}
									max={slider.max}
									value={slider.value}
									aria-valuetext={String(slider.shown)}
									onChange={(event) => slider.set(Number(event.target.value))}
								/>
							</label>
						))}
					</div>
				</div>
				<svg className="maths__pattern" role="img" aria-label={t.pattern} viewBox="-170 -170 340 340">
					<path d={ring(RADIUS, (RADIUS * depth) / 100, petals, threads)} />
				</svg>
			</div>
		</section>
	);
};

export default Equation;
