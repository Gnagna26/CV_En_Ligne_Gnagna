(function () {
  const EMAIL = "gnagnandiaye.ba@unchk.edu.sn";

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const printCvBtn = document.getElementById("print-cv-btn");
  const avatarImg = document.getElementById("avatar-img");
  const avatarInitials = document.getElementById("avatar-initials");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  // Copier l'adresse e-mail
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Adresse e-mail copiée dans le presse-papiers.");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = EMAIL;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        showToast("Adresse e-mail copiée.");
      }
    });
  }

  // Impression / Export PDF
  if (printCvBtn) {
    printCvBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Afficher la photo de profil si un chemin src est défini dans index.html
  const staticSrc = avatarImg ? avatarImg.getAttribute("src") : "";
  if (staticSrc && avatarImg && avatarInitials) {
    avatarImg.hidden = false;
    avatarInitials.hidden = true;
  }
})();
