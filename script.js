(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var thanks = document.getElementById("form-thanks");
  var nameSpan = document.getElementById("success-name");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.querySelector('[name="name"]').value.trim();
    var email = form.querySelector('[name="email"]').value.trim();
    var message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      return;
    }

    nameSpan.textContent = name;
    thanks.style.display = "block";
    form.reset();
  });
})();
