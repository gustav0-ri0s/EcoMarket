/* Lógica del Carrito de Compras */
const cartKey = 'ecoMarketCart';

function getCart() {
    const cart = localStorage.getItem(cartKey);
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(productId) {
    const cart = getCart();
    const product = products.find(p => p.id === productId);

    if (product) {
        cart.push(product);
        saveCart(cart);
        alert(`¡${product.name} agregado al carrito!`);
    } else {
        console.error('Producto no encontrado');
    }
}

function updateCartBadge() {
    const cart = getCart();
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.textContent = cart.length;
        badge.style.display = cart.length > 0 ? 'inline-block' : 'none';
    }
}

/* Formateo de Moneda */
function formatCurrency(amount) {
    return `S/ ${amount.toFixed(2)}`;
}

/* Inicialización Global */
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});
