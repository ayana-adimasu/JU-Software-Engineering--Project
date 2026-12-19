/* Home page script (Ayana): shows the latest approved opportunities. */
(function () {
  "use strict";

  var LATEST_COUNT = 3;

  function formatDeadline(dateText) {
    var date = new Date(dateText);
    if (isNaN(date.getTime())) {
      return dateText;
    }
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function createCard(opportunity) {
    var card = document.createElement("article");
    card.className = "card opportunity-card";

    var badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = opportunity.category;

    var title = document.createElement("h3");
    title.textContent = opportunity.title;

    var organization = document.createElement("p");
    organization.textContent = opportunity.organization;

    var deadline = document.createElement("p");
    deadline.className = "opportunity-deadline";
    deadline.textContent = "Deadline: " + formatDeadline(opportunity.deadline);

    var link = document.createElement("a");
    link.className = "button button-secondary";
    link.href = "details.html?id=" + encodeURIComponent(opportunity.id);
    link.textContent = "View details";

    card.appendChild(badge);
    card.appendChild(title);
    card.appendChild(organization);
    card.appendChild(deadline);
    card.appendChild(link);

    return card;
  }

  function showLatestOpportunities() {
    var container = document.getElementById("latest-list");
    if (!container) {
      return;
    }

    var approved = getOpportunities().filter(function (opportunity) {
      return opportunity.status === "approved";
    });

    // Newest first: the highest id was added most recently.
    approved.sort(function (a, b) {
      return Number(b.id) - Number(a.id);
    });

    var latest = approved.slice(0, LATEST_COUNT);

    container.innerHTML = "";

    if (latest.length === 0) {
      var message = document.createElement("p");
      message.textContent = "No opportunities are available right now. Please check back soon.";
      container.appendChild(message);
      return;
    }

    latest.forEach(function (opportunity) {
      container.appendChild(createCard(opportunity));
    });
  }

  document.addEventListener("DOMContentLoaded", showLatestOpportunities);
})();