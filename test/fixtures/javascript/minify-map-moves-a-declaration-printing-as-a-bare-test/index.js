function main(value) {
	function named(item) {
		return !!item.name;
	}
	function either(item) {
		return !!(item.a || item.b);
	}
	function flagged(item) {
		return !!(item.flags & 4);
	}
	named(value) && console.log("NAMED_TOKEN");
	either(value) && console.log("EITHER_TOKEN");
	flagged(value) && console.log("FLAG_TOKEN");
	return "DONE_TOKEN";
}
console.log(
	main({ name: "NAME_TOKEN", a: 1 }),
	main({ b: 2 }),
	main({ flags: 4 })
);
