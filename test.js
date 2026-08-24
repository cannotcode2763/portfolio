function fact(n) {
	let x = 1;
	
	for (let i = 1; i < n; i++) {
		x = x * i;
	}
	
	return x;
}

function array() {
	let factorial = fact(Math.floor(Math.random() * 20));
	return factorial;
}

function car() {
	let x = Math.floor(Math.random() * 3);
	let car = ["Red car!", "Blue car!", "Green car!"];
	
	return car[x];	
}
