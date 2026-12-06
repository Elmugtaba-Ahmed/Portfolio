/* منطق الموقع: يقرأ البيانات من data.js ويعرضها، ويدير تبديل اللغة والحركة */
(function(){
  if (!window.SITE) { document.body.innerHTML = '<p style="padding:40px;font:18px sans-serif;line-height:1.8">data.js not found. Check that assets/js/data.js exists.<br>لم يتم العثور على data.js. تأكد من وجود assets/js/data.js.</p>'; return; }
  var S = window.SITE, lang = "en";
  try { var saved = localStorage.getItem("lang"); if (saved === "ar" || saved === "en") lang = saved; } catch(e){}

  var $ = function(id){ return document.getElementById(id); };
  var t = function(v){ return (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.en || "") : (v || ""); };
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
  var setH2 = function(id, txt){ document.querySelector("#"+id+" h2").textContent = txt; };

  function render(){
    var u = S.ui[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t(S.name) + " | " + t(S.role);

    $("brand").textContent = t(S.name);
    var ids = ["about","experience","skills","projects","credentials","contact"];
    $("nav").innerHTML = ids.map(function(id,i){ return '<a href="#'+id+'">'+esc(u.nav[i])+'</a>'; }).join("");
    $("lang").textContent = u.switch;
    $("lang").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");

    $("h-name").textContent = t(S.name);
    $("h-role").textContent = t(S.role);
    $("h-focus").textContent = t(S.focus);
    $("h-tag").textContent = t(S.tagline);
    $("h-loc").textContent = t(S.location);
    $("cta1").textContent = u.cta1; $("cta2").textContent = u.cta2;
    $("photo").src = S.photo; $("photo").alt = t(S.name);

    $("stats").innerHTML = S.stats.map(function(x){ return '<div><b>'+esc(x.n)+'</b><span>'+esc(t(x.label))+'</span></div>'; }).join("");
    $("status").innerHTML = '<p>'+esc(u.statusTitle)+'</p><ul>'+S.systems.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ul>';

    setH2("about", u.about); $("aboutBody").innerHTML = t(S.about).split("\n\n").map(function(x){ return '<p>'+esc(x)+'</p>'; }).join("");

    setH2("experience", u.experience);
    $("jobs").innerHTML = S.experience.map(function(j){
      var org = t(j.org), place = t(j.place);
      var meta = [org, place, t(j.period)].filter(Boolean).join(" • ");
      return '<article class="job"><h3>'+esc(t(j.role))+'</h3><div class="meta">'+esc(meta)+'</div><ul>'+
        (j.points[lang]||j.points.en).map(function(p){ return '<li>'+esc(p)+'</li>'; }).join("")+'</ul></article>';
    }).join("");

    setH2("skills", u.skills);
    $("skillgrid").innerHTML = S.skills.map(function(g){
      return '<div><h3>'+esc(t(g.title))+'</h3><ul class="chips'+(g.level==="working"?' soft':'')+'">'+g.items.map(function(i){ return '<li>'+esc(i)+'</li>'; }).join("")+'</ul></div>';
    }).join("");

    setH2("projects", u.projects);
    $("projlist").innerHTML = S.projects.length ? S.projects.map(function(p){
      var links = (p.links||[]).filter(function(l){ return l.url; }).map(function(l){
        return '<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(t(l.label))+'</a>'; }).join("");
      return '<article class="proj">'+(p.image?'<img src="'+esc(p.image)+'" alt="" loading="lazy">':'')+
        '<div class="body">'+(p.num?'<span class="num">'+esc(p.num)+'</span>':'')+'<h3>'+esc(t(p.title))+'</h3><p>'+esc(t(p.desc))+'</p>'+(p.points?'<ul class="pts">'+(p.points[lang]||p.points.en).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ul>':'')+
        '<ul class="chips">'+(p.tags||[]).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ul>'+
        (links?'<div class="links">'+links+'</div>':'')+'</div></article>';
    }).join("") : '<p class="empty">'+esc(u.noProjects)+'</p>';

    setH2("credentials", u.credentials);
    $("certs").innerHTML = S.certs.map(function(c){
      return '<div class="cred"><div>'+esc(t(c.title))+(c.url?'<a href="'+esc(c.url)+'" target="_blank" rel="noopener">'+esc(t(c.link))+'</a>':'')+'</div><span>'+esc(t(c.date))+'</span></div>';
    }).join("");
    $("edu").innerHTML = '<h3>'+esc(u.education)+'</h3><p>'+esc(t(S.education.title))+'<br>'+esc(t(S.education.org))+' • '+esc(t(S.education.date))+'</p>';
    $("langs").innerHTML = '<h3>'+esc(u.languages)+'</h3><p>'+esc(t(S.languages))+'</p>';

    setH2("contact", u.contact); document.querySelector("#contact p").textContent = u.contactText;
    $("socials").innerHTML = S.social.map(function(s,i){
      return '<a class="btn '+(i===0?'primary':'ghost')+'" href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(t(s.label))+'</a>'; }).join("");
    $("foot").textContent = "© " + new Date().getFullYear() + " " + t(S.name);
  }

  var main = document.querySelector("main");
  $("lang").addEventListener("click", function(){
    lang = S.ui[lang].lang;
    try { localStorage.setItem("lang", lang); } catch(e){}
    main.classList.add("swap");
    setTimeout(function(){ render(); main.classList.remove("swap"); }, 180);
  });
  render();

  /* ظهور هادئ للأقسام + تمييز الرابط الحالي في القائمة */
  var secs = Array.prototype.slice.call(document.querySelectorAll("main section"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    secs.forEach(function(s){ s.classList.add("reveal"); io.observe(s); });

    var spy = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.isIntersecting) {
          Array.prototype.forEach.call($("nav").children, function(a){
            a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    secs.forEach(function(s){ spy.observe(s); });
    setTimeout(function(){ secs.forEach(function(s){ s.classList.add("in"); }); }, 2500);
  }
})();
