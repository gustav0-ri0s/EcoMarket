document.addEventListener('DOMContentLoaded', () => {
    // Obtener ID de la URL
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    const product = products.find(p => p.id === productId);
    const container = document.getElementById('product-detail-container');

    if (product) {
        // Renderizar detalles
        document.getElementById('product-image').src = product.image;
        document.getElementById('product-image').alt = product.name;
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-category').textContent = product.category;
        document.getElementById('product-price').textContent = formatCurrency(product.price);
        document.getElementById('product-description').textContent = product.description;
        document.getElementById('product-origin').textContent = product.origin;

        // Configurar botón de agregar al carrito
        const addBtn = document.getElementById('add-to-cart-btn');
        addBtn.onclick = () => addToCart(product.id);

        // Actualizar título de la página
        document.title = `${product.name} - EcoMarket`;
    } else {
        // Producto no encontrado
        container.innerHTML = `
            <div class="text-center py-5">
                <h2>Producto no encontrado</h2>
                <p>Lo sentimos, el producto que buscas no existe o ha sido eliminado.</p>
                <a href="productos.html" class="btn btn-primary">Volver al catálogo</a>
            </div>
        `;
    }
});
