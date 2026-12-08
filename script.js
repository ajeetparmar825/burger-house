const products = [
  {id:1,name:"Classic Burger",category:"chicken",price:179,rating:"4.8",tag:"CLASSIC FAVOURITE",desc:"Grilled patty, crisp lettuce, tomato & house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Cheese Burger",category:"cheese",price:199,rating:"4.9",tag:"CHEESY GOODNESS",desc:"Melted cheddar, juicy patty & our signature sauce.",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Double Patty Burger",category:"special",price:279,rating:"5.0",tag:"BEST SELLER",desc:"Two smoky patties stacked with fresh toppings.",image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Crispy Chicken Burger",category:"chicken",price:229,rating:"4.8",tag:"CRUNCH ALERT",desc:"Golden crispy chicken, slaw & creamy mayo.",image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Spicy Mexican Burger",category:"special",price:249,rating:"4.7",tag:"A LITTLE FIRE",desc:"Spicy salsa, jalapeños, cheese & grilled patty.",image:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"BBQ Burger",category:"chicken",price:239,rating:"4.8",tag:"SMOKY & BOLD",desc:"Smoky BBQ glaze, onion rings & tender patty.",image:"https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Veggie Burger",category:"veg",price:169,rating:"4.6",tag:"VEGGIE DELIGHT",desc:"Crispy veggie patty, garden greens & herb mayo.",image:"https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Premium Special Burger",category:"special",price:329,rating:"5.0",tag:"HOUSE SPECIAL",desc:"Our signature loaded burger with premium toppings.",image:"https://images.unsplash.com/photo- burger-placeholder?auto=format&fit=crop&w=700&q=85"}
];
// Use a reliable burger photo for the premium special card.
products[7].image = "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=85";

let cart = [];
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");
let toastTimer;

function renderProducts(filter="all"){
  const visible = products.filter(p => filter==="all" || p.category===filter || (filter==="cheese" && p.id===2));
  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="wishlist" aria-label="Add ${p.name} to wishlist" data-wish="${p.id}">♡</button></div>
      <div class="product-info"><div class="product-title-row"><h3>${p.name}</h3><span class="rating">★ ${p.rating}</span></div>
      <p>${p.desc}</p><div class="product-bottom"><span class="price">₹${p.price}</span><div class="card-actions"><button class="details-btn" data-details="${p.id}" aria-label="View ${p.name} details">DETAILS</button><button class="add-btn" data-add="${p.id}">+ ADD</button></div></div></div>
    </article>`).join("");
}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200)}
function addToCart(id){const product=products.find(p=>p.id===id);const item=cart.find(i=>i.id===id);if(item)item.qty++;else cart.push({...product,qty:1});renderCart();showToast(`${product.name} added to your cart`)}
function changeQty(id,delta){const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);renderCart()}
function removeItem(id){cart=cart.filter(i=>i.id!==id);renderCart();showToast("Item removed")}
function renderCart(){
  const count=cart.reduce((n,i)=>n+i.qty,0), subtotal=cart.reduce((n,i)=>n+i.price*i.qty,0);
  const delivery=subtotal===0?0:(subtotal>=499?0:40), discount=subtotal>=499?Math.min(100,Math.round(subtotal*.2)):0, total=subtotal+delivery-discount;
  document.getElementById("cartCount").textContent=count;document.getElementById("cartTitleCount").textContent=`(${count})`;
  const items=document.getElementById("cartItems"),summary=document.getElementById("cartSummary");
  if(!count){items.innerHTML='<div class="empty-cart"><span>🍔</span><h3>Your cart is hungry!</h3><p>Add a burger to get things rolling.</p><button class="btn btn-primary" id="browseMenu">EXPLORE MENU</button></div>';summary.hidden=true}
  else{items.innerHTML=cart.map(i=>`<div class="cart-item"><img src="${i.image}" alt="${i.name}"><div><h4>${i.name}</h4><small>₹${i.price} each</small><div class="quantity"><button data-qty="${i.id}" data-delta="-1" aria-label="Decrease quantity">−</button><b>${i.qty}</b><button data-qty="${i.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><div><span class="item-price">₹${i.price*i.qty}</span><button class="remove-item" data-remove="${i.id}">Remove</button></div></div>`).join("");summary.hidden=false}
  document.getElementById("subtotal").textContent=`₹${subtotal}`;document.getElementById("delivery").textContent=delivery===0&&subtotal>0?"FREE":`₹${delivery}`;document.getElementById("discount").textContent=`−₹${discount}`;document.getElementById("grandTotal").textContent=`₹${total}`;
}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");cartDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true");document.body.style.overflow=""}

grid.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]"),details=e.target.closest("[data-details]");
  if(add)addToCart(Number(add.dataset.add));
  if(wish){wish.classList.toggle("liked");wish.textContent=wish.classList.contains("liked")?"♥":"♡";showToast(wish.classList.contains("liked")?"Added to wishlist":"Removed from wishlist")}
  if(details){const p=products.find(x=>x.id===Number(details.dataset.details));showToast(`${p.name} • ${p.desc} Price: ₹${p.price}`)}
});
document.getElementById("filters").addEventListener("click",e=>{const btn=e.target.closest(".filter");if(!btn)return;document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter)});
document.getElementById("cartOpen").addEventListener("click",openCart);document.getElementById("cartClose").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",e=>{const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));if(remove)removeItem(Number(remove.dataset.remove));if(e.target.id==="browseMenu"){closeCart();document.getElementById("menu").scrollIntoView({behavior:"smooth"})}});
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!cart.length)return;showToast("Demo checkout only — no payment has been taken.");});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("Thanks for subscribing!");e.target.reset()});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("show"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("show")));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
renderProducts();renderCart();