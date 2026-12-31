import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet";

import Layout from "../site/Layout";
import ContactForm from "../site/ContactForm";

import INFO from "../data/user";
import GAMES from "../data/games";
import { useI18n, fmt, fmtText } from "../i18n";

// The contact form on its own page. A game can link here with
// "/contact?topic=<game>" and the message is started for the visitor.
const Contact = () => {
	const { site, ui } = useI18n();
	const t = ui.contactPage;
	const [params] = useSearchParams();
	const game = GAMES.find((item) => item.slug === params.get("topic"));
	const name = game && ui.gamesPage.items[game.slug].name;
	const somethingElse = ui.form.types.length - 1;

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<Layout current={game ? "games" : "contact"}>
			<Helmet>
				<title>{`${t.tab} | ${site.name}`}</title>
				<meta name="description" content={t.metaDesc} />
			</Helmet>

			<section className="contact contact--page">
				<div className="wrap contact__grid">
					<div className="contact__text">
						<h1>{game ? fmtText(t.aboutProduct, { name }) : ui.contact.title}</h1>
						<p className="contact__lede">{game ? t.productLead : ui.contact.lede}</p>
						<p>
							{fmt(ui.contact.orWrite, {
								email: <a href={`mailto:${INFO.main.email}`}>{INFO.main.email}</a>,
							})}
						</p>
						{game && (
							<p>
								<Link to="/games">{t.backToGames}</Link>
							</p>
						)}
					</div>
					<div className="contact__form">
						<ContactForm
							defaultTypeIndex={game ? somethingElse : 0}
							defaultMessage={game ? fmtText(t.productMessage, { name }) : ""}
						/>
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default Contact;
