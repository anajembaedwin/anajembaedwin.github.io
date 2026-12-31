import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import INFO from "../data/user";
import STORE_URL from "../data/store";
import { useI18n, LANGS } from "../i18n";
import { useLiveHeartbeat } from "../live/stats";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The header, footer and language picker that every page shares.
const Layout = ({ children, current }) => {
	const { lang, setLang, site, ui } = useI18n();
	const { pathname, hash, key } = useLocation();
	const [menuOpen, setMenuOpen] = useState(false);

	useLiveHeartbeat(pathname);

	// Links such as "/#work" work from every page: wait for the page to appear,
	// then scroll to that section.
	useEffect(() => {
		if (!hash) return undefined;
		const id = decodeURIComponent(hash.slice(1));
		let tries = 0;
		let timer;
		const go = () => {
			const section = document.getElementById(id);
			if (section) {
				section.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
			} else if (tries < 25) {
				tries += 1;
				timer = setTimeout(go, 60);
			}
		};
		timer = setTimeout(go, 30);
		return () => clearTimeout(timer);
	}, [pathname, hash, key]);

	// On a phone, Escape closes the menu.
	useEffect(() => {
		if (!menuOpen) return undefined;
		const onKey = (event) => {
			if (event.key === "Escape") setMenuOpen(false);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [menuOpen]);

	const goHome = (event) => {
		setMenuOpen(false);
		// Already on the home page: nothing would happen, so go to the top.
		if (pathname === "/") {
			event.preventDefault();
			if (hash) window.history.replaceState(null, "", "/");
			window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" });
		}
	};

	const page = (name) => (current === name ? "page" : undefined);

	return (
		<div className="page">
			<a className="skip-link" href="#main">
				{ui.skip}
			</a>

			<header className="header wrap">
				<Link className="header__name" to="/" onClick={goHome}>
					<img src={`${process.env.PUBLIC_URL || ""}/logo.svg`} alt="" width="44" height="44" />
					{site.name}
				</Link>
				<button
					type="button"
					className="header__toggle"
					aria-expanded={menuOpen}
					aria-controls="site-menu"
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? ui.close : ui.menu}
				</button>
				<nav
					className={`header__nav${menuOpen ? " is-open" : ""}`}
					id="site-menu"
					aria-label={ui.nav.label}
					onClick={(event) => {
						if (event.target.closest("a")) setMenuOpen(false);
					}}
				>
					<Link to="/#work">{ui.nav.work}</Link>
					<Link to="/#services">{ui.nav.services}</Link>
					<Link to="/products" aria-current={page("products")}>
						{ui.nav.products}
					</Link>
					<Link to="/games" aria-current={page("games")}>
						{ui.nav.games}
					</Link>
					<Link to="/about" aria-current={page("about")}>
						{ui.nav.about}
					</Link>
					<a href={STORE_URL} target="_blank" rel="noreferrer">
						{ui.nav.store}
					</a>
					<Link className="header__hire" to="/#contact">
						{ui.hire}
					</Link>
				</nav>
			</header>

			<main id="main">{children}</main>

			<footer className="footer">
				<div className="wrap footer__row">
					<span>{ui.footer}</span>
					<div className="footer__links">
						<a href={INFO.socials.linkedin} target="_blank" rel="noreferrer">
							LinkedIn
						</a>
						<a href={INFO.socials.github} target="_blank" rel="noreferrer">
							GitHub
						</a>
						<a href={`mailto:${INFO.main.email}`}>{ui.form.email}</a>
					</div>
					<label className="footer__lang">
						{ui.langLabel}
						<select value={lang} onChange={(event) => setLang(event.target.value)}>
							{LANGS.map((item) => (
								<option key={item.code} value={item.code} lang={item.code}>
									{item.name}
								</option>
							))}
						</select>
					</label>
				</div>
			</footer>
		</div>
	);
};

export default Layout;
