function main() {
	console.log("INDEX_TOKEN", run("DEFUN_TOKEN"));
	function run(value) {
		try {
			return value.toUpperCase();
		} finally {
			track("STEP_TOKEN");
		}
	}
}
function track(name) {
	return name.length;
}
main();
