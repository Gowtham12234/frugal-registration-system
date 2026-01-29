const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const country = document.getElementById("country");
const state = document.getElementById("state");
const city = document.getElementById("city");

// Inputs
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

// Errors
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const genderError = document.getElementById("genderError");
const passwordError = document.getElementById("passwordError");
const termsError = document.getElementById("termsError");
const strength = document.getElementById("strength");
const cityError = document.getElementById("cityError");
const formError = document.getElementById("formError");


// Disposable email domains
const blockedDomains = ["tempmail.com", "10minutemail.com", "mailinator.com"];

function validateField(input, errorElement, message) {
  if (!input.value.trim()) {
    errorElement.innerText = message;
    input.classList.add("error-border");
    return false;
  } else {
    errorElement.innerText = "";
    input.classList.remove("error-border");
    return true;
  }
}

function validateEmail() {
  const emailValue = email.value.trim();
  if (!emailValue) {
    emailError.innerText = "Email is required";
    return false;
  }

  const domain = emailValue.split("@")[1];
  if (blockedDomains.includes(domain)) {
    emailError.innerText = "Disposable email not allowed";
    return false;
  }

  emailError.innerText = "";
  return true;
}

function validatePhone() {
  if (!phone.value.trim()) {
    phoneError.innerText = "Phone number is required";
    return false;
  }
  phoneError.innerText = "";
  return true;
}
const locationData = {
  India: {
    "Andhra Pradesh":["Vishakapatanam","Amaravathi","Vijaywada","Tirupathi","Nellore"],
    TamilNadu: ["Chennai", "Coimbatore"],
    Karnataka: ["Bangalore", "Mysore"],
    Telangana: ["Hyderabad","warangal"],

  },
  USA: {
    California: ["Los Angeles", "San Francisco"],
    Texas: ["Dallas", "Austin"],
  },
};
country.addEventListener("change", function () {
  state.innerHTML = "<option value=''>Select State</option>";
  city.innerHTML = "<option value=''>Select City</option>";

  if (this.value) {
    Object.keys(locationData[this.value]).forEach((st) => {
      state.innerHTML += `<option value="${st}">${st}</option>`;
    });
  }

  validateForm();
});
state.addEventListener("change", function () {
  city.innerHTML = "<option value=''>Select City</option>";

  if (this.value) {
    locationData[country.value][this.value].forEach((ct) => {
      city.innerHTML += `<option value="${ct}">${ct}</option>`;
    });
  }

  validateForm();
});

function validateGender() {
  const genders = document.getElementsByName("gender");
  for (let g of genders) {
    if (g.checked) {
      genderError.innerText = "";
      return true;
    }
  }
  genderError.innerText = "Please select gender";
  return false;
}

function checkPasswordStrength() {
  const val = password.value;

  if (!val) {
    strength.innerText = "";
    return false;
  }

  if (val.length < 6) {
    strength.innerText = "Weak";
    strength.style.color = "red";
    return false;
  } else if (/[A-Z]/.test(val) && /[0-9]/.test(val)) {
    strength.innerText = "Strong";
    strength.style.color = "green";
    return true;
  } else {
    strength.innerText = "Medium";
    strength.style.color = "orange";
    return true;
  }
}


function validatePasswords() {
  if (password.value !== confirmPassword.value) {
    passwordError.innerText = "Passwords do not match";
    return false;
  }
  passwordError.innerText = "";
  return true;
}

function validateTerms() {
  if (!terms.checked) {
    termsError.innerText = "You must accept Terms & Conditions";
    return false;
  }
  termsError.innerText = "";
  return true;
}

function validateForm() {
  const valid =
    validateField(firstName, firstNameError, "First name required") &&
    validateField(lastName, lastNameError, "Last name required") &&
    validateEmail() &&
    validatePhone() &&
    validateGender() &&
    validateCity() &&
    checkPasswordStrength() &&
    validatePasswords() &&
    validateTerms();

  submitBtn.disabled = !valid;

  // 🔴 Form-level error message (below submit)
  if (!valid) {
    formError.innerText = "Please fix the highlighted errors before submitting.";
  } else {
    formError.innerText = "";
  }

  return valid;
}


form.addEventListener("submit", function (e) {
  e.preventDefault();

  // 🔴 FORCE validation on submit
  const isValid = validateForm();

  // ❌ If invalid, do NOT show success
  if (!isValid) {
    formError.innerText = "Please fill all required fields before submitting.";
    return;
  }

  // ✅ Clear form-level error
  formError.innerText = "";

  // ✅ Show success message
  const successMsg = document.getElementById("successMessage");
  successMsg.innerText = "Registration Successful!";
  successMsg.style.display = "block";

  // Reset form
  form.reset();

  // Clear UI state
  strength.innerText = "";
  submitBtn.disabled = true;

  // Reset dropdowns
  state.innerHTML = "<option value=''>Select State</option>";
  city.innerHTML = "<option value=''>Select City</option>";
});


form.addEventListener("input", validateForm);
form.addEventListener("change", validateForm);
function validateCity() {
  if (!city.value) {
    cityError.innerText = "Please select city";
    return false;
  }
  cityError.innerText = "";
  return true;
}

password.addEventListener("input", checkPasswordStrength);
