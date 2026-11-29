const products = [
  {id:"aero-buds",name:"AeroBeat Wireless Earbuds",category:"Audio",emoji:"🎧",tone:"tone-audio",badge:"BEST FOR EVERYDAY",price:1799,rating:4.6,reviews:284,description:"Compact wireless earbuds designed for commuting, study sessions and everyday listening.",features:["Bluetooth 5.3","24h case battery","Touch controls"],specs:{Battery:"Up to 24 hours with case",Connectivity:"Bluetooth 5.3",Charging:"USB-C",BestFor:"Everyday listening"},pros:["Compact charging case","Simple touch controls","Good sample value"],cons:["No active noise cancellation","Fit can vary by ear"],verdict:"A practical entry-level option for listeners who want a compact design and everyday convenience without a premium price."},
  {id:"northbook-air",name:"NorthBook Air 14",category:"Computers",emoji:"💻",tone:"tone-computer",badge:"STUDENT PICK",price:42999,rating:4.5,reviews:196,description:"A lightweight everyday laptop concept for assignments, browsing and video calls.",features:["14-inch display","8GB memory","All-day design"],specs:{Display:"14-inch Full HD (sample)",Memory:"8GB (sample)",Storage:"512GB SSD (sample)",BestFor:"Students and everyday work"},pros:["Portable form factor","Useful for common tasks","Clean minimalist design"],cons:["Not intended for demanding gaming","Exact configuration varies by model"],verdict:"A useful reference point for students prioritising portability and general productivity. Verify the exact specifications before buying a real device."},
  {id:"pixelwave-x",name:"PixelWave X Smartphone",category:"Mobile",emoji:"📱",tone:"tone-mobile",badge:"POPULAR PICK",price:24999,rating:4.4,reviews:352,description:"A mid-range smartphone concept focused on daily photography, streaming and communication.",features:["OLED-style display","Multi-camera setup","Fast charging"],specs:{Display:"6.5-inch OLED-style (sample)",Camera:"Multi-camera system (sample)",Battery:"All-day use target",BestFor:"Everyday mobile use"},pros:["Versatile everyday concept","Bright display category","Balanced feature set"],cons:["Camera quality needs real-world testing","Battery life varies with usage"],verdict:"Consider display quality, update policy, battery performance and camera samples when comparing phones in this price range."},
  {id:"sounddock-mini",name:"SoundDock Mini Speaker",category:"Audio",emoji:"🔊",tone:"tone-audio",badge:"SMALL & PORTABLE",price:2299,rating:4.3,reviews:143,description:"A portable speaker concept for desks, small rooms and casual get-togethers.",features:["Portable size","Wireless playback","Compact body"],specs:{Connectivity:"Bluetooth (sample)",Portability:"Compact",Use:"Desk and casual listening",BestFor:"Small spaces"},pros:["Easy to carry around","Simple setup concept","Small footprint"],cons:["Not designed for large spaces","Bass depth is limited by size"],verdict:"A compact speaker may suit desks and small rooms. Compare battery, durability and sound tests for real products."},
  {id:"voltpack-20",name:"VoltPack 20K Power Bank",category:"Accessories",emoji:"🔋",tone:"tone-accessory",badge:"TRAVEL ESSENTIAL",price:1599,rating:4.7,reviews:418,description:"A high-capacity power bank concept for travel days and topping up multiple devices.",features:["20,000mAh class","USB-C output","Multi-device charging"],specs:{Capacity:"20,000mAh class (sample)",Ports:"USB-C and USB-A (sample)",Safety:"Check certifications and protections",BestFor:"Travel and long days out"},pros:["Large-capacity category","Useful travel companion","Can support multiple devices"],cons:["Heavier than small-capacity banks","Charging speed depends on supported wattage"],verdict:"Check airline rules, supported input/output wattage, safety certifications and the included cable before choosing a power bank."},
  {id:"clickpro-mouse",name:"ClickPro Wireless Mouse",category:"Accessories",emoji:"🖱️",tone:"tone-accessory",badge:"DESK UPGRADE",price:999,rating:4.2,reviews:127,description:"A wireless mouse concept for home study setups, office work and everyday browsing.",features:["Wireless connection","Ergonomic shape","Adjustable sensitivity"],specs:{Connection:"Wireless (sample)",Controls:"Adjustable sensitivity (sample)",Power:"Battery-powered concept",BestFor:"Study and office work"},pros:["Simple desk upgrade","Portable","Useful for everyday tasks"],cons:["Shape preference is personal","Not a specialist gaming mouse"],verdict:"Prioritise a comfortable shape, sensor performance and reliable connectivity over features you may never use."}
];
const state = {category:"All",query:"",sort:"featured",saved:new Set(readSaved()),compare:new Set(),savedOnly:false};
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
function readSaved(){try{return JSON.parse(localStorage.getItem("smartbuy-saved")||"[]")}catch{return []}}
function persistSaved(){try{localStorage.setItem("smartbuy-saved",JSON.stringify([...state.saved]))}catch{}}
function money(n){return "₹"+n.toLocaleString("en-IN")}
function visibleProducts(){
  let list = products.filter(p => (state.category==="All"||p.category===state.category) && (!state.savedOnly||state.saved.has(p.id)) && ( `${p.name} ${p.category} ${p.description} ${p.features.join(" ")}`.toLowerCase().includes(state.query.toLowerCase())));
  if(state.sort==="rating")list.sort((a,b)=>b.rating-a.rating);
  if(state.sort==="price-low")list.sort((a,b)=>a.price-b.price);
  if(state.sort==="price-high")list.sort((a,b)=>b.price-a.price);
  return list;
}
function renderProducts(){
  const list=visibleProducts();
  $("#resultCount").textContent=`${list.length} product${list.length===1?"":"s"}`;
  $("#savedCount").textContent=state.saved.size;
  $("#compareCount").textContent=`(${state.compare.size})`;
  $("#compareButton").disabled=state.compare.size<2;
  $("#savedToggle").setAttribute("aria-pressed",String(state.savedOnly));
  $("#savedToggle").classList.toggle("saved-active",state.savedOnly);
  $("#activeFilters").innerHTML=`<span class="filter-label">Showing:</span><span class="filter-pill">${escapeHtml(state.savedOnly?"Saved products":state.category==="All"?"All reviews":state.category)}</span>${state.query?`<span class="filter-pill">Search: ${escapeHtml(state.query)}</span>`:""}`;
  $("#productGrid").innerHTML=list.map(p=>`
    <article class="product-card">
      <div class="product-visual ${p.tone}">
        <span class="product-badge">${escapeHtml(p.badge)}</span>
        <button class="save-product ${state.saved.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="${state.saved.has(p.id)?"Remove from":"Add to"} saved products" aria-pressed="${state.saved.has(p.id)}">${state.saved.has(p.id)?"♥":"♡"}</button>
        <span class="big-emoji" aria-hidden="true">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${escapeHtml(p.category)}</span><span class="rating">★ ${p.rating.toFixed(1)} <span style="color:#84929c">(${p.reviews})</span></span></div>
        <h3>${escapeHtml(p.name)}</h3><p class="product-desc">${escapeHtml(p.description)}</p>
        <div class="feature-tags">${p.features.map(f=>`<span>${escapeHtml(f)}</span>`).join("")}</div>
        <div class="product-bottom"><div class="price">${money(p.price)} <small>sample price</small></div><button class="view-review" data-view="${p.id}">View review ↗</button></div>
        <label class="compare-check"><input type="checkbox" data-compare="${p.id}" ${state.compare.has(p.id)?"checked":""} ${!state.compare.has(p.id)&&state.compare.size>=3?"disabled":""}> Add to comparison</label>
      </div>
    </article>`).join("");
  $("#productGrid").classList.toggle("hidden",list.length===0);
  $("#emptyState").classList.toggle("hidden",list.length!==0);
  $$(".category-chip").forEach(b=>b.classList.toggle("active",b.dataset.category===state.category));
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function productById(id){return products.find(p=>p.id===id)}
function showProduct(id){
  const p=productById(id);if(!p)return;
  $("#productDialogContent").innerHTML=`<div class="modal-body">
    <div class="modal-hero"><div class="modal-product-art ${p.tone}">${p.emoji}</div><div><span class="guide-tag">${escapeHtml(p.category)} · SAMPLE REVIEW</span><h2>${escapeHtml(p.name)}</h2><div class="rating">★ ${p.rating.toFixed(1)} <span style="color:#84929c">· ${p.reviews} sample review count</span></div><div class="modal-price">${money(p.price)}</div></div></div>
    <p>${escapeHtml(p.verdict)}</p><h3>Key details</h3><table class="modal-specs">${Object.entries(p.specs).map(([k,v])=>`<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("")}</table>
    <div class="pros-cons"><div><h4>＋ Things to like</h4><ul>${p.pros.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul></div><div><h4>− Things to consider</h4><ul>${p.cons.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul></div></div>
    <p class="modal-disclaimer">Transparency note: this is demo copy and illustrative data created for a sample website. It is not a verified hands-on review, real customer rating, or live retailer offer.</p>
    <button class="button button-primary" data-modal-save="${p.id}">${state.saved.has(p.id)?"♥ Saved to shortlist":"♡ Save to shortlist"}</button>
  </div>`;
  $("#productDialog").showModal();
}
function showCompare(){
  const chosen=[...state.compare].map(productById).filter(Boolean);
  if(chosen.length<2){toast("Choose at least two products to compare.");return}
  const rows=[["Price",p=>money(p.price)],["Rating (sample)",p=>`★ ${p.rating.toFixed(1)}`],["Category",p=>p.category],["Best for",p=>p.specs.BestFor],["Key features",p=>p.features.join(", ")]];
  $("#compareDialogContent").innerHTML=`<div class="modal-body"><span class="guide-tag">SIDE-BY-SIDE</span><h2>Compare your shortlist</h2><p>Compare the sample details below. Prices, ratings and specifications are illustrative.</p><div class="compare-table-wrap"><table class="compare-table"><thead><tr><th>Details</th>${chosen.map(p=>`<th>${escapeHtml(p.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label,fn])=>`<tr><td>${label}</td>${chosen.map(p=>`<td>${escapeHtml(fn(p))}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  $("#compareDialog").showModal();
}
$("#productGrid").addEventListener("click",e=>{
  const save=e.target.closest("[data-save]");if(save){const id=save.dataset.save;state.saved.has(id)?state.saved.delete(id):state.saved.add(id);persistSaved();renderProducts();toast(state.saved.has(id)?"Added to saved products":"Removed from saved products");return}
  const view=e.target.closest("[data-view]");if(view)showProduct(view.dataset.view);
});
$("#productGrid").addEventListener("change",e=>{
  const check=e.target.closest("[data-compare]");if(!check)return;
  if(check.checked){if(state.compare.size>=3){check.checked=false;toast("You can compare up to three products.");return}state.compare.add(check.dataset.compare)}else state.compare.delete(check.dataset.compare);
  renderProducts();
});
$("#productDialogContent").addEventListener("click",e=>{
  const b=e.target.closest("[data-modal-save]");if(!b)return;
  const id=b.dataset.modalSave;state.saved.has(id)?state.saved.delete(id):state.saved.add(id);persistSaved();renderProducts();showProduct(id);toast(state.saved.has(id)?"Added to saved products":"Removed from saved products");
});
$("#categoryButtons").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;state.category=b.dataset.category;state.savedOnly=false;renderProducts()});
$("#searchInput").addEventListener("input",e=>{state.query=e.target.value;renderProducts()});
$("#sortSelect").addEventListener("change",e=>{state.sort=e.target.value;renderProducts()});
function resetFilters(){state.category="All";state.query="";state.sort="featured";state.savedOnly=false;$("#searchInput").value="";$("#sortSelect").value="featured";renderProducts()}
$("#clearFilters").addEventListener("click",resetFilters);$("#emptyReset").addEventListener("click",resetFilters);
$("#savedToggle").addEventListener("click",()=>{state.savedOnly=!state.savedOnly;state.category="All";renderProducts();if(state.savedOnly)$("#products").scrollIntoView({behavior:"smooth"})});
$("#compareButton").addEventListener("click",showCompare);
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.close).close()));
["productDialog","compareDialog"].forEach(id=>$("#"+id).addEventListener("click",e=>{if(e.target.id===id)e.target.close()}));
$$("[data-guide-search]").forEach(a=>a.addEventListener("click",()=>{state.query=a.dataset.guideSearch;state.category="All";state.savedOnly=false;$("#searchInput").value=state.query;renderProducts()}));
$("#menuToggle").addEventListener("click",()=>{const nav=$(".main-nav");const open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
$$(".main-nav a").forEach(a=>a.addEventListener("click",()=>{$(".main-nav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false")}));
$("#year").textContent=new Date().getFullYear();
renderProducts();
