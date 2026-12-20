function main() {
	const message = wrap(read("COLLAPSED_TOKEN"));
	console.log(message);
}
function wrap(value) {
	return "[" + value + "]";
}
function read(name) {
	return name.toUpperCase();
}
main();
