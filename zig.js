function convert(s, numRows) {

  if (numRows === 1 || s.length <= numRows) {
    return s;
  }

  
  var rows = [];
  for (var r = 0; r < numRows; r++) {
    rows.push("");
  }

  var currentRow = 0;
  var goingDown = false; // We flip this to true on the very first step down.

  for (var i = 0; i < s.length; i++) {
    rows[currentRow] += s[i];

    // Flip direction at the top or bottom row.
    if (currentRow === 0 || currentRow === numRows - 1) {
      goingDown = !goingDown;
    }

    currentRow += goingDown ? 1 : -1;
  }

  return rows.join("");
}


function runTest(s, numRows, expected) {
  var result = convert(s, numRows);
  var pass = result === expected;
  console.log(
    (pass ? "PASS" : "FAIL") +
    " | input: \"" + s + "\", numRows: " + numRows +
    " | expected: \"" + expected + "\", got: \"" + result + "\""
  );
}
runTest("PAYPALISHIRING", 3, "PAHNAPLSIIGYIR");

runTest("PAYPALISHIRING", 4, "PINALSIGYAHRPI");
runTest("HELLO", 1, "HELLO");

runTest("AB", 5, "AB");

runTest("A", 1, "A");

module.exports = { convert: convert };