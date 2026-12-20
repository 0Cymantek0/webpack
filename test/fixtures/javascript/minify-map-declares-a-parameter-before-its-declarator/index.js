function main(read) {
	var sum = (function (value) {
		return value.x + value.y;
	})(read("ARG_TOKEN"));
	return [sum, sum];
}
console.log(main(make), main(make));
function make(name) {
	return { x: name.length, y: 2 };
}
