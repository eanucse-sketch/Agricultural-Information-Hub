//form validation
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("formAlert");

  if (!form || !alertBox) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    alertBox.className = "alert alert-success mt-3";
    alertBox.textContent = "Thank you! Your inquiry has been received";
    form.reset();
    form.classList.remove("was-validated");
  });
});
