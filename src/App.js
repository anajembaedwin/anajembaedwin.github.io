import { useEffect } from "react";
import { Navigate, Routes, Route, useParams } from "react-router-dom";
import ReactGA from "react-ga4";

import Homepage from "./pages/homepage";
import Products from "./pages/products";
import Games from "./pages/games";
import Village from "./pages/village";
import Race from "./pages/race";
import BugHunt from "./pages/bughunt";
import Play from "./pages/play";
import About from "./pages/about";
import Contact from "./pages/contact";
import Notfound from "./pages/404";

import { TRACKING_ID } from "./data/tracking";
import "./site/theme.css";
import "./site/games.css";

// Each product used to have its own page. Now it is a section of /products.
const OldProductLink = () => {
	const { slug } = useParams();
	return <Navigate to={`/products#${slug}`} replace />;
};

function App() {
	useEffect(() => {
		if (TRACKING_ID !== "") {
			ReactGA.initialize(TRACKING_ID);
		}
	}, []);

	return (
		<div className="App">
			<Routes>
				<Route path="/" element={<Homepage />} />
				<Route path="/products" element={<Products />} />
				<Route path="/games" element={<Games />} />
				<Route path="/games/tiny-wars" element={<Village />} />
				<Route path="/games/tiny-wars/play" element={<Play />} />
				<Route path="/games/daily-bug-hunt/play" element={<BugHunt />} />
				<Route path="/games/deploy-rush/play" element={<Race />} />
				<Route path="/about" element={<About />} />
				<Route path="/contact" element={<Contact />} />
				{/* Addresses from the old site that people may still have saved. */}
				<Route path="/projects" element={<Navigate to="/products#code" replace />} />
				<Route path="/ai-solutions" element={<Navigate to="/#services" replace />} />
				<Route path="/products/:slug" element={<OldProductLink />} />
				<Route path="*" element={<Notfound />} />
			</Routes>
		</div>
	);
}

export default App;
