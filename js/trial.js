(function () {
  "use strict";

  function config() {
    return window.ARON_TRAINING_CONFIG || {};
  }

  function enquiryMessage() {
    var cfg = config();
    return cfg.enquiryMessage ||
      "Hi Aron, I would like to know more about your training and the 1-hour trial.\n\n你好 Aron，我想了解更多訓練及一小時試堂的詳情。";
  }

  function whatsappUrl() {
    var cfg = config();
    var num = String(cfg.whatsappNumber || "85298588552").replace(/\D/g, "");
    if (!num) return "";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(enquiryMessage());
  }

  function openWhatsApp(url) {
    if (!url) return false;
    var win = null;
    try {
      win = window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      win = null;
    }
    if (win) return true;
    try {
      var a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    } catch (err2) {
      return false;
    }
  }

  function setLinkHref(id, url) {
    var el = document.getElementById(id);
    if (el && url) el.setAttribute("href", url);
  }

  var url = whatsappUrl();
  setLinkHref("wa-open-btn", url);
  setLinkHref("wa-backup-btn", url);
  Array.prototype.forEach.call(document.querySelectorAll("[data-wa-enquire]"), function (el) {
    if (url) el.setAttribute("href", url);
  });

  var thanks = document.getElementById("thanks");
  var delivery = document.getElementById("thanks-delivery");
  var openBtn = document.getElementById("wa-open-btn");
  var enquire = document.getElementById("enquire-panel");

  function showThanks(opened) {
    if (!thanks) return;
    if (enquire) {
      enquire.setAttribute("hidden", "");
    }
    thanks.classList.add("is-visible");
    thanks.removeAttribute("hidden");
    if (delivery) {
      delivery.textContent = opened
        ? "WhatsApp should now be open with a short message. Please tap Send so Aron receives it. If nothing opened, use the button below."
        : "WhatsApp did not open automatically. Tap the button below to open a chat with the message, then tap Send.";
    }
    thanks.scrollIntoView({ behavior: "smooth", block: "start" });
    var heading = thanks.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  if (openBtn) {
    openBtn.addEventListener("click", function (event) {
      var href = openBtn.getAttribute("href") || url;
      if (!href) return;
      event.preventDefault();
      var opened = openWhatsApp(href);
      showThanks(opened);
    });
  }
})();
