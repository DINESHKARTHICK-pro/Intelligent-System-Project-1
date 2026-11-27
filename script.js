const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
    }
  });
}

const form = document.querySelector("#join-form");
const formMessage = document.querySelector("#form-message");
if (form && formMessage) {
  const fields = {
    name: document.querySelector("#full-name"),
    email: document.querySelector("#email"),
    department: document.querySelector("#department"),
    year: document.querySelector("#year"),
  };

  const errorMessages = {
    name: "Please enter your name (at least 2 characters).",
    email: "Please enter a valid email address.",
    department: "Please choose your department.",
    year: "Please choose your year of study.",
  };

  function showFieldError(name, message) {
    const field = fields[name];
    document.querySelector(`#${name}-error`).textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
  }

  function isValid(name) {
    const field = fields[name];
    if (name === "name") return field.value.trim().length >= 2;
    if (name === "email") return field.validity.valid && field.value.trim() !== "";
    return field.value !== "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";

    let firstInvalidField = null;
    Object.keys(fields).forEach((name) => {
      const valid = isValid(name);
      showFieldError(name, valid ? "" : errorMessages[name]);
      if (!valid && !firstInvalidField) firstInvalidField = fields[name];
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    formMessage.textContent = "Your details look good! This demo doesn’t send registrations yet.";
    Object.keys(fields).forEach((name) => showFieldError(name, ""));
  });

  Object.keys(fields).forEach((name) => {
    fields[name].addEventListener("input", () => {
      if (isValid(name)) showFieldError(name, "");
    });
    fields[name].addEventListener("change", () => {
      if (isValid(name)) showFieldError(name, "");
    });
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();
