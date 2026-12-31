import React from "react";
import { Link } from "react-router-dom";

import { useI18n } from "../i18n";

// The brass strip at the end of a page that leads to the contact form.
const HireBand = () => {
	const { ui } = useI18n();
	return (
		<section className="hire-band">
			<div className="wrap hire-band__row">
				<h2>{ui.contact.title}</h2>
				<Link className="btn btn--dark" to="/#contact">
					{ui.hire}
				</Link>
			</div>
		</section>
	);
};

export default HireBand;
