var store = { token: "STORE_TOKEN" };
function main(skip) {
	console.log(
		(function (value) {
			return value;
		})((skip, store.token))
	);
}
main(1);
