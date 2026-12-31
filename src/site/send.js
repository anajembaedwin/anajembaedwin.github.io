// Sends a message to Edwin's inbox. Used by the contact form and by the
// "Get notified" form on the Products page.
import INFO from "../data/user";

// Web3Forms access key. It is made to be public in website code.
// Put it in .env.local as REACT_APP_WEB3FORMS_KEY before building.
// Without it, the visitor's own email app opens with the message filled in.
const ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (text) => EMAIL_PATTERN.test(text.trim());

// Returns "sent", "error", or "mailto" (the email app was opened instead).
export const sendMessage = async ({ subject, name, email, message, ...extra }) => {
	if (!ACCESS_KEY) {
		const body = [message, name, email].filter(Boolean).join("\n\n");
		window.location.href = `mailto:${INFO.main.email}?subject=${encodeURIComponent(
			subject
		)}&body=${encodeURIComponent(body)}`;
		return "mailto";
	}
	try {
		const response = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
			body: JSON.stringify({
				access_key: ACCESS_KEY,
				subject,
				from_name: name || email,
				name,
				email,
				message,
				...extra,
			}),
		});
		const result = await response.json();
		return result.success ? "sent" : "error";
	} catch (error) {
		return "error";
	}
};
