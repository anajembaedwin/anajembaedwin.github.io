import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";

import Layout from "../site/Layout";
import HireBand from "../site/HireBand";
import ProductCard, { ProductLogo } from "../site/ProductCard";
import { PRODUCT_RINGS } from "../site/rings";
import REPOS, { TOPICS } from "../data/repos";
import { useI18n } from "../i18n";

// The list of code projects, with topic buttons and a search box.
const Code = () => {
	const { ui } = useI18n();
	const t = ui.code;
	const [topic, setTopic] = useState("all");
	const [search, setSearch] = useState("");

	const word = search.trim().toLowerCase();
	const shown = REPOS.filter((repo) => {
		const { title, text } = t.items[repo.id];
		const rightTopic = topic === "all" || repo.topic === topic;
		return rightTopic && `${title} ${text}`.toLowerCase().includes(word);
	});

	return (
		<section className="band" id="code" aria-labelledby="code-title">
			<div className="wrap">
				<h2 className="title" id="code-title">
					{t.title}
				</h2>
				<div className="filters">
					<div className="filters__topics" role="group" aria-label={t.filter}>
						{TOPICS.map((name) => (
							<button
								key={name}
								type="button"
								aria-pressed={topic === name}
								onClick={() => setTopic(name)}
							>
								{t.topics[name]}
							</button>
						))}
					</div>
					<div className="field filters__search">
						<label htmlFor="code-search">{t.search}</label>
						<input
							id="code-search"
							type="search"
							value={search}
							onChange={(event) => setSearch(event.target.value)}
						/>
					</div>
				</div>
				{shown.map((repo) => (
					<article className="repo" key={repo.id}>
						<h3>{t.items[repo.id].title}</h3>
						<p>{t.items[repo.id].text}</p>
						<a href={repo.url} target="_blank" rel="noreferrer">
							{t.view}
						</a>
					</article>
				))}
				<div role="status">{shown.length === 0 && <p className="repo-none">{t.none}</p>}</div>
			</div>
		</section>
	);
};

const Products = () => {
	const { site, ui, products } = useI18n();
	const t = ui.productsPage;

	useEffect(() => {
		if (!window.location.hash) window.scrollTo(0, 0);
	}, []);

	return (
		<Layout current="products">
			<Helmet>
				<title>{`${ui.nav.products} | ${site.name}`}</title>
				<meta name="description" content={t.lead} />
			</Helmet>

			<section className="wrap page-hero">
				<h1>{t.title}</h1>
				<p>{t.lead}</p>
			</section>

			{products.slice(0, 2).map((product, i) => (
				<section
					className={`product${i === 0 ? " product--brass" : ""}`}
					id={product.slug}
					key={product.slug}
				>
					<svg aria-hidden="true" viewBox="-106 -106 212 212">
						<path d={PRODUCT_RINGS[product.slug]} />
					</svg>
					<div className="wrap">
						<div className="product__text">
							<ProductLogo product={product} size="76" />
							<h2 className="title">{product.name}</h2>
							<p className="product__pitch">{product.pitch}</p>
							<ul>
								{product.highlights.map((line) => (
									<li key={line}>{line}</li>
								))}
							</ul>
							<a
								className={`btn ${i === 0 ? "btn--dark" : "btn--hot"}`}
								href={product.url}
								target="_blank"
								rel="noreferrer"
							>
								{product.action}
							</a>
						</div>
					</div>
				</section>
			))}

			<section className="band band--raised">
				<div className="wrap cards">
					{products.slice(2).map((product) => (
						<div className="cards__item" id={product.slug} key={product.slug}>
							<ProductCard product={product} />
						</div>
					))}
				</div>
			</section>

			<Code />
			<HireBand />
		</Layout>
	);
};

export default Products;
