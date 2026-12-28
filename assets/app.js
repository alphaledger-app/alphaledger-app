/* ==========================================================================
   AlphaLedger Static Site Interactions
   ========================================================================== */

(function () {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Hero Phone Theme Preview Switcher
  const phoneScreen = document.getElementById("heroPhoneScreen");
  const pills = document.querySelectorAll(".theme-pill");
  if (phoneScreen && pills.length) {
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        const theme = pill.getAttribute("data-theme") || "lavender";
        phoneScreen.setAttribute("data-preview-theme", theme);
        pills.forEach(function (p) {
          p.classList.toggle("active", p === pill);
        });
      });
    });
  }

  // 3. FAQ Accordion & Live Filter
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  const faqSearch = document.getElementById("faqSearch");
  const faqEmpty = document.getElementById("faqEmptyState");
  if (faqSearch && faqItems.length) {
    faqSearch.addEventListener("input", function () {
      const q = faqSearch.value.trim().toLowerCase();
      let visibleCount = 0;
      faqItems.forEach(function (item) {
        const text = item.textContent.toLowerCase();
        const match = !q || text.includes(q);
        item.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });
      if (faqEmpty) {
        faqEmpty.style.display = visibleCount === 0 ? "block" : "none";
      }
    });
  }

  // 4. Toast Helper & Copy Support Email
  function showToast(msg) {
    let toast = document.getElementById("siteToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "siteToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove("visible");
    }, 2600);
  }

  const copyButtons = document.querySelectorAll("[data-copy-email]");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const email = btn.getAttribute("data-copy-email") || "alphaledgersupport@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { showToast("Copied " + email); },
          function () { showToast("Support email: " + email); }
        );
      } else {
        showToast("Support email: " + email);
      }
    });
  });

  // 5. Static Support Email Composer (opens user's mail client cleanly)
  const supportForm = document.getElementById("supportComposerForm");
  if (supportForm) {
    supportForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const topic = (document.getElementById("supportTopic") || {}).value || "General Support";
      const device = (document.getElementById("supportDevice") || {}).value || "";
      const message = (document.getElementById("supportMessage") || {}).value || "";

      const subject = encodeURIComponent("[AlphaLedger] " + topic);
      const bodyLines = [
        "Topic: " + topic,
        device.trim() ? "Device / Android Version: " + device.trim() : "Device / Android Version: (optional)",
        "",
        message.trim() || "(Describe your question or issue here)"
      ];
      const body = encodeURIComponent(bodyLines.join("\n"));
      window.location.href = "mailto:alphaledgersupport@gmail.com?subject=" + subject + "&body=" + body;
      showToast("Opening your email app...");
    });
  }
})();
