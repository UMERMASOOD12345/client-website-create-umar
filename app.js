// Products data
const products = [
  {
    id: 0,
    name: "Nike Air Max",
    price: 150,
    img: "https://cdn11.bigcommerce.com/s-orglemg8yb/images/stencil/1280x1280/products/3871/14530/nike-air-max-86-junior-golf-shoes-white__78847.1740865001.jpg?c=1",
    desc: "Iconic air cushioning for ultimate comfort.",
  },
  {
    id: 1,
    name: "Nike Pegasus",
    price: 130,
    img: "https://davesrunning.com/media/catalog/product/cache/5903f1b02eaec521a7b909a058bcebde/rdi/rdi/womens-nike-pegasus-39-dh4072_1.jpg",
    desc: "Versatile running shoe for daily use.",
  },
  {
    id: 2,
    name: "Nike Vaporfly",
    price: 200,
    img: "https://cdn.fleetfeet.com/productFull/products/HQ3504-100_left.jpg",
    desc: "Elite performance for racing.",
  },
  {
    id: 3,
    name: "Nike Jordan 1",
    price: 180,
    img: "https://static.nike.com/a/images/f_auto,cs_srgb/w_1920,c_limit/89c121fc-3d07-4de0-aef6-bcc9c2764a2c/air-jordan-1-2022-lost-and-found-chicago-the-inspiration-behind-the-design.jpg",
    desc: "Classic high-top sneaker.",
  },
  {
    id: 4,
    name: "Nike Dunk Low",
    price: 110,
    img: "https://cdn.runrepeat.com/storage/gallery/product_content/25696/nike-dunk-low-review-21438139-main.jpg",
    desc: "Retro style with modern comfort.",
  },
  {
    id: 5,
    name: "Nike React Element",
    price: 140,
    img: "https://m.media-amazon.com/images/I/61-lc6sCG7L._AC_UY900_.jpg",
    desc: "Responsive foam for all-day wear.",
  },
  {
    id: 6,
    name: "Adidas Ultraboost",
    price: 180,
    img: "https://cdn.shopify.com/s/files/1/0129/6942/files/adidas-womens-ultraboost-light.jpg?v=1682455674",
    desc: "Energy-returning boost technology.",
  },
  {
    id: 7,
    name: "Adidas Samba",
    price: 100,
    img: "https://assets.adidas.com/videos/w_600,f_auto,q_auto/3c259bcd6e2441048460d2e0a3d32123_d98c/Samba_OG_Shoes_White_ID0478_video.jpg",
    desc: "Timeless casual sneaker.",
  },
  {
    id: 8,
    name: "Adidas Campus",
    price: 120,
    img: "https://www.shoepalace.com/cdn/shop/files/c04fa8121f27ced22fae9a0753a9c6c5_2048x2048.jpg?v=1742596689&title=adidas-hq8707-campus-00s-mens-lifestyle-shoes-grey-white",
    desc: "Suede upper for premium feel.",
  },
  {
    id: 9,
    name: "Adidas Stan Smith",
    price: 90,
    img: "https://assets.adidas.com/videos/w_600,f_auto,q_auto/ee8a6977a73b48bdb5ec2713d7c6a289_d98c/Stan_Smith_Shoes_White_M20324_video.jpg",
    desc: "Minimalist tennis classic.",
  },
  {
    id: 10,
    name: "Adidas Yeezy",
    price: 220,
    img: "https://m.media-amazon.com/images/I/51rsAZvOm3L._AC_UY900_.jpg",
    desc: "Innovative design and comfort.",
  },
  {
    id: 11,
    name: "Adidas Gazelle",
    price: 110,
    img: "https://m.media-amazon.com/images/I/518KIUsflZL._AC_UY900_.jpg",
    desc: "Vintage-inspired lifestyle shoe.",
  },
  {
    id: 12,
    name: "Puma Fast-R",
    price: 160,
    img: "https://www.runningshoesguru.com/wp-content/uploads/2023/01/Puma-Fast-R-Nitro-Elite-13-1.jpeg",
    desc: "Speed-focused nitro foam.",
  },
  {
    id: 13,
    name: "Puma Runner",
    price: 90,
    img: "https://runningmagazine.ca/wp-content/uploads/2024/08/24AW_RUN_Fast-RB_Q1_Product_1714.jpg",
    desc: "Affordable everyday runner.",
  },
  {
    id: 14,
    name: "Puma Nitro",
    price: 140,
    img: "https://about.puma.com/sites/default/files/media/news/images/24aw-run-fast-rb-ftw-group-7550-rgb.jpg",
    desc: "Advanced cushioning technology.",
  },
  {
    id: 15,
    name: "Puma Suede",
    price: 80,
    img: "https://i.ebayimg.com/images/g/MlgAAOSwM4xhutOo/s-l1200.jpg",
    desc: "Classic suede sneaker.",
  },
  {
    id: 16,
    name: "Puma RS-X",
    price: 120,
    img: "https://m.media-amazon.com/images/I/51ikyGG7F-L._AC_UY900_.jpg",
    desc: "Chunky retro runner.",
  },
  {
    id: 17,
    name: "Puma Cali",
    price: 100,
    img: "https://m.media-amazon.com/images/I/61yydh-bKFL._AC_UY900_.jpg",
    desc: "Platform style for fashion.",
  },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Slider
const slides = document.querySelector(".slides");
let slideIndex = 0;
function showSlide() {
  slides.style.transform = `translateX(-${slideIndex * 100}%)`;
  slideIndex = (slideIndex + 1) % 3;
}
setInterval(showSlide, 4000);
showSlide();

// Show details
function showDetails(id) {
  const product = products[id];
  document.getElementById("detail-img").src = product.img;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-desc").textContent = product.desc;
  document.getElementById("detail-price").textContent = `$${product.price}`;
  document.getElementById("details-modal").style.display = "flex";
}

function orderBtn() {
  console.log("cart", cart);

  var ref = database.ref("order");
  ref
    .push(cart)
    .then(() => {
      alert("Order place successfully!");
    })
    .catch((error) => {
      console.error("Error: ", error);
    });
  localStorage.clear();
}

// Cart functions
function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...products[id], qty: 1 });
  }
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-items");
  list.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.innerHTML = `
                    <img src="${item.img}" alt="${item.name}">
                    <span>${item.name} - $${item.price} x ${item.qty}</span>
                    <div>
                        <button onclick="changeQty(${index}, 1)">+</button>
                        <button onclick="changeQty(${index}, -1)">-</button>
                        <button onclick="removeFromCart(${index})">Remove</button>
                    </div>
                `;
    list.appendChild(li);
  });
  document.getElementById("cart-total").textContent = `$${total}`;
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty < 1) cart[index].qty = 1;
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Open cart
document.getElementById("cart-icon").addEventListener("click", () => {
  renderCart();
  document.getElementById("cart-modal").style.display = "flex";
});

// Close modal
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Initial update
updateCart();

// Form submit
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Your message has been sent successfully!");
});
