(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const linkify = s => esc(s).replace(/https:\/\/\S+/g, u => `<a href="${u}">${u.slice(8)}</a>`);
  const list = a => a?.length ? `<ul>${a.map(x => `<li>${linkify(x)}</li>`).join("")}</ul>` : "";
  const links = a => (a || []).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join("");
  const media = p =>
    (p.video ? `<iframe src="${esc(p.video)}" title="${esc(p.title)}" allowfullscreen></iframe>` : "") +
    (p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : "");
  const block = b => `<section><h2>${esc(b.heading || b.title)}</h2><div>${b.text ? `<p>${esc(b.text)}</p>` : ""}${list(b.points)}${b.code ? `<pre><code>${esc(b.code)}</code></pre>` : ""}${b.link ? `<p><a href="${esc(b.link)}">View the code</a></p>` : ""}</div></section>`;

  const query = new URLSearchParams(location.search);
  let page = document.body.dataset.page;
  const from = page === "project" ? (query.get("from") === "games" ? "games" : "home") : page;
  document.body.dataset.theme = from;

  let main;
  if (page === "project") {
    const p = SITE.projects[query.get("id")];
    main = p
      ? `<header><h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><p class="meta">${esc(p.date)} | ${esc(p.tags)}</p><p class="links">${links(p.links)}</p></header>${media(p)}${block({heading: "Highlights", points: p.points})}${(p.details || []).map(block).join("")}`
      : `<header><h1>Project not found</h1><p><a href="index.html">Go to the home page</a></p></header>`;
    if (p) document.title = `${p.title}, ${SITE.name}`;
  } else {
    const c = SITE.pages[page];
    const card = id => {
      const p = SITE.projects[id];
      return `<article><h3><a href="project.html?id=${id}&from=${page}">${esc(p.title)}</a></h3><p class="meta">${esc(p.date)} | ${esc(p.tags)}</p>${media(p)}<p>${esc(p.summary)}</p>${list(p.points)}<p class="links">${links(p.links)}</p></article>`;
    };
    main = `<header><h1>${esc(c.headline)}</h1><p>${esc(c.intro)}</p></header>
      <section><h2>${page === "games" ? "Games" : "Projects"}</h2><div>${c.projects.map(card).join("")}</div></section>
      ${c.code ? block(c.code) : ""}
      ${c.sections.map(([heading, points]) => block({heading, points})).join("")}`;
  }

  const contact = [["Email", "mailto:" + SITE.email], ["LinkedIn", SITE.linkedin], ["GitHub", SITE.github]];
  if (SITE.cv) contact.push(["CV", SITE.cv]);
  document.getElementById("app").innerHTML =
    `<nav><a href="${from === "games" ? "games.html" : "index.html"}">${esc(SITE.name)}</a><span><a href="index.html">Software and data</a><a href="games.html">Games</a></span></nav>
     <main>${main}</main><footer class="links">${links(contact)}</footer>`;
})();
