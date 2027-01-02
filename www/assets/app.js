(() => {
  "use strict";

  const list = document.getElementById("package-list");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("search");
  const resultInfo = document.getElementById("result-info");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];

  let packages = [];
  let activeFilter = "all";

  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  const repoUrl = "https://github.com/gluow3377/void-repo";
  const templateUrl = (name) =>
    `${repoUrl}/blob/main/srcpkgs/${encodeURIComponent(name)}/template`;

  const safeUrl = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const render = () => {
    const terms = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const visible = packages.filter((pkg) => {
      if (activeFilter === "published" && !pkg.published) return false;
      if (activeFilter === "template" && pkg.published) return false;
      if (!terms.length) return true;
      const haystack = [
        pkg.name,
        pkg.description,
        pkg.version,
        pkg.revision,
        pkg.revision ? `r${pkg.revision}` : "",
        pkg.revision ? `${pkg.version}_${pkg.revision}` : "",
        pkg.license,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    list.innerHTML = visible
      .map((pkg) => {
        const homepage = safeUrl(pkg.homepage);
        const name = escapeHtml(pkg.name);
        const template = templateUrl(pkg.name);
        const nameHtml = homepage
          ? `<a href="${escapeHtml(homepage)}" target="_blank" rel="noopener">${name} ↗</a>`
          : name;
        const badge = pkg.published
          ? '<span class="badge badge-published">published</span>'
          : '<span class="badge badge-template">template</span>';
        return `
          <li class="package ${pkg.published ? "" : "is-template"}">
            <a class="package-template-link" href="${escapeHtml(template)}" target="_blank" rel="noopener" aria-label="Open ${name} template"></a>
            <div class="package-main">
              <p class="package-name">
                ${nameHtml}
                <span class="package-version">${escapeHtml(pkg.version)}</span>
                ${pkg.revision ? `<span class="package-revision" title="Package revision">r${escapeHtml(pkg.revision)}</span>` : ""}
              </p>
              <p class="package-desc">${escapeHtml(pkg.description)}</p>
            </div>
            <div class="package-side">
              ${badge}
              ${pkg.license ? `<span class="package-license">${escapeHtml(pkg.license)}</span>` : ""}
            </div>
          </li>
        `;
      })
      .join("");

    emptyState.hidden = visible.length > 0;
    list.hidden = visible.length === 0;
    const noun = visible.length === 1 ? "package" : "packages";
    resultInfo.textContent =
      visible.length === packages.length
        ? `${packages.length} ${noun}`
        : `${visible.length} of ${packages.length} ${noun}`;
  };

  searchInput.addEventListener("input", render);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      render();
    });
  });

  fetch("packages.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      packages = (data.packages || []).sort((a, b) => a.name.localeCompare(b.name));
      render();
    })
    .catch((error) => {
      emptyState.hidden = false;
      emptyState.textContent = `Failed to load packages.json: ${error.message}`;
      list.hidden = true;
      resultInfo.textContent = "";
    });
})();
