function main() {
	const total = (limit) => {
		let sum = limit;
		for (let i = 0; i < 3; i++) {
			sum += i;
			sum += i;
		}
		return "MOVED_TOKEN" + sum;
	};
	console.log("INDEX_TOKEN", total(1));
}
main();
