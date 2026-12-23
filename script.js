const data = window.PORTFOLIO;
const $ = (id) => document.getElementById(id);
const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
$("nav-name").innerHTML = esc(data.name.split(" ")[0].toUpperCase()) + '<span class="accent">.</span>';
$("hero-name").innerHTML = esc(data.name) + '<span class="accent">.</span>';
$("hero-role").textContent = data.role;
$("hero-degree").textContent = data.degree;
$("hero-summary").textContent = data.summary;
$("about-text").textContent = data.about;
$("photo-caption").textContent = data.degree.includes("AI & ML") ? "CSE · AI & ML" : data.degree;
$("footer-name").textContent = data.name;
$("year").textContent = new Date().getFullYear();
$("email-button").href = `mailto:${data.email}`;
$("social-links").innerHTML = [
  ["GitHub",data.github],["LinkedIn",data.linkedin],["LeetCode",data.leetcode]
].filter(x=>x[1]).map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("");
$("skills-grid").innerHTML = data.skills.map(s=>`<article class="skill-card"><h3>${esc(s.group)}</h3><div class="tag-list">${s.items.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></article>`).join("");
$("projects-grid").innerHTML = data.projects.map((p,i)=>`<article class="project-card"><span class="project-number">PROJECT 0${i+1}</span><h3>${esc(p.name)}</h3><div class="project-topic">${esc(p.topic)}</div><p>${esc(p.description)}</p></article>`).join("");
$("education-list").innerHTML = data.education.map(e=>`<article class="edu-item"><h3>${esc(e.title)}</h3><p>${esc(e.institution)}</p>${e.period?`<p>${esc(e.period)}</p>`:""}<p class="edu-result">${esc(e.result)}</p></article>`).join("");
$("cert-grid").innerHTML = data.certifications.map(c=>`<article class="cert-card"><div class="cert-icon">✦</div><h3>${esc(c.name)}</h3><p>${esc(c.issuer)}</p><p class="cert-date">${esc(c.date)}${c.note?" · "+esc(c.note):""}</p></article>`).join("");
$("activity-list").innerHTML = data.activities.map(a=>`<article class="activity"><div><h3>${esc(a.name)}</h3><p>${esc(a.details)}</p></div><time>${esc(a.date)}</time></article>`).join("");
$("contact-details").innerHTML = `<span>✉ ${esc(data.email)}</span><span>☎ ${esc(data.phone)}</span><span>⌖ ${esc(data.location)}</span>`;
$("menu-toggle").addEventListener("click",()=>$("nav-links").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>$("nav-links").classList.remove("open")));
