const categories=[
 {id:"ai",icon:"✦",name:"AI i tehnologija",desc:"Promptovi, AI vodiči i alati"},
 {id:"business",icon:"◈",name:"Digitalno poslovanje",desc:"Digitalni proizvodi i edukacija"},
 {id:"design",icon:"✧",name:"Dizajn i kreativnost",desc:"Canva, šabloni i vizuelni alati"},
 {id:"love",icon:"♡",name:"Ljubav i odnosi",desc:"Komunikacija i partnerski odnosi"},
 {id:"growth",icon:"❋",name:"Lični razvoj",desc:"Manifestacija, zahvalnost i dnevnici"},
 {id:"health",icon:"❀",name:"Zdravlje i navike",desc:"Zdravije navike i svakodnevni vodiči"},
 {id:"rights",icon:"§",name:"Prava građana",desc:"Informativni i praktični vodiči"}
];
const products=[
 {id:"relationship-10",category:"love",subcategory:"AI promptovi",title:"10 promptova za zdrav ljubavni odnos",description:"Početni paket promptova za promišljanje o odnosima i komunikaciji.",format:"Digitalni paket",status:"U pripremi"},
 {id:"relationship-30",category:"love",subcategory:"AI promptovi",title:"30 promptova za zdrav ljubavni odnos",description:"Prošireni paket promptova za rad na partnerskim odnosima.",format:"Digitalni paket",status:"U pripremi"},
 {id:"relationship-40",category:"love",subcategory:"AI promptovi",title:"40 promptova za zdrav ljubavni odnos",description:"Napredniji paket promptova za teme ljubavi i odnosa.",format:"Digitalni paket",status:"U pripremi"},
 {id:"relationship-80",category:"love",subcategory:"AI promptovi",title:"80 promptova za zdrav ljubavni odnos",description:"Najobimniji paket iz serije promptova za ljubavne odnose.",format:"Digitalni paket",status:"U pripremi"},
 {id:"relationship-free",category:"love",subcategory:"Besplatni sadržaji",title:"Besplatni sadržaj – ljubav i odnosi",description:"Besplatni uvodni materijal povezan sa paketima promptova.",format:"Besplatni materijal",status:"Potrebna dorada"},
 {id:"ai-100",category:"ai",subcategory:"AI promptovi",title:"100 AI uputa – Manifestacija i materijalizacija",description:"Promptovi na temu manifestacije, materijalizacije i zakona univerzuma.",format:"Digitalni paket",status:"U pripremi"},
 {id:"digital-system",category:"business",subcategory:"Edukacija",title:"Sistem digitalnog proizvoda",description:"Edukativni sistem organizovan u početni, srednji i napredni nivo.",format:"Edukativni program",status:"U pripremi"},
 {id:"canva-beginner",category:"design",subcategory:"Vodiči",title:"Canva vodič za početnike",description:"Vodič za upoznavanje Canve i početak samostalnog dizajniranja.",format:"Digitalni vodič",status:"U pripremi"},
 {id:"eps-pack",category:"rights",subcategory:"Informativni vodiči",title:"Digitalni paket – EPS",description:"Informativni materijal o temi EPS-a. Sadržaj i obim biće precizirani.",format:"Digitalni paket",status:"U pripremi"},
 {id:"citizen-protection",category:"rights",subcategory:"Informativni vodiči",title:"Zaštita građana od tužbi",description:"Informativni vodič čiji će sadržaj i pravni okvir biti dodatno provereni.",format:"Digitalni vodič",status:"U pripremi"},
 {id:"weight-after-40",category:"health",subcategory:"Vodiči",title:"Mršavljenje posle 40",description:"Vodič o navikama i pristupu regulisanju telesne težine posle 40. godine.",format:"Digitalni vodič",status:"U pripremi"},
 {id:"gratitude-journal",category:"growth",subcategory:"Dnevnici",title:"Dnevnik zahvalnosti i manifestacije",description:"Dnevnik za beleženje zahvalnosti, namera i ličnih refleksija.",format:"Radna sveska",status:"U pripremi"}
];
const categoryGrid=document.querySelector("#categoryGrid");
const filterRow=document.querySelector("#filterRow");
const productGrid=document.querySelector("#productGrid");
const searchInput=document.querySelector("#searchInput");
const emptyState=document.querySelector("#emptyState");
let activeCategory="all";
function renderCategories(){
 categoryGrid.innerHTML=categories.map(c=>`<a class="category-card" href="#proizvodi" data-category="${c.id}"><span class="category-icon">${c.icon}</span><strong>${c.name}</strong><small>${c.desc}</small></a>`).join("");
 filterRow.innerHTML=[{id:"all",name:"Sve oblasti"},...categories].map(c=>`<button class="filter-button ${c.id===activeCategory?"active":""}" data-filter="${c.id}" type="button">${c.name}</button>`).join("");
 categoryGrid.querySelectorAll("[data-category]").forEach(el=>el.addEventListener("click",()=>setCategory(el.dataset.category)));
 filterRow.querySelectorAll("[data-filter]").forEach(el=>el.addEventListener("click",()=>setCategory(el.dataset.filter)));
}
function renderProducts(){
 const term=searchInput.value.trim().toLocaleLowerCase("sr");
 const shown=products.filter(p=>(activeCategory==="all"||p.category===activeCategory)&&[p.title,p.description,p.subcategory,p.format].join(" ").toLocaleLowerCase("sr").includes(term));
 productGrid.innerHTML=shown.map(p=>{
  const cat=categories.find(c=>c.id===p.category);
  return `<article class="product-card"><div class="product-cover"><span class="cover-symbol">${cat.icon}</span></div><div class="product-info"><span class="product-meta">${cat.name} · ${p.subcategory}</span><h3>${p.title}</h3><p>${p.description}</p><div class="product-bottom"><span class="status">${p.status}</span><span class="price-placeholder">${p.format}</span></div></div></article>`;
 }).join("");
 emptyState.hidden=shown.length!==0;
}
function setCategory(id){activeCategory=id;renderCategories();renderProducts();}
searchInput.addEventListener("input",renderProducts);
renderCategories();renderProducts();
