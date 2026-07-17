// Signup form validation and submission handling

const form = document.getElementById("signup-form");
const feedback = document.getElementById("form-feedback");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const dob = document.getElementById("dob");
const terms = document.getElementById("terms");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
const DOB_REGEX = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/(19|20)\d{2}$/;

function setFieldState(input, errorId, isValid, message) {
  const field = input.closest(".field") || input.closest("fieldset");
  const errorEl = document.getElementById(errorId);

  if (isValid) {
    field.classList.remove("invalid");
    field.classList.add("valid");
    errorEl.textContent = "";
  } else {
    field.classList.remove("valid");
    field.classList.add("invalid");
    errorEl.textContent = message;
  }
  return isValid;
}

function validateFullName() {
  const value = fullName.value.trim();
  return setFieldState(
    fullName,
    "fullName-error",
    value.length >= 2,
    value.length === 0 ? "Full name is required." : "Please enter at least 2 characters."
  );
}

function validateEmail() {
  const value = email.value.trim();
  return setFieldState(
    email,
    "email-error",
    EMAIL_REGEX.test(value),
    value.length === 0 ? "Email is required." : "Please enter a valid email address."
  );
}

function validatePassword() {
  const value = password.value;
  const isValid = PASSWORD_REGEX.test(value);
  const message =
    value.length === 0
      ? "Password is required."
      : "Password must be at least 8 characters and include uppercase, lowercase, and a number.";
  const result = setFieldState(password, "password-error", isValid, message);
  // Re-check confirm password whenever password changes
  if (confirmPassword.value.length > 0) {
    validateConfirmPassword();
  }
  return result;
}

function validateConfirmPassword() {
  const value = confirmPassword.value;
  return setFieldState(
    confirmPassword,
    "confirmPassword-error",
    value.length > 0 && value === password.value,
    value.length === 0 ? "Please confirm your password." : "Passwords do not match."
  );
}

function validateDob() {
  const value = dob.value.trim();
  let isValid = DOB_REGEX.test(value);
  let message = value.length === 0 ? "Date of birth is required." : "Use the format MM/DD/YYYY.";

  if (isValid) {
    const [month, day, year] = value.split("/").map(Number);
    const enteredDate = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - enteredDate.getFullYear();
    const hasHadBirthdayThisYear =
      today.getMonth() > enteredDate.getMonth() ||
      (today.getMonth() === enteredDate.getMonth() && today.getDate() >= enteredDate.getDate());
    if (!hasHadBirthdayThisYear) age -= 1;

    if (enteredDate > today) {
      isValid = false;
      message = "Date of birth cannot be in the future.";
    } else if (age < 13) {
      isValid = false;
      message = "You must be at least 13 years old to sign up.";
    }
  }

  return setFieldState(dob, "dob-error", isValid, message);
}

function validateRole() {
  const checked = document.querySelector('input[name="role"]:checked');
  const errorEl = document.getElementById("role-error");
  if (checked) {
    errorEl.textContent = "";
    return true;
  }
  errorEl.textContent = "Please select whether you are a student or an employee.";
  return false;
}

function validateTerms() {
  const errorEl = document.getElementById("terms-error");
  if (terms.checked) {
    errorEl.textContent = "";
    return true;
  }
  errorEl.textContent = "You must agree to the Terms and conditions to continue.";
  return false;
}

// Live validation as the user types/interacts
fullName.addEventListener("blur", validateFullName);
email.addEventListener("blur", validateEmail);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);
dob.addEventListener("blur", validateDob);
document.querySelectorAll('input[name="role"]').forEach((radio) => {
  radio.addEventListener("change", validateRole);
});
terms.addEventListener("change", validateTerms);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const validations = [
    validateFullName(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword(),
    validateDob(),
    validateRole(),
    validateTerms(),
  ];

  const allValid = validations.every(Boolean);

  if (allValid) {
    feedback.textContent = "Account created successfully! Welcome aboard.";
    feedback.classList.remove("error");
    feedback.classList.add("success");
    form.reset();
    document.querySelectorAll(".field").forEach((f) => f.classList.remove("valid", "invalid"));
    fullName.focus();
  } else {
    feedback.textContent = "Please fix the highlighted errors before submitting.";
    feedback.classList.remove("success");
    feedback.classList.add("error");
    const firstInvalid = form.querySelector(".invalid input, .invalid");
    if (firstInvalid) {
      const input = firstInvalid.matches("input") ? firstInvalid : firstInvalid.querySelector("input");
      if (input) input.focus();
    }
  }
});
