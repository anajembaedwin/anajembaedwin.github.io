// Checks the message sender without sending anything real.
const load = (key) => {
	jest.resetModules();
	process.env.REACT_APP_WEB3FORMS_KEY = key;
	return require("./send");
};

const note = { subject: "Hello", name: "Ada", email: "ada@example.com", message: "Hi" };

afterEach(() => {
	delete process.env.REACT_APP_WEB3FORMS_KEY;
	delete global.fetch;
});

test("sends the message and reports success", async () => {
	global.fetch = jest.fn().mockResolvedValue({ json: async () => ({ success: true }) });
	expect(await load("test-key").sendMessage(note)).toBe("sent");
	expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toMatchObject({ ...note, access_key: "test-key" });
});

test("reports an error when the service refuses or can't be reached", async () => {
	global.fetch = jest.fn().mockResolvedValue({ json: async () => ({ success: false }) });
	expect(await load("test-key").sendMessage(note)).toBe("error");
	global.fetch = jest.fn().mockRejectedValue(new Error("offline"));
	expect(await load("test-key").sendMessage(note)).toBe("error");
});

test("knows a real email address from a wrong one", () => {
	const { isEmail } = load("test-key");
	expect(isEmail(" ada@example.com ")).toBe(true);
	expect(isEmail("ada@example")).toBe(false);
	expect(isEmail("ada")).toBe(false);
});
