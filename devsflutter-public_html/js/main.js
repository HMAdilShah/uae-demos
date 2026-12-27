(function () {
  var menuBtn = document.querySelector("[data-menu]");
  var nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  var form = document.getElementById("enquiry");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var service = document.getElementById("service").value;
    var message = document.getElementById("message").value.trim();
    var text =
      "Hi Devs Flutter, I would like to discuss a Flutter project.\n" +
      "Name: " + name +
      "\nEmail: " + email +
      (phone ? "\nPhone: " + phone : "") +
      "\nService: " + service +
      (message ? "\nDetails: " + message : "");
    window.open("https://wa.me/923204878519?text=" + encodeURIComponent(text), "_blank");
  });
})();
