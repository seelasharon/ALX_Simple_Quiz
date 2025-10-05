// Arithmetic operation functions
function add(number1, number2) {
	return number1 + number2;
}

function subtract(number1, number2) {
	return number1 - number2;
}

function multiply(number1, number2) {
	return number1 * number2;
}

function divide(number1, number2) {
	// Handle division by zero by returning a string message
	if (number2 === 0) return 'Error: Division by zero';
	return number1 / number2;
}

// Helper to read inputs and return numbers with defaults
function readInputs() {
	var n1 = parseFloat(document.getElementById('number1').value);
	var n2 = parseFloat(document.getElementById('number2').value);
	if (isNaN(n1)) n1 = 0;
	if (isNaN(n2)) n2 = 0;
	return [n1, n2];
}

// Helper to write result
function writeResult(value) {
	var el = document.getElementById('calculation-result');
	if (!el) return;
	el.textContent = value;
}

// Attach event listeners to buttons when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
	var addBtn = document.getElementById('add');
	var subBtn = document.getElementById('subtract');
	var mulBtn = document.getElementById('multiply');
	var divBtn = document.getElementById('divide');

	if (addBtn) {
		addBtn.addEventListener('click', function () {
			var vals = readInputs();
			var result = add(vals[0], vals[1]);
			writeResult(result);
		});
	}

	if (subBtn) {
		subBtn.addEventListener('click', function () {
			var vals = readInputs();
			var result = subtract(vals[0], vals[1]);
			writeResult(result);
		});
	}

	if (mulBtn) {
		mulBtn.addEventListener('click', function () {
			var vals = readInputs();
			var result = multiply(vals[0], vals[1]);
			writeResult(result);
		});
	}

	if (divBtn) {
		divBtn.addEventListener('click', function () {
			var vals = readInputs();
			var result = divide(vals[0], vals[1]);
			writeResult(result);
		});
	}
});
