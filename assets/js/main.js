// Small JS for UI interactions and form validation
document.addEventListener("DOMContentLoaded", function () {
  // Inject shared footer partial if the include container exists
  const footerContainer = document.getElementById("footer-include");

  function initAfterFooter() {
    // set year in footers
    const y = new Date().getFullYear();
    ["year", "year-about", "year-services", "year-portfolio", "year-contact", "year-footer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = y;
    });

    // mobile nav toggle
    const navToggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");
    if (navToggle && nav) {
      navToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
      });
    }

    // basic contact form validation and submission simulation
    const form = document.getElementById("contactForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        const msgEl = document.getElementById("formMsg");

        function show(text, ok) {
          if (msgEl) msgEl.textContent = text;
          if (msgEl) msgEl.style.color = ok ? "green" : "#c0392b";
        }

        if (name.length < 2) {
          show("Please enter your name.", false);
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          show("Please enter a valid email.", false);
          return;
        }
        if (message.length < 10) {
          show("Message must be at least 10 characters.", false);
          return;
        }

        // simulate submission
        show("Sending message...", true);
        setTimeout(() => {
          show("Thanks — your message has been sent!", true);
          form.reset();
        }, 900);
      });
    }
  }

  if (footerContainer) {
    fetch('assets/partials/footer.html')
      .then(res => res.text())
      .then(html => {
        footerContainer.innerHTML = html;
      })
      .catch(() => {})
      .finally(() => initAfterFooter());
  } else {
    initAfterFooter();
  }
});
