/* --- RANDOM CODES --- */

// NOTE: submit button is initially disabled upon loading of this page.
var code = "";
var getCode = "";
var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$";

function generateCode() {
  code = "";
  for (var i = 0; i < 8; i++) {
    var char = Math.floor(Math.random() * str.length);
    code += str.charAt(char);
  }
  return code;
}

document.getElementById("codes").innerHTML = generateCode();

function disableButton(btnvalue) {
  var submitButton = document.getElementById("submit");
  submitButton.disabled = btnvalue;

  if (btnvalue === true) {
    submitButton.style.backgroundColor = "rgba(73, 119, 209, 0.3)";
    submitButton.style.color = "rgba(255, 255, 255, 0.5)";
  } else {
    submitButton.style.backgroundColor = "rgba(73, 119, 209, 1)";
    submitButton.style.color = "rgba(255, 255, 255, 1)";
  }
}

var codebox = document.getElementById("codeentered");
codebox.addEventListener("input", evaluateCode);

function evaluateCode() {
  getCode = document.getElementById("codeentered").value;
  var charset1 = getCode.trim();
  var charset2 = code.trim();

  if (charset1.length === charset2.length && charset1 === charset2) {
    disableButton(false);
  }
}

