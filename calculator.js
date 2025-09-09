let results = [];

document.write("<table>");
document.write(
  "<tr><th>Number 1</th><th>Operator</th><th>Number 2</th><th>Result</th></tr>"
);

while (true) {
  let x = prompt("Enter the first number (x):");
  if (x === null) break;

  let y = prompt("Enter the second number (y):");
  if (y === null) break;

  let operator = prompt("Enter an operator (+, -, *, /, %):");
  if (operator === null) break;

  let result;

  if (isNaN(x) || isNaN(y)) {
    result = "Error: Non-numeric input";
    document.write(
      "<tr><td>" +
        x +
        "</td><td>" +
        operator +
        "</td><td>" +
        y +
        "</td><td class='error'>" +
        result +
        "</td></tr>"
    );
    continue;
  }

  x = Number(x);
  y = Number(y);

  if (operator === "+") {
    result = x + y;
  } else if (operator === "-") {
    result = x - y;
  } else if (operator === "*") {
    result = x * y;
  } else if (operator === "/") {
    result = y !== 0 ? x / y : "Error: Division by zero";
  } else if (operator === "%") {
    result = y !== 0 ? x % y : "Error: Division by zero";
  } else {
    result = "Error: Invalid operator";
  }

  if (typeof result === "number") {
    results.push(result);
  }

  document.write(
    "<tr><td>" +
      x +
      "</td><td>" +
      operator +
      "</td><td>" +
      y +
      "</td><td>" +
      result +
      "</td></tr>"
  );
}

document.write("</table>");

if (results.length > 0) {
  let total = results.reduce((a, b) => a + b, 0);
  let min = Math.min(...results);
  let max = Math.max(...results);
  let avg = total / results.length;

  document.write("<h2>Summary of Valid Results</h2>");
  document.write("<table>");
  document.write(
    "<tr><th>Minimum</th><th>Maximum</th><th>Average</th><th>Total</th></tr>"
  );
  document.write(
    "<tr><td>" +
      min +
      "</td><td>" +
      max +
      "</td><td>" +
      avg.toFixed(2) +
      "</td><td>" +
      total +
      "</td></tr>"
  );
  document.write("</table>");
} else {
  document.write("<p>No valid calculations were performed.</p>");
}
