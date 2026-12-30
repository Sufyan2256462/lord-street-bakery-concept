const products=[
 {id:1,name:"Meat & Potato Pie",cat:"Pies",price:3.50,img:"assets/pies.jpg",desc:"The counter classic. Pies are brought in from a local supplier, as reported at opening."},
 {id:2,name:"Cream Cake Selection",cat:"Cakes",price:3.00,img:"assets/cakes.jpg",desc:"Cream cakes from the daily counter — the range people queue for in the morning."},
 {id:3,name:"Millionaire's Shortbread",cat:"Cakes",price:2.80,img:"assets/cakes.jpg",desc:"Traybake favourite, handmade in-store like almost everything on the counter."},
 {id:4,name:"Custard Slice",cat:"Cakes",price:2.50,img:"assets/hero.jpg",desc:"A proper bakery custard slice — mentioned by customers in the first weeks."},
 {id:5,name:"Iced Bun",cat:"Buns & Sandwiches",price:2.50,img:"assets/buns.jpg",desc:"Glossy iced buns, part of the opening-day range of iced buns and cakes."},
 {id:6,name:"Fresh Sandwich",cat:"Buns & Sandwiches",price:3.50,img:"assets/buns.jpg",desc:"Made for the lunch end of the short day, before the 2pm close."},
];
const grid=document.getElementById('grid'),empty=document.getElementById('empty');
const basket=new Map();
let filter='all';
function render(){
 const q=document.getElementById('search').value.toLowerCase();
 const list=products.filter(p=>(filter==='all'||p.cat===filter)&&(p.name+' '+p.cat+' '+p.desc).toLowerCase().includes(q));
 grid.innerHTML=list.map(p=>`<article class="card-item">
   <img src="${p.img}" alt="AI-generated concept image for ${p.name}">
   <div class="card-body"><span class="tag">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p>
   <div class="price-row"><span class="price">£${p.price.toFixed(2)} <small>demo price</small></span>
   <button class="add" data-add="${p.id}">Add to basket</button></div></div></article>`).join('');
 empty.hidden=list.length>0;
 grid.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const id=+b.dataset.add;basket.set(id,(basket.get(id)||0)+1);renderBasket();});
}
function renderBasket(){
 const items=[...basket.entries()];
 document.getElementById('basketCount').textContent=items.reduce((s,[,n])=>s+n,0);
 document.getElementById('basketItems').innerHTML=items.length?items.map(([id,n])=>{const p=products.find(x=>x.id===id);
  return `<li><span>${p.name}<br><small>£${p.price.toFixed(2)} demo</small></span>
  <span class="qty"><button data-dec="${id}" aria-label="Remove one">−</button> ${n} <button data-inc="${id}" aria-label="Add one">+</button></span></li>`}).join('')
  :'<li>Your demo basket is empty — add something tasty.</li>';
 document.getElementById('basketTotal').textContent='£'+items.reduce((s,[id,n])=>s+products.find(p=>p.id===id).price*n,0).toFixed(2);
 document.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const id=+b.dataset.inc;basket.set(id,basket.get(id)+1);renderBasket();});
 document.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const id=+b.dataset.dec;const n=basket.get(id)-1;n<=0?basket.delete(id):basket.set(id,n);renderBasket();});
}
document.getElementById('search').addEventListener('input',render);
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));
 b.classList.add('active');filter=b.dataset.filter;render();});
const drawer=document.getElementById('drawer');
document.getElementById('openBasket').onclick=()=>{drawer.hidden=false;};
document.getElementById('closeBasket').onclick=()=>{drawer.hidden=true;};
document.getElementById('checkoutBtn').onclick=()=>{
 document.getElementById('checkoutMsg').textContent=basket.size
  ?'Demo checkout complete — no payment taken, no order sent. On a real site this would reserve your items for collection.'
  :'Add something to the demo basket first.';};
document.getElementById('preorderForm').addEventListener('submit',e=>{
 e.preventDefault();
 document.getElementById('formMsg').textContent='Demo enquiry recorded on this page only — nothing was sent to the bakery.';
 e.target.reset();});
render();renderBasket();
