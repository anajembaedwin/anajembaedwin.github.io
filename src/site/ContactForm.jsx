import React, { useState } from "react";

import INFO from "../data/user";
import { useI18n, fmt, fmtText } from "../i18n";
import { isEmail, sendMessage } from "./send";

// One labelled box, with its error message underneath when there is one.
const Field = ({ id, label, error, children }) => (
	<div className="field">
		<label htmlFor={id}>{label}</label>
		{React.cloneElement(children, {
			id,
			"aria-invalid": error ? "true" : undefined,
			"aria-describedby": error ? `${id}-error` : undefined,
		})}
		{error && (
			<div className="field__error" id={`${id}-error`}>
				{error}
			</div>
		)}
	</div>
);

const ContactForm = ({ defaultTypeIndex = 0, defaultMessage = "" }) => {
	const { lang, ui } = useI18n();
	const f = ui.form;
	const empty = { name: "", email: "", typeIndex: defaultTypeIndex, message: defaultMessage, botcheck: "" };
	const [values, setValues] = useState(empty);
	const [errors, setErrors] = useState({});
	const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error

	const update = (field) => (event) => {
		setValues({ ...values, [field]: event.target.value });
		if (errors[field]) setErrors({ ...errors, [field]: undefined });
	};

	const findErrors = () => {
		const found = {};
		if (!values.name.trim()) found.name = f.errName;
		if (!values.email.trim()) found.email = f.errEmail;
		else if (!isEmail(values.email)) found.email = f.errEmailInvalid;
		if (!values.message.trim()) found.message = f.errMessage;
		return found;
	};

	const submit = async (event) => {
		event.preventDefault();
		const found = findErrors();
		setErrors(found);
		const firstWrong = Object.keys(found)[0];
		if (firstWrong) {
			document.getElementById(`cf-${firstWrong}`).focus();
			return;
		}
		const type = f.types[values.typeIndex] || f.types[0];
		const name = values.name.trim();
		setStatus("sending");
		setStatus(
			await sendMessage({
				subject: fmtText(f.subject, { type, name }),
				name,
				email: values.email.trim(),
				message: values.message.trim(),
				collaboration_type: type,
				language: lang,
				botcheck: values.botcheck,
			})
		);
	};

	if (status === "sent") {
		return (
			<div className="form-result" role="status">
				<p className="form-result__title">{f.sentTitle}</p>
				<p>{fmtText(f.sentBody, { name: values.name.trim(), email: values.email.trim() })}</p>
				<button
					type="button"
					className="btn btn--line"
					onClick={() => {
						setValues(empty);
						setStatus("idle");
					}}
				>
					{f.another}
				</button>
			</div>
		);
	}

	return (
		<form className="form" onSubmit={submit} noValidate>
			<div className="form__pair">
				<Field id="cf-name" label={f.name} error={errors.name}>
					<input type="text" autoComplete="name" value={values.name} onChange={update("name")} />
				</Field>
				<Field id="cf-email" label={f.email} error={errors.email}>
					<input type="email" autoComplete="email" value={values.email} onChange={update("email")} />
				</Field>
			</div>
			<Field id="cf-type" label={f.type}>
				<select
					value={values.typeIndex}
					onChange={(event) => setValues({ ...values, typeIndex: Number(event.target.value) })}
				>
					{f.types.map((type, i) => (
						<option key={type} value={i}>
							{type}
						</option>
					))}
				</select>
			</Field>
			<Field id="cf-message" label={f.message} error={errors.message}>
				<textarea rows="4" value={values.message} onChange={update("message")} />
			</Field>

			{/* People never see this box. Bots tick it, and their message is dropped. */}
			<input
				type="checkbox"
				name="botcheck"
				className="form__trap"
				tabIndex="-1"
				autoComplete="off"
				aria-hidden="true"
				checked={values.botcheck === "on"}
				onChange={(event) => setValues({ ...values, botcheck: event.target.checked ? "on" : "" })}
			/>

			<button className="btn btn--dark" type="submit" disabled={status === "sending"}>
				{status === "sending" ? f.sending : f.send}
			</button>

			<div className="form__note" role="status">
				{status === "mailto" && fmtText(f.mailtoNote, { email: INFO.main.email })}
				{status === "error" &&
					fmt(f.failed, { email: <a href={`mailto:${INFO.main.email}`}>{INFO.main.email}</a> })}
			</div>
		</form>
	);
};

export default ContactForm;
