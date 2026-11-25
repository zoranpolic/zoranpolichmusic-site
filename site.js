// Renders videos.json into the page. Each entry: {"title","id","date","note"}.
// Only list videos that are already PUBLIC on YouTube (release rule, Zoran 2026-11-24).
fetch('videos.json').then(r => r.json()).then(list => {
  const grid = document.getElementById('videos');
  if (!list.length) { grid.innerHTML = '<p class="empty">New videos are on their way.</p>'; return; }
  for (const v of list) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<div class="frame"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${v.id}"
      title="${v.title}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <h3>${v.title}</h3>${v.note ? `<p>${v.note}</p>` : ''}`;
    grid.appendChild(card);
  }
}).catch(() => {});
document.getElementById('year').textContent = new Date().getFullYear();
