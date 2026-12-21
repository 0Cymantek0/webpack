it("should build the file that was written before invalidate()", () => {
	if (WATCH_STEP === "0") {
		expect(() => require("./gen.json")).toThrow(/Cannot find module/);
	} else {
		expect(require("./gen.json").value).toBe(WATCH_STEP === "2" ? "v2" : "v1");
	}
});
