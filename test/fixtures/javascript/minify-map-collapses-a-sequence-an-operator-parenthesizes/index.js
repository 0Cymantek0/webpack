function use(value) {
	console.log(value);
	return value;
}
function main(helper) {
	var x = (0, typeof helper);
	return use(x + "KEPT_TOKEN");
}
console.log(main({}), use("AGAIN_TOKEN"));
