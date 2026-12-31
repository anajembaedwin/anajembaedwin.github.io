import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

import Layout from "../site/Layout";
import { useI18n } from "../i18n";

const Notfound = () => {
	const { site, ui } = useI18n();
	const t = ui.notFound;
	return (
		<Layout>
			<Helmet>
				<title>{`${t.title} | ${site.name}`}</title>
			</Helmet>
			<section className="wrap page-hero page-hero--tall">
				<h1>{t.title}</h1>
				<p>{t.lead}</p>
				<Link className="btn btn--hot" to="/">
					{t.back}
				</Link>
			</section>
		</Layout>
	);
};

export default Notfound;
