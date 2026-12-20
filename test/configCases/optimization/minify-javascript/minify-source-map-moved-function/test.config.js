"use strict";

const fs = require("fs");
const path = require("path");
// eslint-disable-next-line import-x/no-extraneous-dependencies -- transitive via webpack-sources, used only to verify the emitted map
const { SourceMapConsumer } = require("source-map");

module.exports = {
	afterExecute(options) {
		const dir = options.output.path;
		const code = fs.readFileSync(path.join(dir, "bundle0.js"), "utf8");
		const map = JSON.parse(
			fs.readFileSync(path.join(dir, "bundle0.js.map"), "utf8")
		);
		expect(code).toContain("ANCHOR_TOTAL");
		const consumer = new SourceMapConsumer(map);
		const sourceOf = (name) =>
			consumer.sources.find((source) => source.endsWith(name));
		const original = (literal) => {
			const at = code.indexOf(literal);
			return consumer.originalPositionFor({
				line: code.slice(0, at).split("\n").length,
				column: at - (code.lastIndexOf("\n", at) + 1)
			});
		};
		const helper = sourceOf("total.js");
		expect(helper).toBeDefined();
		const written = fs.readFileSync(path.join(__dirname, "total.js"), "utf8");
		const moved = original('"ANCHOR_TOTAL"');
		expect({
			source: moved.source,
			line: moved.line,
			column: moved.column
		}).toEqual({
			source: helper,
			line: 4,
			column: written.split("\n", 4)[3].indexOf('"ANCHOR_TOTAL"')
		});
		expect(original('"ANCHOR_INDEX"')).toMatchObject({
			source: sourceOf("index.js"),
			line: 3
		});
	}
};
