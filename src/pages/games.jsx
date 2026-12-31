import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

import Layout from "../site/Layout";
import GAMES from "../data/games";
import { useI18n } from "../i18n";

const Games = () => {
	const { site, ui } = useI18n();
	const t = ui.gamesPage;

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const ready = GAMES.filter((game) => game.play);
	const coming = GAMES.filter((game) => !game.play);

	return (
		<Layout current="games">
			<Helmet>
				<title>{`${ui.nav.games} | ${site.name}`}</title>
				<meta name="description" content={t.lead} />
			</Helmet>

			<section className="wrap page-hero">
				<h1>{t.title}</h1>
				<p>{t.lead}</p>
			</section>

			<section className="wrap games">
				{ready.map((game) => (
					<article className="game" key={game.slug}>
						<img
							src={`${process.env.PUBLIC_URL || ""}/games/${game.slug}.svg`}
							alt=""
							width="800"
							height="450"
						/>
						<div className="game__text">
							<h2>{t.items[game.slug].name}</h2>
							<p>{t.items[game.slug].pitch}</p>
							<div className="actions">
								<Link className="btn btn--hot" to={game.play}>
									{t.play}
								</Link>
								{game.slug === "tiny-wars" && (
									<Link className="btn btn--line" to="/games/tiny-wars">
										{t.peek}
									</Link>
								)}
							</div>
						</div>
					</article>
				))}
			</section>

			<section className="band band--raised">
				<div className="wrap split">
					<h2 className="title split__head">{t.nextTitle}</h2>
					<div className="split__body">
						{coming.map((game) => (
							<div className="coming" key={game.slug}>
								<div>
									<h3>{t.items[game.slug].name}</h3>
									<p>{t.items[game.slug].pitch}</p>
								</div>
								<Link to={`/contact?topic=${game.slug}`}>{t.notify}</Link>
							</div>
						))}
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default Games;
