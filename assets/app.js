(function () {
  "use strict";

  const isGitHubPages = window.location.hostname.endsWith(".github.io");
  const owner = isGitHubPages ? window.location.hostname.split(".")[0] : null;
  const repo = isGitHubPages
    ? window.location.pathname.split("/").filter(Boolean)[0]
    : null;

  if (!owner || !repo) {
    return;
  }

  const repoUrl = `https://github.com/${owner}/${repo}`;

  document.querySelectorAll("[data-note]").forEach((link) => {
    const path = link.dataset.note
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/");

    link.href = `${repoUrl}/blob/main/${path}`;
    link.target = "_blank";
    link.rel = "noreferrer";
  });

  document.querySelectorAll("[data-repo-link]").forEach((link) => {
    link.href = repoUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
  });
})();
