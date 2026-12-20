function main() {
	let step;
	const kept = (step = track("STEP_TOKEN"), "KEPT_TOKEN");
	return kept;
}
function track(name) {
	return name.length;
}
console.log(main());
