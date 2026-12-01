/* ScaleCraft portfolio widget: renders projects.json into <div id="sc-projects"></div> */
(function(){
  var box=document.getElementById('sc-projects'); if(!box) return;
  var base=(document.currentScript&&document.currentScript.src||location.href).replace(/[^\/]*$/,'');
  var esc=function(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var safe=function(u){return /^https?:\/\//i.test(u||'')?u:''};
  var css='#sc-projects .scp-f{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px;justify-content:center}'+
  '#sc-projects .scp-f button{cursor:pointer;border:1px solid #1d3166;background:#0b1a3a;color:#8fa3c7;padding:8px 16px;border-radius:999px;font:600 14px system-ui}'+
  '#sc-projects .scp-f button.on{background:#2563eb;color:#fff;border-color:#4f8bff}'+
  '#sc-projects .scp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}'+
  '#sc-projects .scp-c{background:#0b1a3a;border:1px solid #1d3166;border-radius:18px;padding:20px;display:flex;flex-direction:column;gap:10px;color:#eaf0ff;transition:.2s}'+
  '#sc-projects .scp-c:hover{transform:translateY(-4px);border-color:#14b8a6}'+
  '#sc-projects .scp-c img{width:100%;height:150px;object-fit:cover;border-radius:12px}'+
  '#sc-projects .scp-n{align-self:flex-start;font:700 12px system-ui;color:#14b8a6;border:1px solid #14b8a6;border-radius:999px;padding:3px 10px}'+
  '#sc-projects h3{font:800 20px system-ui;margin:0}#sc-projects p{font:400 14px/1.5 system-ui;color:#8fa3c7;margin:0;flex:1}'+
  '#sc-projects a{color:#4f8bff;font:700 14px system-ui;text-decoration:none}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  fetch(base+'projects.json?v='+Date.now()).then(function(r){return r.json()}).then(function(list){
    var niches=['All'].concat(list.map(function(p){return p.niche}).filter(function(n,i,a){return n&&a.indexOf(n)===i}));
    function draw(f){
      box.innerHTML='<div class="scp-f">'+niches.map(function(n){return '<button class="'+(n===f?'on':'')+'" data-n="'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div><div class="scp-g">'+
      list.filter(function(p){return f==='All'||p.niche===f}).map(function(p){var l=safe(p.link),im=safe(p.image);
        return '<div class="scp-c">'+(im?'<img loading="lazy" src="'+esc(im)+'" alt="'+esc(p.name)+'">':'')+'<span class="scp-n">'+esc(p.niche)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'+(l?'<a href="'+esc(l)+'" target="_blank" rel="noopener">View project →</a>':'')+'</div>'}).join('')+'</div>';
      box.querySelectorAll('.scp-f button').forEach(function(b){b.onclick=function(){draw(b.dataset.n)}});
    }
    draw('All');
  }).catch(function(){box.textContent=''});
})();
