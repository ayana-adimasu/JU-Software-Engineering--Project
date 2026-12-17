/* Shared responsive navbar and footer. Load after data.js on every page. */
(function () {
  "use strict";

  function currentPage() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function renderLayout() {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    const user = typeof window.getCurrentUser === "function" ? window.getCurrentUser() : null;
    const page = currentPage();

    if (header) {
      const links = [
        ["index.html", "Home"],
        ["about.html", "About"],
        ["opportunities.html", "Opportunities"]
      ];
      if (user && user.role === "student") links.push(["saved.html", "Saved"]);
      if (user && (user.role === "provider" || user.role === "admin")) links.push(["submit.html", "Submit"]);
      if (user && user.role === "admin") links.push(["admin.html", "Admin"]);

      const accountLink = user
        ? '<a href="#" id="logout-link">Log out (' + escapeHtml(user.fullName || user.email) + ')</a>'
        : '<a href="login.html"' + (page === "login.html" ? ' aria-current="page"' : '') + '>Login / Register</a>';

      header.innerHTML =
        '<header class="site-header"><div class="container nav-wrap">' +
          '<a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">JU</span><span>Opportunity Hub</span></a>' +
          '<button class="nav-toggle button-secondary" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>' +
          '<nav class="site-nav" id="primary-nav" aria-label="Main navigation">' +
            links.map(function (item) {
              return '<a href="' + item[0] + '"' + (page === item[0] ? ' aria-current="page"' : '') + '>' + item[1] + '</a>';
            }).join("") + accountLink +
          '</nav></div></header>';

      const toggle = header.querySelector(".nav-toggle");
      const nav = header.querySelector(".site-nav");
      toggle.addEventListener("click", function () {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        nav.classList.toggle("is-open", !expanded);
      });

      const logout = document.getElementById("logout-link");
      if (logout) {
        logout.addEventListener("click", function (event) {
          event.preventDefault();
          localStorage.removeItem("currentUser");
          window.location.href = "index.html";
        });
      }
    }

    if (footer) {
      footer.innerHTML =
        '<footer class="site-footer"><div class="container footer-wrap">' +
         '<p>&copy; ' + new Date().getFullYear() + ' JU Opportunity Hub</p>' +
          '<p>Opportunities for Jimma University students.</p>' +
        '</div></footer>';
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character];
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderLayout);
  } else {
    renderLayout();
  }
})();
