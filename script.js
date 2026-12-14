/**
 * Central pack config — update downloadUrl / fileName / sizeLabel here
 * whenever you swap the .zip in /downloads or point to a release link.
 */
const PACK_CONFIG = {
  downloadUrl: "./downloads/Thunder_smp_pack_by_not_rutik55.zip",
  fileName: "Thunder_smp_pack_by_not_rutik55.zip",
  sizeLabel: "3.35 MB",
  sha256Prefix: "4f69d8bebffb2063",
};

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 2600);
}

function initDownloadConfig() {
  const sizeLabel = document.getElementById("pack-size-label");
  const shaPreview = document.getElementById("sha-preview");
  if (sizeLabel) sizeLabel.textContent = PACK_CONFIG.sizeLabel;
  if (shaPreview) shaPreview.textContent = PACK_CONFIG.sha256Prefix;

  document.querySelectorAll("[data-download-trigger]").forEach((link) => {
    link.setAttribute("href", PACK_CONFIG.downloadUrl);
    link.setAttribute("download", PACK_CONFIG.fileName);
    link.addEventListener("click", () => {
      showToast(`Downloading ${PACK_CONFIG.fileName} (${PACK_CONFIG.sizeLabel})...`);
    });
  });
}

function initInstallTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => t.classList.remove("is-active"));
      panels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === target));
      tab.classList.add("is-active");
    });
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(value);
        showToast("Copied to clipboard!");
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });
}

initDownloadConfig();
initInstallTabs();
initCopyButtons();
