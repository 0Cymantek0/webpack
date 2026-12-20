function main() {
	function greet(name) {
		var message =
			arguments.length > 1 && arguments[1] !== void 0
				? arguments[1]
				: "DEFAULT_TOKEN";
		return name + ": " + message;
	}
	console.log(greet("Ada", "HELLO_TOKEN"), greet("Grace"));
}
main();
