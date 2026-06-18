function generatePassword(length, uppercase, lowercase, numbers, symbols) {
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

  let allowedChars = "";
  let password = "";

  allowedChars += uppercase ? uppercaseChars : "";
  allowedChars += lowercase ? lowercaseChars : "";
  allowedChars += numbers ? numberChars : "";
  allowedChars += symbols ? symbolChars : "";

  if (length <= 0) {
    return "password length must be greater than 0";
  }
  if (allowedChars.length === 0) {
    return "at least one character type must be selected";
  }

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }

  return password;
}

const lengthSlider = document.getElementById("length-slider");
const lengthDisplay = document.getElementById("length-display");
const chkUppercase = document.getElementById("chk-uppercase");
const chkLowercase = document.getElementById("chk-lowercase");
const chkNumbers = document.getElementById("chk-numbers");
const chkSymbols = document.getElementById("chk-symbols");
const passwordOutput = document.getElementById("password-output");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const toast = document.getElementById("toast");

function generate() {
  const length = parseInt(lengthSlider.value, 10);
  const password = generatePassword(
    length,
    chkUppercase.checked,
    chkLowercase.checked,
    chkNumbers.checked,
    chkSymbols.checked
  );
  passwordOutput.value = password;
}

lengthSlider.addEventListener("input", () => {
  lengthDisplay.textContent = lengthSlider.value;
});

generateBtn.addEventListener("click", generate);

document.querySelectorAll(".checkbox-label input").forEach((cb) => {
  cb.addEventListener("change", generate);
});

lengthSlider.addEventListener("change", generate);

copyBtn.addEventListener("click", async () => {
  if (!passwordOutput.value) return;
  try {
    await navigator.clipboard.writeText(passwordOutput.value);
    copyBtn.classList.add("copied");
    toast.classList.add("show");
    setTimeout(() => {
      copyBtn.classList.remove("copied");
      toast.classList.remove("show");
    }, 1500);
  } catch {
    passwordOutput.select();
    document.execCommand("copy");
  }
});

generate();
