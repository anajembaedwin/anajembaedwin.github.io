import React, { useState } from "react";

import INFO from "../data/user";
import { useI18n, fmtText } from "../i18n";
import { isEmail, sendMessage } from "./send";

// Asks for an email address so Edwin can write when a product opens.
const NotifyForm = ({ product }) => {
	const { lang, ui } = useI18n();
	const t = ui.notify;
	const [email, setEmail] = useState("");
	const [error, setError] = useState("");
	const [status, setStatus] = useState("idle");

	const submit = async (event) => {
		event.preventDefault();
		if (!isEmail(email)) {
			setError(ui.form.errEmailInvalid);
			return;
		}
		setStatus("sending");
		setStatus(
			await sendMessage({
				subject: fmtText(t.subject, { name: product.name }),
				name: "",
				email: email.trim(),
				message: fmtText(t.message, { name: product.name }),
				language: lang,
			})
		);
	};

	if (status === "sent") {
		return (
			<p className="notify__done" role="status">
				{t.done}
			</p>
		);
	}

	const id = `notify-${product.slug}`;
	return (
		<form className="notify" onSubmit={submit} noValidate>
			<div className="notify__row">
				<div className="field">
					<label htmlFor={id}>{t.label}</label>
					<input
						id={id}
						type="email"
						autoComplete="email"
						value={email}
						aria-invalid={error ? "true" : undefined}
						aria-describedby={`${id}-note`}
						onChange={(event) => {
							setEmail(event.target.value);
							setError("");
						}}
					/>
				</div>
				<button type="submit" className="btn btn--hot" disabled={status === "sending"}>
					{status === "sending" ? ui.form.sending : t.button}
				</button>
			</div>
			<p className="notify__note" id={`${id}-note`} role="status">
				{error}
				{status === "mailto" && fmtText(ui.form.mailtoNote, { email: INFO.main.email })}
				{status === "error" && fmtText(ui.form.failed, { email: INFO.main.email })}
			</p>
		</form>
	);
};

export default NotifyForm;
