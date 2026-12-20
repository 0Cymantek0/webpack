function main(item) {
	var read = item.foo;
	return read("CALL_TOKEN");
}
console.log(main({ foo: String }), main({ foo: Number }));
