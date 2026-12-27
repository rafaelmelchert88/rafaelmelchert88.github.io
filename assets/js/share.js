(() => {
  const box = document.querySelector(".share-buttons");
  if (!box) return;

  const link = document.querySelector('link[rel="canonical"]')?.href || location.href;
  const url = encodeURIComponent(link);
  const title = encodeURIComponent(
    document.querySelector('meta[property="og:title"]')?.content || document.title
  );

  const networks = [
    ["WhatsApp", "fab fa-whatsapp", `https://wa.me/?text=${title}%20${url}`],
    ["Facebook", "fab fa-facebook-f", `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ["X", "fab fa-x-twitter", `https://twitter.com/intent/tweet?url=${url}&text=${title}`],
    ["LinkedIn", "fab fa-linkedin-in", `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
  ];

  box.innerHTML =
    "<span>Share</span>" +
    networks.map(([name, icon, href]) =>
      `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Share on ${name}"><i class="${icon}" aria-hidden="true"></i></a>`
    ).join("") +
    '<button type="button" aria-label="Copy link"><i class="fas fa-link" aria-hidden="true"></i></button>' +
    '<small role="status"></small>';

  const status = box.querySelector("small");
  box.querySelector("button").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(link);
      status.textContent = "Link copied";
      setTimeout(() => (status.textContent = ""), 2500);
    } catch {
      prompt("Copy this link:", link);
    }
  });
})();