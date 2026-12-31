import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import Layout from "../site/Layout";
import HireBand from "../site/HireBand";
import { OUTER, MIDDLE } from "../site/rings";
import { useI18n } from "../i18n";

// Course names stay in English, as they are on the certificates.
const COURSES = [
	["Python 3 Programming Specialization", "University of Michigan"],
	["Java Programming and Software Engineering Fundamentals", "Duke University"],
	["Blockchain", "University at Buffalo"],
];

const About = () => {
	const { site, ui } = useI18n();
	const t = ui.about;

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<Layout current="about">
			<Helmet>
				<title>{`${ui.nav.about} | ${site.name}`}</title>
				<meta name="description" content={t.text[0]} />
			</Helmet>

			<section className="wrap about">
				<div className="about__photo">
					<svg aria-hidden="true" viewBox="-310 -310 620 620">
						<path d={OUTER} />
						<path d={MIDDLE} />
					</svg>
					<img src={`${process.env.PUBLIC_URL || ""}/edwin.webp`} alt={ui.home.photoAlt} />
				</div>
				<div className="about__text">
					<h1>{t.title}</h1>
					{t.text.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
			</section>

			<section className="band band--raised">
				<div className="wrap">
					<h2 className="title">{t.howTitle}</h2>
					<div className="how">
						{t.how.map((item) => (
							<div key={item.title}>
								<h3>{item.title}</h3>
								<p>{item.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="band">
				<div className="wrap split">
					<h2 className="title split__head">{t.eduTitle}</h2>
					<div className="split__body">
						<div className="degree">
							<h3>{t.degree}</h3>
							<p>{t.school}</p>
						</div>
						{COURSES.map(([course, school]) => (
							<div className="course" key={course}>
								<span>{course}</span>
								<span className="quiet">{school}</span>
							</div>
						))}
					</div>
				</div>
			</section>

			<HireBand />
		</Layout>
	);
};

export default About;
