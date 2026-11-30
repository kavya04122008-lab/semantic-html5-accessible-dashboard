(() => {
  "use strict";

  // Mobile navigation: keep the control's accessible state in sync with visibility.
  const menuButton = document.querySelector(".menu-toggle");
  const primaryNavigation = document.querySelector("#primary-navigation");

  if (menuButton && primaryNavigation) {
    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      primaryNavigation.classList.toggle("is-open", !isExpanded);
    });
  }

  // Dialog helpers use the native <dialog> element for keyboard and focus behaviour.
  const reportDialog = document.querySelector("#report-dialog");
  const helpDialog = document.querySelector("#help-dialog");
  const reportTrigger = document.querySelector("#open-report-dialog");
  const helpTrigger = document.querySelector("#open-help-dialog");

  if (reportDialog && reportTrigger) {
    reportTrigger.addEventListener("click", () => reportDialog.showModal());
  }
  if (helpDialog && helpTrigger) {
    helpTrigger.addEventListener("click", () => helpDialog.showModal());
  }

  // Close a native dialog when the user clicks its backdrop.
  [reportDialog, helpDialog].filter(Boolean).forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  // Demonstration-only form feedback; no backend request is made.
  const reportForm = document.querySelector("#report-form");
  const reportMessage = document.querySelector("#report-message");
  if (reportForm && reportMessage) {
    reportForm.addEventListener("submit", (event) => {
      const submitter = event.submitter;
      if (submitter && submitter.value === "cancel") return;
      if (!reportForm.reportValidity()) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      reportDialog.close();
      reportMessage.textContent = "Report details validated. Connect a backend to save the report.";
      reportForm.reset();
    });
  }

  const settingsForm = document.querySelector("#settings-form");
  const settingsMessage = document.querySelector("#settings-message");
  if (settingsForm && settingsMessage) {
    settingsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!settingsForm.reportValidity()) return;
      settingsMessage.textContent = "Your settings are valid. Connect a backend to persist these changes.";
    });
  }
})();
