const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const firstNameInput = document.getElementById("firstNameInput");
  const lastNameInput = document.getElementById("lastNameInput");
  const fullname = [firstNameInput?.value.trim(), lastNameInput?.value.trim()]
    .filter(Boolean)
    .join(" ");
  const emailInput = document.getElementById("email");
  const email = emailInput ? emailInput.value.trim() : "";
  const password = document.getElementById("passwordInput").value;
  const confirmPassword = document.getElementById("confirmPasswordInput").value;

  const message = document.getElementById("message");

  if (password.length < 8) {
    message.textContent = "Password must be at least 8 characters.";
    message.className = "text-danger";
    return;
  }

  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match.";
    message.className = "text-danger";
    return;
  }

  message.textContent = "Account details validated successfully!";
  message.className = "text-success";

  console.log({
    fullname: fullname,
    email: email,
  });

  signupForm.reset();
});
