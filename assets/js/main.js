var cat="Semua",mon="",cats=["Semua","Profil Instansi","Kegiatan Magang","Produk Hukum","JDIH","Desain dan Publikasi","Dokumentasi","Refleksi Magang"];
var chips=document.getElementById("chips"),list=document.getElementById("list"),q=document.getElementById("q");
function esc(s){return s.replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function draw(){
 var k=q.value.toLowerCase();
 chips.innerHTML=cats.map(function(c){return '<button class="chip'+(c==cat?' on':'')+'" data-c="'+c+'">'+c+'</button>'}).join("");
 var r=A.filter(function(a){return (cat=="Semua"||a.c==cat)&&(!mon||a.m==mon)&&(a.t+a.e).toLowerCase().indexOf(k)>-1});
 list.innerHTML=r.length?r.map(function(a){return '<article class="card art"><div class="meta"><span class="tag">'+a.c+'</span>'+a.m+'</div><h3>'+esc(a.t)+'</h3><p>'+esc(a.e)+'</p><details><summary>Pembahasan</summary><ul>'+a.p.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></details></article>'}).join(""):'<div class="empty">Tidak ada artikel yang cocok.</div>';
 var ms=[];A.forEach(function(a){if(ms.indexOf(a.m)<0)ms.push(a.m)});
 document.getElementById("arc").innerHTML=(mon?'<a data-m="">Tampilkan semua <span>×</span></a>':'')+ms.map(function(m){return '<a data-m="'+m+'"><span>'+m+(m==mon?' ✓':'')+'</span><span>'+A.filter(function(a){return a.m==m}).length+' artikel</span></a>'}).join("");
}
chips.onclick=function(e){if(e.target.dataset.c){cat=e.target.dataset.c;draw()}};
q.oninput=draw;
document.getElementById("arc").onclick=function(e){var a=e.target.closest("a");if(!a)return;mon=a.dataset.m;draw();document.getElementById("kegiatan").scrollIntoView()};
var nv=document.getElementById("nv");
document.getElementById("mb").onclick=function(){nv.classList.toggle("open")};
nv.onclick=function(){nv.classList.remove("open")};
draw();
