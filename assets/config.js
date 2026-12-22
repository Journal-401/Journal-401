// ===== Journal 401 settings =====
// Change this ONE line to your GitHub username and repository name.
const JOURNAL_REPO = "Journal-401/Journal-401";

// Links built from the setting above (no need to edit).
const SUBMIT_URL   = `https://github.com/${JOURNAL_REPO}/issues/new?template=submission.yml`;
const REFEREE_URL  = `https://github.com/${JOURNAL_REPO}/issues/new?template=referee-report.yml`;
const QUEUE_URL    = `https://github.com/${JOURNAL_REPO}/issues?q=is%3Aissue+label%3Asubmission`;

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-link]").forEach(a => {
    const map = { submit: SUBMIT_URL, referee: REFEREE_URL, queue: QUEUE_URL };
    a.href = map[a.dataset.link];
  });
});
