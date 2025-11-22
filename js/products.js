document.addEventListener('DOMContentLoaded', () => {
    const productContainer = document.getElementById('products-grid');
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');

    // Función para renderizar productos
    function renderProducts(productsToRender) {
        productContainer.innerHTML = '';

        if (productsToRender.length === 0) {
            productContainer.innerHTML = '<div class="col-12 text-center"><p>No se encontraron productos.</p></div>';
            return;
        }

        productsToRender.forEach(product => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-4 mb-4';
            col.innerHTML = `
                <div class="card product-card h-100">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text text-muted">${product.category}</p>
                        <p class="price">${formatCurrency(product.price)}</p>
                        <div class="mt-auto">
                            <a href="producto-detalle.html?id=${product.id}" class="btn btn-outline-primary w-100 mb-2">Ver Detalle</a>
                            <button onclick="addToCart(${product.id})" class="btn btn-primary w-100">Agregar al Carrito</button>
                        </div>
                    </div>
                </div>
            `;
            productContainer.appendChild(col);
        });
    }

    // Función de filtrado
    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const categoryValue = categoryFilter.value;

        const filtered = products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm);
            const matchesCategory = categoryValue === 'all' || product.category === categoryValue;
            return matchesSearch && matchesCategory;
        });

        renderProducts(filtered);
    }

    // Event Listeners
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);

    // Renderizado inicial
    renderProducts(products);
});
