import React from "react";

// Pip, the small character who holds the lantern in Daily Bug Hunt.
const Pip = ({ mood, look, talking }) => (
	<svg
		className={`pip pip--${mood}${talking ? " is-talking" : ""}`}
		viewBox="0 0 110 140"
		aria-hidden="true"
	>
		<defs>
			<linearGradient id="pip-cloak" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stopColor="#3fe0b5" />
				<stop offset="1" stopColor="#4d8cff" />
			</linearGradient>
		</defs>
		<ellipse cx="55" cy="130" rx="26" ry="5" fill="rgba(23,18,43,0.22)" />
		{/* boots */}
		<path d="M40 122 h12 v7 h-14 z M58 122 h12 v7 h-10 z" fill="#2b2350" stroke="#17122b" strokeWidth="2.4" strokeLinejoin="round" />
		{/* cloak */}
		<path
			d="M55 58 C36 58 28 82 24 122 Q40 128 55 122 Q70 128 86 122 C82 82 74 58 55 58 Z"
			fill="url(#pip-cloak)"
			stroke="#17122b"
			strokeWidth="3"
			strokeLinejoin="round"
		/>
		<path d="M55 84 V120" stroke="#17122b" strokeWidth="2" opacity=".25" />
		{/* waving arm */}
		<g className="pip__wave">
			<path d="M76 70 Q92 66 96 52" fill="none" stroke="#17122b" strokeWidth="9" strokeLinecap="round" />
			<path d="M76 70 Q92 66 96 52" fill="none" stroke="url(#pip-cloak)" strokeWidth="5" strokeLinecap="round" />
			<circle cx="96" cy="50" r="5" fill="#e0ac69" stroke="#17122b" strokeWidth="2" />
		</g>
		{/* lantern arm */}
		<g className="pip__lantern">
			<path d="M34 72 Q22 80 20 94" fill="none" stroke="#17122b" strokeWidth="9" strokeLinecap="round" />
			<path d="M34 72 Q22 80 20 94" fill="none" stroke="url(#pip-cloak)" strokeWidth="5" strokeLinecap="round" />
			<circle cx="20" cy="96" r="5" fill="#e0ac69" stroke="#17122b" strokeWidth="2" />
			<path d="M20 98 v6" stroke="#17122b" strokeWidth="2" />
			<rect x="11" y="104" width="18" height="18" rx="4" fill="#ffd27a" stroke="#17122b" strokeWidth="2.4" />
			<rect className="pip__glow" x="14" y="107" width="12" height="12" rx="3" fill="#fff6c9" />
			<path d="M13 104 h14" stroke="#17122b" strokeWidth="3" strokeLinecap="round" />
		</g>
		{/* hood and head */}
		<path d="M55 12 C30 12 26 40 30 56 C40 64 70 64 80 56 C84 40 80 12 55 12 Z" fill="url(#pip-cloak)" stroke="#17122b" strokeWidth="3" strokeLinejoin="round" />
		<ellipse cx="55" cy="42" rx="19" ry="18" fill="#e0ac69" stroke="#17122b" strokeWidth="2.6" />
		<path d="M55 6 l3 7 h-6 z" fill="#ffd27a" stroke="#17122b" strokeWidth="2" strokeLinejoin="round" />
		{/* eyes */}
		<g className="pip__eyes">
			<circle cx="47" cy="42" r="5.6" fill="#fff" stroke="#17122b" strokeWidth="1.8" />
			<circle cx="63" cy="42" r="5.6" fill="#fff" stroke="#17122b" strokeWidth="1.8" />
			<g style={{ transform: `translate(${look.x}px, ${look.y}px)` }} className="pip__pupils">
				<circle cx="47" cy="42" r="2.6" fill="#17122b" />
				<circle cx="63" cy="42" r="2.6" fill="#17122b" />
			</g>
			<g className="pip__lids">
				<path d="M41 42 h12 M57 42 h12" stroke="#17122b" strokeWidth="2.4" strokeLinecap="round" />
			</g>
		</g>
		<circle cx="40" cy="50" r="3" fill="#ff5c7a" opacity=".55" />
		<circle cx="70" cy="50" r="3" fill="#ff5c7a" opacity=".55" />
		<g className="pip__mouth">
			<path d="M50 52 Q55 57 60 52 Q55 55 50 52 Z" fill="#7a2f3a" stroke="#17122b" strokeWidth="1.8" strokeLinejoin="round" />
		</g>
		{mood === "sleep" && (
			<text className="pip__zzz" x="76" y="20" fontSize="16" fontWeight="700" fill="#4a30d4">
				z
			</text>
		)}
	</svg>
);

export default Pip;
