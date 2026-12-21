"use strict";

/** @import { Compilation, Compiler } from "webpack" */

module.exports = {
	afterStepWritten: /** @type {(compilers: Compiler[]) => void} */ (
		(compilers) => {
			const [{ hooks, watching, webpack }] = compilers;
			if (!watching) throw new Error("The compiler is not watching");
			/** @type {Compilation[]} */
			const emitted = [];
			hooks.afterEmit.tap("Test", (compilation) => {
				emitted.push(compilation);
				const [first] = emitted;
				if (emitted.length === 2 && compilation.hash !== first.hash) {
					compilation.errors.push(
						new webpack.WebpackError(
							`invalidate() built ${first.hash} (errors: ${first.errors.length}), the watcher built ${compilation.hash}`
						)
					);
				}
			});
			watching.invalidate();
		}
	)
};
