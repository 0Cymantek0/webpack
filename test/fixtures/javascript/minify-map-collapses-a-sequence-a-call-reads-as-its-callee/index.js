function main(item) {
	var read;
	read = (0, item.foo);
	return read("CALL_TOKEN");
}
console.log(main({ foo: String }), main({ foo: Number }));
