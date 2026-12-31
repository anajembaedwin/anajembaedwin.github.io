// Opens the pages the way a visitor would and uses them.
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";

import App from "./App";
import { I18nProvider } from "./i18n";
import { ring } from "./site/rings";

// Each of these waits for the page to update before the test goes on.
// (This version of user-event does not wait by itself, so "act" is needed.)
/* eslint-disable testing-library/no-unnecessary-act */
const click = (element) => act(() => userEvent.click(element));
const type = (element, text) => act(() => userEvent.type(element, text));
const choose = (element, option) => act(() => userEvent.selectOptions(element, option));
/* eslint-enable testing-library/no-unnecessary-act */

let address;
const Address = () => {
	const { pathname, hash } = useLocation();
	address = pathname + hash;
	return null;
};

const open = (page) =>
	render(
		<MemoryRouter initialEntries={[page]}>
			<I18nProvider>
				<App />
				<Address />
			</I18nProvider>
		</MemoryRouter>
	);

beforeEach(() => {
	window.localStorage.clear();
	window.scrollTo = jest.fn();
	window.matchMedia = () => ({ matches: true });
	Element.prototype.scrollIntoView = jest.fn();
});

test("the home page shows the title, the logos and the JointEarn link", () => {
	open("/");
	expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Full-Stack Software Engineer");
	["JointEarn", "Cruva", "CloseCarbon", "Eyemark", "GirlLEAD"].forEach((name) => {
		expect(screen.getAllByAltText(`${name} logo`).length).toBeGreaterThan(0);
	});
	expect(screen.getByRole("link", { name: "Visit web.jointearn.com" })).toHaveAttribute(
		"href",
		"https://web.jointearn.com"
	);
});

test("contracts are listed once, with the right dates", () => {
	open("/");
	const heading = screen.getByRole("heading", { level: 2, name: "Contracts" });
	// eslint-disable-next-line testing-library/no-node-access
	const section = within(heading.closest("section"));
	const names = section.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
	expect(names).toEqual(["Koni Hospitality", "GirlLEAD", "Cruva", "Netzence", "Eyemark"]);
	expect(section.getByText("Jun 2026 to now")).toBeInTheDocument();
	expect(section.getByText("Oct to Nov 2024")).toBeInTheDocument();
	expect(section.getByText("2024")).toBeInTheDocument();
	expect(section.getByText("Software Developer")).toBeInTheDocument();

	// eslint-disable-next-line testing-library/no-node-access
	const experience = within(screen.getByRole("heading", { level: 2, name: "Experience" }).closest("section"));
	expect(experience.queryByText("Cruva")).toBeNull();
});

test("work without a result line leaves no empty gap", () => {
	open("/");
	// eslint-disable-next-line testing-library/no-node-access
	const lines = [...document.querySelectorAll(".work__text p")];
	expect(lines.length).toBeGreaterThan(0);
	lines.forEach((line) => expect(line).not.toBeEmptyDOMElement());
});

test.each(["/", "/products"])("%s shows all five products with their status and link", (page) => {
	open(page);
	[
		["MyAgentBill", "In test mode", "Visit MyAgentBill"],
		["MyAgentGate", "Early version", "Visit MyAgentGate"],
		["BeezyTraffic", "In private beta", "Visit BeezyTraffic"],
		["BeezyApply", "Waitlist open", "Join the waitlist"],
		["BeezyLabs Store", "In preview", "See the preview"],
	].forEach(([name, status, link]) => {
		expect(screen.getByRole("heading", { name })).toBeInTheDocument();
		expect(screen.getByAltText(`${name} logo`)).toBeInTheDocument();
		expect(screen.getByText(status)).toBeInTheDocument();
		expect(screen.getByRole("link", { name: link })).toHaveAttribute("href");
	});
});

test("job dates read naturally", () => {
	open("/");
	expect(screen.getByText("Oct 2026 to now")).toBeInTheDocument();
	expect(screen.getByText(/^Mar to Sept? 2026$/)).toBeInTheDocument();
	expect(screen.getByText("Jul 2025 to Mar 2026")).toBeInTheDocument();
});

test("a service opens and closes", () => {
	open("/");
	const service = screen.getByRole("button", { name: "Cloud and infrastructure" });
	expect(service).toHaveAttribute("aria-expanded", "false");
	click(service);
	expect(service).toHaveAttribute("aria-expanded", "true");
	expect(screen.getByText("Cloud setup and migrations")).toBeVisible();
	click(service);
	expect(service).toHaveAttribute("aria-expanded", "false");
});

test("changing the language changes the page and is remembered", () => {
	open("/");
	choose(screen.getByLabelText("Language"), "fr");
	expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Ingénieur logiciel full stack");
	expect(window.localStorage.getItem("lang")).toBe("fr");
});

test("the contact form explains what is missing", () => {
	open("/contact");
	click(screen.getByRole("button", { name: "Send message" }));
	expect(screen.getByText("Enter your name.")).toBeInTheDocument();
	expect(screen.getByText("Enter your email address.")).toBeInTheDocument();
	expect(screen.getByLabelText("Your name")).toHaveFocus();
	type(screen.getByLabelText("Email", { selector: "input" }), "not an email");
	click(screen.getByRole("button", { name: "Send message" }));
	expect(screen.getByText(/Enter a valid email address/)).toBeInTheDocument();
});

test("a game's Notify me link starts the message", () => {
	open("/contact?topic=code-race");
	expect(screen.getByLabelText("Message")).toHaveValue("I’d like to hear about Code Race.");
});

test("code projects can be filtered and searched", () => {
	open("/products");
	const code = within(screen.getByRole("region", { name: "Code you can read" }));
	expect(code.getAllByRole("article")).toHaveLength(7);
	click(code.getByRole("button", { name: "Payments" }));
	expect(code.getAllByRole("article")).toHaveLength(2);
	type(code.getByLabelText("Search projects"), "bank");
	expect(code.getAllByRole("article")).toHaveLength(1);
	type(code.getByLabelText("Search projects"), "zzz");
	expect(code.getByText(/No projects match/)).toBeInTheDocument();
});

test.each([
	["/projects", "/products#code"],
	["/ai-solutions", "/#services"],
	["/products/beezyapply", "/products#beezyapply"],
	["/products/myagentbill", "/products#myagentbill"],
])("the old address %s goes to %s", async (from, to) => {
	open(from);
	await waitFor(() => expect(address).toBe(to));
});

test("an unknown address says the page is not found", () => {
	open("/nothing-here");
	expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Page not found");
});

test("a ring has one closed line for each thread", () => {
	expect(ring(100, 20, 5, 3).match(/M/g)).toHaveLength(3);
	expect(ring(100, 20, 5, 3).match(/Z/g)).toHaveLength(3);
	// With no wave it is a plain circle, starting at the right-hand edge.
	expect(ring(100, 0, 5, 1).startsWith("M100.0 0.0")).toBe(true);
});

test("the rings and the photo share one box, so the rings stay on the head", () => {
	open("/");
	const photo = screen.getByAltText(/black collarless shirt/);
	// eslint-disable-next-line testing-library/no-node-access
	const box = photo.parentElement;
	expect(box).toHaveClass("hero__portrait");
	// eslint-disable-next-line testing-library/no-node-access
	expect(box.querySelectorAll("svg .hero__ring")).toHaveLength(3);
});
