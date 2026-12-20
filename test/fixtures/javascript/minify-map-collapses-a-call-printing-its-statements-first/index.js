function main() {
	function next() {
		console.log("STEP_TOKEN");
		return "KEPT_TOKEN";
	}
	var item = next();
	return [item];
}
console.log(main());
