import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

import Layout from "../site/Layout";
import ContactForm from "../site/ContactForm";
import Equation from "../site/Equation";
import ProductCard from "../site/ProductCard";
import { OUTER, MIDDLE, INNER } from "../site/rings";

import INFO from "../data/user";
import WORK from "../data/work";
import JOBS from "../data/jobs";
import CONTRACTS from "../data/contracts";
import GAMES from "../data/games";
import { useI18n, fmt, fmtText } from "../i18n";

const ROOT = process.env.PUBLIC_URL || "";

// "2026-10" becomes "Oct 2026" in the visitor's language.
const month = (text, lang, withYear) => {
	const [year, number] = text.split("-").map(Number);
	const options = withYear ? { month: "short", year: "numeric" } : { month: "short" };
	return new Intl.DateTimeFormat(lang, options).format(new Date(year, number - 1, 15));
};

// "Mar to Sep 2026" when both dates are in one year, otherwise both years show.
// A date that is only a year, like "2024", shows as it is.
const period = ({ from, to }, lang, t) => {
	if (from.length === 4) return from;
	const oneYear = to && from.slice(0, 4) === to.slice(0, 4);
	return fmtText(t.range, {
		from: month(from, lang, !oneYear),
		to: to ? month(to, lang, true) : t.now,
	});
};

const Homepage = () => {
	const { lang, site, ui, products } = useI18n();
	// The first service starts open on a computer, and all start closed on a phone.
	const [openService, setOpenService] = useState(() => (window.innerWidth < 760 ? -1 : 0));

	useEffect(() => {
		if (!window.location.hash) window.scrollTo(0, 0);
	}, []);

	return (
		<Layout current="home">
			<Helmet>
				<title>{`${site.name} | ${ui.home.title}`}</title>
				<meta name="description" content={ui.home.lead} />
			</Helmet>

			<section className="hero">
				<div className="wrap hero__grid">
					<div className="hero__text">
						<h1>{ui.home.title}</h1>
						<p className="hero__lead">{ui.home.lead}</p>
						<div className="actions">
							<Link className="btn btn--hot" to="/#contact">
								{ui.hire}
							</Link>
							<Link className="btn btn--line" to="/#work">
								{ui.home.seeWork}
							</Link>
						</div>
						<p>{ui.home.base}</p>
					</div>
					<div className="hero__photo">
						<div className="hero__portrait">
							<svg aria-hidden="true" viewBox="-310 -310 620 620">
								<path className="hero__ring hero__ring--outer" d={OUTER} />
								<path className="hero__ring" d={MIDDLE} />
								<path className="hero__ring hero__ring--inner" d={INNER} />
							</svg>
							<img src={`${ROOT}/edwin.webp`} alt={ui.home.photoAlt} />
						</div>
					</div>
				</div>
			</section>

			<section className="band band--line" id="work">
				<div className="wrap">
					<div className="intro">
						<h2 className="title">{ui.work.title}</h2>
						<p>{ui.work.lede}</p>
					</div>
					{WORK.map((item) => {
						const text = ui.work.items[item.id];
						return (
							<article className="work" key={item.id}>
								<div className="work__name">
									<img
										src={`${ROOT}/logos/${item.id}.webp`}
										alt={fmtText(ui.logoAlt, { name: item.name })}
										width="132"
										height="88"
										loading="lazy"
									/>
									<h3>{item.name}</h3>
								</div>
								<div className="work__text">
									<p className="strong">{text.what}</p>
									<p>{text.did}</p>
								</div>
								<div className="work__text">
									{text.result && <p>{text.result}</p>}
									<a href={item.url} target="_blank" rel="noreferrer">
										{fmtText(ui.work.visit, { site: item.site })}
									</a>
								</div>
							</article>
						);
					})}
				</div>
			</section>

			<section className="band" id="services">
				<div className="wrap split">
					<div className="split__head">
						<h2 className="title">{ui.services.title}</h2>
						<p>{ui.services.lede}</p>
					</div>
					<div className="split__body">
						{ui.services.items.map((service, i) => {
							const open = openService === i;
							return (
								<div className="service" key={service.title}>
									<h3>
										<button
											type="button"
											aria-expanded={open}
											aria-controls={`service-${i}`}
											onClick={() => setOpenService(open ? -1 : i)}
										>
											<span>{service.title}</span>
											<svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
												<path d={open ? "M2 11H20" : "M2 11H20M11 2V20"} />
											</svg>
										</button>
									</h3>
									<div className="service__body" id={`service-${i}`} hidden={!open}>
										<p>{service.text}</p>
										<ul>
											{service.points.map((point) => (
												<li key={point}>{point}</li>
											))}
										</ul>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			<Equation />

			<section className="band" id="experience">
				<div className="wrap split">
					<h2 className="title split__head">{ui.jobs.title}</h2>
					<div className="split__body">
						{JOBS.map((job) => (
							<div className="job" key={job.company}>
								<div className="job__name">
									{job.logo && (
										<img
											src={`${ROOT}/logos/${job.logo}`}
											alt={fmtText(ui.logoAlt, { name: job.company })}
											width="52"
											height="52"
											loading="lazy"
										/>
									)}
									<h3>{job.company}</h3>
								</div>
								<div className="job__roles">
									{job.roles.map((role) => (
										<div className="job__role" key={role.from}>
											<span>{ui.jobs.roles[role.role]}</span>
											<span className="quiet">{period(role, lang, ui.jobs)}</span>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="band band--raised" id="contracts">
				<div className="wrap split">
					<h2 className="title split__head">{ui.contracts.title}</h2>
					<div className="split__body">
						{CONTRACTS.map((contract) => {
							const text = ui.contracts.items[contract.id];
							return (
								<article className="contract" key={contract.id}>
									<img
										src={`${ROOT}/logos/${contract.logo}`}
										alt={fmtText(ui.logoAlt, { name: contract.name })}
										width="108"
										height="72"
										loading="lazy"
									/>
									<div className="contract__text">
										<h3>{contract.name}</h3>
										<div className="job__role">
											<span className="strong">{text.role}</span>
											<span className="quiet">{period(contract, lang, ui.jobs)}</span>
										</div>
										<p>{text.did}</p>
										<a href={contract.url} target="_blank" rel="noreferrer">
											{fmtText(ui.work.visit, { site: contract.site })}
										</a>
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			<section className="band" id="products">
				<div className="wrap">
					<div className="intro intro--row">
						<h2 className="title">{ui.own.title}</h2>
						<Link to="/products">{ui.own.all}</Link>
					</div>
					<div className="cards">
						{products.map((product, i) => (
							<ProductCard key={product.slug} product={product} main={i < 2} brass={i === 0} />
						))}
					</div>
				</div>
			</section>

			<section className="band band--raised" id="games">
				<div className="wrap split">
					<div className="split__head">
						<h2 className="title">{ui.breakTime.title}</h2>
						<p>{ui.breakTime.lede}</p>
					</div>
					<div className="split__body">
						{GAMES.filter((game) => game.play).map((game) => (
							<div className="game-row" key={game.slug}>
								<Link to={game.play}>{ui.gamesPage.items[game.slug].name}</Link>
								<span>{ui.gamesPage.items[game.slug].short}</span>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="contact" id="contact">
				<svg className="contact__rings" aria-hidden="true" viewBox="-310 -310 620 620">
					<path d={MIDDLE} />
					<path d={OUTER} />
				</svg>
				<div className="wrap contact__grid">
					<div className="contact__text">
						<h2>{ui.contact.title}</h2>
						<p className="contact__lede">{ui.contact.lede}</p>
						<p>
							{fmt(ui.contact.orWrite, {
								email: <a href={`mailto:${INFO.main.email}`}>{INFO.main.email}</a>,
							})}
						</p>
					</div>
					<div className="contact__form">
						<ContactForm />
					</div>
				</div>
			</section>
		</Layout>
	);
};

export default Homepage;
