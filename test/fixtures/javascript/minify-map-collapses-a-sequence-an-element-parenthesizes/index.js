function track(value) {
	console.log(value);
	return value;
}
function element(x) {
	x = (track("STEP_TOKEN"), "KEPT_TOKEN");
	return [x];
}
console.log(element(1), element(2));
