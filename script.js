(function(){
const T={
en:{nav_shop:"Shop",nav_about:"About",nav_join:"Join",cart:"Cart",tag:"Woven in black. Marked by claws. Streetwear for the ones who feel the fear and wear it anyway.",cta:"Shop the drop",shop_h:"The Collection",shop_s:"Limited runs. Once they’re gone, they’re gone.",about_h:"The Label",about_p:"FHOD began with a single woven label: black thread, grey stitch, three scratches across the letters. Every piece we make carries that mark, a reminder that fear is just another fabric to work with.",s1:"Founded",s2:"Drops",s3:"Countries",join_h:"Join the Dark",join_s:"Early access to every drop, straight to your inbox.",join_b:"Subscribe",foot:"Designed in the shadows.",add:"Add",added:"Added to cart",thanks:"Welcome to the dark.",bad:"Enter a valid email",all:"All",tops:"Tops",bottoms:"Bottoms",acc:"Accessories",mq:"NEW DROP  ·  FREE SHIPPING OVER SAR 450  ·  LIMITED RUNS  ·  "},
ar:{nav_shop:"المتجر",nav_about:"عنّا",nav_join:"انضم",cart:"السلة",tag:"منسوج بالأسود، موسوم بالمخالب. ملابس شارع لمن يشعر بالخوف ويرتديه رغم ذلك.",cta:"تسوّق الإصدار",shop_h:"المجموعة",shop_s:"كميات محدودة. وعندما تنفد، تنتهي.",about_h:"العلامة",about_p:"بدأت FHOD بعلامة منسوجة واحدة: خيط أسود، غرزة رمادية، وثلاث خدوش عبر الحروف. كل قطعة نصنعها تحمل هذا الأثر، تذكيراً بأن الخوف مجرد قماش آخر نعمل به.",s1:"التأسيس",s2:"إصدارات",s3:"دولة",join_h:"انضم إلى الظلام",join_s:"وصول مبكر لكل إصدار مباشرة إلى بريدك.",join_b:"اشترك",foot:"صُمم في الظلال.",add:"أضف",added:"أُضيف إلى السلة",thanks:"مرحباً بك في الظلام.",bad:"أدخل بريداً صحيحاً",all:"الكل",tops:"علويات",bottoms:"سفليات",acc:"إكسسوارات",mq:"إصدار جديد  ·  شحن مجاني فوق 450 ر.س  ·  كميات محدودة  ·  "}
};
const P=[
{n:{en:"Claw Tee",ar:"تيشيرت المخلب"},c:"tops",p:170,s:"M20 20L40 10Q50 22 60 10L80 20L92 42L78 48V92H22V48L8 42Z"},
{n:{en:"Shadow Hoodie",ar:"هودي الظل"},c:"tops",p:370,s:"M22 18L38 8Q50 26 62 8L78 18L96 50L80 56V94H20V56L4 50Z"},
{n:{en:"Scar Jacket",ar:"جاكيت الندبة"},c:"tops",p:600,s:"M24 14L40 8L50 20L60 8L76 14L98 52L82 58V96H18V58L2 52Z"},
{n:{en:"Night Cargo",ar:"كارغو الليل"},c:"bottoms",p:320,s:"M24 8H76L82 94H56L50 36L44 94H18Z"},
{n:{en:"Woven Cap",ar:"قبعة منسوجة"},c:"acc",p:120,s:"M14 60Q14 22 50 22Q86 22 86 60L98 64V72H14Z"},
{n:{en:"Thread Tote",ar:"حقيبة الخيط"},c:"acc",p:105,s:"M24 34H76L82 92H18ZM36 34Q36 10 50 10Q64 10 64 34"}
];
let lang="en",cat="all",n=0;const fmt=p=>lang==="ar"?p+" ر.س":"SAR "+p;
const $=id=>document.getElementById(id),toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),1800)};
function render(){
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[lang][e.dataset.t]);
  $("mq").textContent=T[lang].mq.repeat(8);
  $("F").innerHTML=["all","tops","bottoms","acc"].map(k=>`<button class="chip ${k===cat?"on":""}" data-k="${k}">${T[lang][k]}</button>`).join("");
  $("G").innerHTML=P.filter(x=>cat==="all"||x.c===cat).map((x,i)=>`<div class="card"><div class="pic"><svg viewBox="0 0 100 100"><path d="${x.s}"/></svg></div><div class="info"><div><b>${x.n[lang]}</b><small>${fmt(x.p)}</small></div><button class="btn" data-a="1">${T[lang].add}</button></div></div>`).join("");
  $("lang").textContent=lang==="en"?"العربية":"English";
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
}
$("F").onclick=e=>{const k=e.target.dataset.k;if(k){cat=k;render()}};
$("G").onclick=e=>{if(e.target.dataset.a){$("count").textContent=++n;toast(T[lang].added)}};
$("lang").onclick=()=>{lang=lang==="en"?"ar":"en";render()};
$("theme").onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).getPropertyValue("--bg").trim()==="#0a0a0c";r.dataset.theme=d?"light":"dark"};
$("cartBtn").onclick=()=>toast(n+" × "+T[lang].cart);
$("sub").onclick=()=>{const v=$("em").value;if(/^\S+@\S+\.\S+$/.test(v)){toast(T[lang].thanks);$("em").value=""}else toast(T[lang].bad)};
// logo
const NS="http://www.w3.org/2000/svg",L=$("L"),C=$("C");
["M390 650V420H530M390 535H510","M630 420V650M810 420V650M630 535H810","M950 535a110 110 0 1 0 220 0a110 110 0 1 0 -220 0","M1280 420V650H1340Q1450 650 1450 535Q1450 420 1340 420H1280"].forEach(d=>{const p=document.createElementNS(NS,"path");p.setAttribute("d",d);L.appendChild(p)});
let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
function claw(x1,y1,x2,y2,w){const N=20,a=[],b=[],dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;
  for(let i=0;i<=N;i++){const t=i/N,k=Math.sin(Math.PI*Math.pow(t,.8))*w+2,cx=x1+dx*t,cy=y1+dy*t;a.push([cx+nx*(k/2+(r()-.5)*6),cy+ny*(k/2)]);b.push([cx-nx*(k/2+(r()-.5)*6),cy-ny*(k/2)])}
  const p=document.createElementNS(NS,"polygon");p.setAttribute("points",a.concat(b.reverse()).map(q=>q.join(",")).join(" "));C.appendChild(p)}
claw(660,300,740,790,34);claw(1000,260,1130,800,34);claw(1400,380,1440,640,26);claw(540,430,600,700,22);
render();
})();
