// ==========================================
// DATA MENU UMKM KAFE
// ==========================================
const menuItems = [
    { id: 1, name: "Aren Latte", category: "coffee", price: 22000, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=60", desc: "Kopi latte dengan sirup aren alami" },
    { id: 2, name: "Cappuccino", category: "coffee", price: 20000, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=60", desc: "Kopi creamy dengan busa halus" },
    { id: 3, name: "Americano", category: "coffee", price: 18000, image: "americano.jpg", desc: "Kopi hitam klasik yang menyegarkan" },
    { id: 4, name: "Iced Butterscotch Tiramisu Latte", category: "coffee", price: 18000, image: "butterscotch.jpg", desc: "Lembutnya buttercream tiramisu sebagai topping susu praline" },
    { id: 5, name: "Matcha Latte", category: "non-coffee", price: 25000, image: "Matcha Latte.jpg", desc: "Minuman matcha Jepang yang creamy" },
    { id: 6, name: "Choco Hazelnut", category: "non-coffee", price: 24000, image: "Choco Hazelnut.jpg", desc: "Cokelat hazelnut yang lezat" },
    { id: 7, name: "Milk Tea Boba", category: "non-coffee", price: 23000, image: "boba milk tea.jpg", desc: "Susu teh dengan boba kenyal" },
    { id: 8, name: "Thai Tea", category: "non-coffee", price: 21000, image: "thai tea.jpg", desc: "Teh Thailand dengan krim kental" },
    { id: 9, name: "Roti Srikaya", category: "food", price: 15000, image: "https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/bb7f1969-adf1-4402-b565-871903609693_dbf90a98-0acd-2f08-0505-b83f77186496.png?auto=format", desc: "Roti lembut isi selai srikaya" },
    { id: 10, name: "Butter Croissant", category: "food", price: 19000, image: "butter.jpg", desc: "Croissant pastry yang renyah dengan lapisan butter" },
    { id: 11, name: "Choco Chips Cookies", category: "food", price: 10000, image: "cookies.jpg", desc: "Cookies renyah dengan taburan choco chip" },
    { id: 12, name: "Almond Croissant", category: "food", price: 22000, image: "almond croissant.jpg", desc: "Croissant dengan taburan gula halus dan almond" }
];

var cart = [];
var favorites = [];
var currentProduct = null;
var currentCategory = 'all';

document.addEventListener('DOMContentLoaded', function() {
    renderMenu(menuItems);
    updateCartCount();
    updateFavCount();
});

function renderMenu(items) {
    var productList = document.getElementById('productList');
    if (!productList) return;
    productList.innerHTML = '';
    if (items.length === 0) {
        productList.innerHTML = '<p style="text-align:center; width:100%; color:#888; padding:20px;">Menu tidak ditemukan</p>';
        return;
    }
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var isFav = favorites.indexOf(item.id) > -1;
        var card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = '<img src="' + item.image + '" alt="' + item.name + '" class="product-img"><button class="fav-btn ' + (isFav ? 'active' : '') + '" data-id="' + item.id + '"><i class="fas fa-heart"></i></button><div class="product-info"><div class="product-name">' + item.name + '</div><div class="product-desc">' + item.desc + '</div><div class="product-price">Rp ' + item.price.toLocaleString('id-ID') + '</div></div><button class="btn-cart-card" onclick="handleAddToCart(' + item.id + ')"><i class="fas fa-plus"></i> Tambah</button>';
        var favBtn = card.querySelector('.fav-btn');
        favBtn.addEventListener('click', function(e) { e.stopPropagation(); toggleFav(parseInt(this.getAttribute('data-id'))); });
        card.addEventListener('click', function(e) { if (!e.target.closest('.fav-btn') && !e.target.closest('.btn-cart-card')) { openModal(parseInt(this.querySelector('.fav-btn').getAttribute('data-id'))); } });
        productList.appendChild(card);
    }
}

function filterCategory(category, btn) {
    currentCategory = category;
    var buttons = document.querySelectorAll('.cat-btn');
    for (var i = 0; i < buttons.length; i++) { buttons[i].classList.remove('active'); }
    btn.classList.add('active');
    if (category === 'all') { renderMenu(menuItems); }
    else {
        var filtered = [];
        for (var i = 0; i < menuItems.length; i++) { if (menuItems[i].category === category) { filtered.push(menuItems[i]); } }
        renderMenu(filtered);
    }
}

var searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
        var term = e.target.value.toLowerCase();
        var filtered = menuItems.filter(function(item) { return item.name.toLowerCase().indexOf(term) > -1; });
        if (currentCategory !== 'all') { filtered = filtered.filter(function(item) { return item.category === currentCategory; }); }
        renderMenu(filtered);
    });
}

function toggleFav(id) {
    var index = favorites.indexOf(id);
    if (index === -1) { favorites.push(id); }
    else { favorites.splice(index, 1); }
    updateFavCount();
    updateFavButtons();
}

function updateFavCount() {
    var favCountEl = document.getElementById('favCount');
    if (favCountEl) { favCountEl.textContent = favorites.length; }
}

function updateFavButtons() {
    var buttons = document.querySelectorAll('.fav-btn');
    for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        var id = parseInt(btn.getAttribute('data-id'));
        if (favorites.indexOf(id) > -1) { btn.classList.add('active'); }
        else { btn.classList.remove('active'); }
    }
}

function toggleFavorites() {
    var favModal = document.getElementById('favModal');
    if (favModal) {
        if (favModal.style.display === 'flex') { favModal.style.display = 'none'; }
        else { renderFavorites(); favModal.style.display = 'flex'; }
    }
}

function closeFavModal() {
    var favModal = document.getElementById('favModal');
    if (favModal) { favModal.style.display = 'none'; }
}

function renderFavorites() {
    var favList = document.getElementById('favList');
    if (!favList) return;
    var favItems = menuItems.filter(function(item) { return favorites.indexOf(item.id) > -1; });
    if (favItems.length === 0) { favList.innerHTML = '<p style="text-align:center; color:#888; padding:20px;">Belum ada menu favorit.</p>'; return; }
    favList.innerHTML = '';
    for (var i = 0; i < favItems.length; i++) {
        var item = favItems[i];
        var card = document.createElement('div');
        card.className = 'product-card';
        card.style.cursor = 'pointer';
        card.onclick = function() { closeFavModal(); openModal(this.querySelector('.fav-btn').getAttribute('data-id')); };
        card.innerHTML = '<img src="' + item.image + '" alt="' + item.name + '" class="product-img"><button class="fav-btn active" data-id="' + item.id + '" onclick="event.stopPropagation(); toggleFav(' + item.id + ')"><i class="fas fa-heart"></i></button><div class="product-info"><div class="product-name">' + item.name + '</div><div class="product-desc">' + item.desc + '</div><div class="product-price">Rp ' + item.price.toLocaleString('id-ID') + '</div></div>';
        favList.appendChild(card);
    }
}

function openModal(id) {
    for (var i = 0; i < menuItems.length; i++) { if (menuItems[i].id === id) { currentProduct = menuItems[i]; break; } }
    if (!currentProduct) return;
    var modalImg = document.getElementById('modalImg');
    var modalName = document.getElementById('modalName');
    var modalPrice = document.getElementById('modalPrice');
    if (modalImg) modalImg.src = currentProduct.image;
    if (modalName) modalName.textContent = currentProduct.name;
    if (modalPrice) modalPrice.textContent = 'Mulai Rp ' + currentProduct.price.toLocaleString('id-ID');
    var isFood = currentProduct.category === 'food';
    var sizeGroup = document.getElementById('sizeGroup');
    var iceGroup = document.getElementById('iceGroup');
    var sugarGroup = document.getElementById('sugarGroup');
    var toppingGroup = document.getElementById('toppingGroup');
    if (sizeGroup) sizeGroup.style.display = isFood ? 'none' : 'block';
    if (iceGroup) iceGroup.style.display = isFood ? 'none' : 'block';
    if (sugarGroup) sugarGroup.style.display = isFood ? 'none' : 'block';
    if (toppingGroup) toppingGroup.style.display = isFood ? 'none' : 'block';
    var sizeInputs = document.getElementsByName('size');
    for (var j = 0; j < sizeInputs.length; j++) { if (sizeInputs[j].value === 'normal') sizeInputs[j].checked = true; }
    var iceInputs = document.getElementsByName('ice');
    for (var j = 0; j < iceInputs.length; j++) { if (iceInputs[j].value === 'less') iceInputs[j].checked = true; }
    var sugarInputs = document.getElementsByName('sugar');
    for (var j = 0; j < sugarInputs.length; j++) { if (sugarInputs[j].value === 'no') sugarInputs[j].checked = true; }
    var toppingChecks = document.querySelectorAll('.topping-check');
    for (var j = 0; j < toppingChecks.length; j++) { toppingChecks[j].checked = false; }
    updateModalPrice();
    var productModal = document.getElementById('productModal');
    if (productModal) { productModal.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}

function closeModal() {
    var productModal = document.getElementById('productModal');
    if (productModal) { productModal.style.display = 'none'; document.body.style.overflow = 'auto'; }
    currentProduct = null;
}

var productModalEl = document.getElementById('productModal');
if (productModalEl) { productModalEl.addEventListener('click', function(e) { if (e.target === this) { closeModal(); } }); }

function updateModalPrice() {
    if (!currentProduct) return;
    var total = currentProduct.price;
    var sizeInputs = document.getElementsByName('size');
    var selectedSize = null;
    for (var i = 0; i < sizeInputs.length; i++) { if (sizeInputs[i].checked) { selectedSize = sizeInputs[i].value; break; } }
    if (selectedSize === 'large') { total += 3000; }
    var toppingChecks = document.querySelectorAll('.topping-check:checked');
    for (var i = 0; i < toppingChecks.length; i++) { total += parseInt(toppingChecks[i].getAttribute('data-price')); }
    var modalTotalPrice = document.getElementById('modalTotalPrice');
    if (modalTotalPrice) { modalTotalPrice.textContent = 'Rp ' + total.toLocaleString('id-ID'); }
}

function handleAddToCart(id) {
    var item = null;
    for (var i = 0; i < menuItems.length; i++) { if (menuItems[i].id === id) { item = menuItems[i]; break; } }
    if (!item) return;
    if (item.category === 'food') {
        var cartItem = { id: Date.now(), productId: item.id, name: item.name, image: item.image, price: item.price, quantity: 1 };
        cart.push(cartItem);
        updateCartCount();
        showNotification('Ditambahkan ke keranjang!');
        return;
    }
    openModal(id);
}

function confirmAddToCart() {
    if (!currentProduct) return;
    var sizeInputs = document.getElementsByName('size');
    var size = 'normal';
    for (var i = 0; i < sizeInputs.length; i++) { if (sizeInputs[i].checked) { size = sizeInputs[i].value; break; } }
    var iceInputs = document.getElementsByName('ice');
    var ice = 'less';
    for (var i = 0; i < iceInputs.length; i++) { if (iceInputs[i].checked) { ice = iceInputs[i].value; break; } }
    var sugarInputs = document.getElementsByName('sugar');
    var sugar = 'no';
    for (var i = 0; i < sugarInputs.length; i++) { if (sugarInputs[i].checked) { sugar = sugarInputs[i].value; break; } }
    var toppings = [];
    var toppingPrice = 0;
    var toppingChecks = document.querySelectorAll('.topping-check:checked');
    for (var i = 0; i < toppingChecks.length; i++) { toppings.push(toppingChecks[i].value); toppingPrice += parseInt(toppingChecks[i].getAttribute('data-price')); }
    var finalPrice = currentProduct.price;
    if (size === 'large') finalPrice += 3000;
    finalPrice += toppingPrice;
    var cartItem = { id: Date.now(), productId: currentProduct.id, name: currentProduct.name, image: currentProduct.image, size: size, ice: ice, sugar: sugar, toppings: toppings, price: finalPrice, quantity: 1 };
    cart.push(cartItem);
    updateCartCount();
    closeModal();
    showNotification('Ditambahkan ke keranjang!');
}

function toggleCart() {
    var sidebar = document.getElementById('cartSidebar');
    var overlay = document.getElementById('cartOverlay');
    if (sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else if (sidebar) {
        sidebar.classList.add('active');
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
        renderCart();
    }
}

function renderCart() {
    var container = document.getElementById('cartItems');
    var totalEl = document.getElementById('cartTotal');
    if (!container || !totalEl) return;
    if (cart.length === 0) { container.innerHTML = '<div class="empty-msg"><i class="fas fa-shopping-bag"></i><p>Keranjang masih kosong.</p></div>'; totalEl.innerText = 'Rp 0'; return; }
    container.innerHTML = '';
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;
        var optionsText = '';
        if (item.size) {
            optionsText = (item.size === 'large' ? 'Large (+3k)' : 'Normal') + ', Es: ' + item.ice + ', Gula: ' + item.sugar;
            if (item.toppings && item.toppings.length > 0) { optionsText += '<br><span style="color:#008C4A;">+ ' + item.toppings.join(', ') + '</span>'; }
        }
        var itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = '<img src="' + item.image + '" alt="' + item.name + '"><div class="cart-item-details"><div class="cart-item-title">' + item.name + '</div><div class="cart-item-options">' + optionsText + '</div><div class="cart-item-price">Rp ' + item.price.toLocaleString('id-ID') + '</div><div class="qty-control"><button class="qty-btn" onclick="updateQty(' + item.id + ', -1)">-</button><span style="font-weight:600; min-width:20px; text-align:center;">' + item.quantity + '</span><button class="qty-btn" onclick="updateQty(' + item.id + ', 1)">+</button><button class="qty-btn delete-btn" onclick="removeItem(' + item.id + ')"><i class="fas fa-trash" style="font-size:12px;"></i></button></div></div>';
        container.appendChild(itemEl);
    }
    totalEl.innerText = 'Rp ' + total.toLocaleString('id-ID');
}

function updateQty(id, change) {
    var item = null;
    for (var i = 0; i < cart.length; i++) { if (cart[i].id === id) { item = cart[i]; break; } }
    if (item) { item.quantity += change; if (item.quantity <= 0) { removeItem(id); } else { updateCartCount(); renderCart(); } }
}

function removeItem(id) {
    var newCart = [];
    for (var i = 0; i < cart.length; i++) { if (cart[i].id !== id) { newCart.push(cart[i]); } }
    cart = newCart;
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    var count = 0;
    for (var i = 0; i < cart.length; i++) { count += cart[i].quantity; }
    var cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) { cartCountEl.textContent = count; }
}

function checkout() {
    if (cart.length === 0) { alert('Keranjang masih kosong!'); return; }
    var message = '*PESANAN KEDAI KOPI ORION*%0A%0A';
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;
        message += '*' + item.name + '*%0A';
        if (item.size) {
            message += 'Size: ' + item.size + '%0A';
            message += 'Es: ' + item.ice + '%0A';
            message += 'Gula: ' + item.sugar + '%0A';
            if (item.toppings && item.toppings.length > 0) { message += 'Topping: ' + item.toppings.join(', ') + '%0A'; }
        }
        message += 'Jumlah: ' + item.quantity + ' x Rp ' + item.price.toLocaleString('id-ID') + '%0A%0A';
    }
    message += '*TOTAL: Rp ' + total.toLocaleString('id-ID') + '*%0A%0AMohon konfirmasi pesanan ini. Terima kasih! :D';
    window.open('https://wa.me/628121818026?text=' + message, '_blank');
}

function showNotification(text) {
    var notification = document.createElement('div');
    notification.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:#2d3436;color:white;padding:12px 24px;border-radius:25px;font-size:14px;font-weight:500;z-index:1000;animation:fadeInUp 0.3s ease;box-shadow:0 4px 15px rgba(0,0,0,0.2);';
    notification.innerText = text;
    document.body.appendChild(notification);
    setTimeout(function() { notification.style.animation = 'fadeOut 0.3s ease forwards'; setTimeout(function() { notification.remove(); }, 300); }, 2000);
}

var style = document.createElement('style');
style.textContent = '@keyframes fadeInUp { from { opacity:0; transform:translate(-50%,20px); } to { opacity:1; transform:translate(-50%,0); } } @keyframes fadeOut { from { opacity:1; transform:translate(-50%,0); } to { opacity:0; transform:translate(-50%,-20px); } }';
document.head.appendChild(style);