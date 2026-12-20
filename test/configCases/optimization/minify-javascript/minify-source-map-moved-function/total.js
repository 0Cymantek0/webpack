export function total(limit) {
	let sum = 0;
	for (let i = 0; i < limit; i++) sum += i;
	return "ANCHOR_TOTAL" + sum;
}
