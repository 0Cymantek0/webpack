function main() {
	const always = true ? (track("STEP_TOKEN"), "KEPT_TOKEN") : "OTHER_TOKEN";
	console.log(always);
}
function track(name) {
	return name.length;
}
main();
