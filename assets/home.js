(() => {
  const search = document.getElementById("tool-search");
  const cards = [...document.querySelectorAll(".tool-card[href]")];
  const emptyState = document.getElementById("empty-state");
  const count = document.getElementById("tool-count");

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    const visibleCount = cards.filter(card => {
      const matches = `${card.textContent} ${card.dataset.search}`.toLowerCase().includes(query);
      card.hidden = !matches;
      return matches;
    }).length;

    count.textContent = `${visibleCount} ${visibleCount === 1 ? "tool" : "tools"} available`;
    emptyState.hidden = visibleCount > 0;
  });
})();
