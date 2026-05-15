const API_URL = 'http://localhost:3000/api/products';
const tableBody = document.querySelector('#tableBody');

const createForm = document.querySelector('#createForm');
const editForm = document.querySelector('#editForm');

const searchInput = document.querySelector('#searchInput');

let productsData = [];
let deleteProductId = null;

/* =========================
    GET PRODUCTS
========================= */
async function getProducts(){
    try {
        const response = await fetch(API_URL);
        const products = await response.json();

        productsData = products;
        renderProducts(products);
        updateCards(products);
    } catch(error){
        console.log(error);
    }
}

/* =========================
    RENDER TABLE
========================= */
function renderProducts(products){
    tableBody.innerHTML = '';

    products.forEach(product => {
        tableBody.innerHTML += `
            <tr>
                <td>${product.id}</td>
                <td>${product.nombre}</td>
                <td>S/ ${product.precio}</td>
                <td class="${
                    product.stock <= 5
                        ? 'text-danger fw-bold'
                        : ''
                }">
                    ${product.stock}
                </td>
                <td>${product.categoria}</td>
                <td>
                    <span class="badge ${
                        product.estado === 'Disponible'
                            ? 'bg-success'
                            : 'bg-danger'
                    }">
                        ${product.estado}
                    </span>
                </td>
                <td>
                    <button
                        class="btn btn-warning btn-sm"
                        onclick='openEditModal(${JSON.stringify(product)})'>
                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="openDeleteModal(${product.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

/* =========================
    UPDATE CARDS
========================= */
function updateCards(products){
    /* TOTAL PRODUCTOS */
    const totalProductos = products.length;

    /* STOCK TOTAL DISPONIBLE */
    const stockDisponible = products
        .filter(product => product.estado === 'Disponible')
        .reduce((total, product) => {
            return total + Number(product.stock);
        }, 0);

    /* STOCK BAJO */
    const stockBajo = products.filter(product => {
        return Number(product.stock) <= 5;
    }).length;

    /* UPDATE UI */
    document.querySelectorAll('.card-box h2')[0].textContent = totalProductos;
    document.querySelectorAll('.card-box h2')[1].textContent = stockDisponible;
    document.querySelectorAll('.card-box h2')[2].textContent = stockBajo;
}

/* =========================
    CREATE PRODUCT
========================= */
createForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const product = {
        nombre: document.querySelector('#nombre').value,
        precio: document.querySelector('#precio').value,
        stock: document.querySelector('#stock').value,
        categoria: document.querySelector('#categoria').value,
        estado: document.querySelector('#estado').value,
        descripcion: document.querySelector('#descripcion').value
    };

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        });

        bootstrap.Modal.getInstance(
            document.querySelector('#createModal')
        ).hide();

        createForm.reset();
        getProducts();

    } catch(error){
        console.log(error);
    }
});

/* =========================
    OPEN EDIT MODAL
========================= */
function openEditModal(product){
    const modal = new bootstrap.Modal(
        document.querySelector('#editModal')
    );

    document.querySelector('#editId').value = product.id;
    document.querySelector('#editNombre').value = product.nombre;
    document.querySelector('#editPrecio').value = product.precio;
    document.querySelector('#editStock').value = product.stock;
    document.querySelector('#editCategoria').value = product.categoria;
    document.querySelector('#editEstado').value = product.estado;
    document.querySelector('#editDescripcion').value = product.descripcion;

    modal.show();
}

/* =========================
    UPDATE PRODUCT
========================= */
editForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.querySelector('#editId').value;

    const updatedProduct = {
        nombre: document.querySelector('#editNombre').value,
        precio: document.querySelector('#editPrecio').value,
        stock: document.querySelector('#editStock').value,
        categoria: document.querySelector('#editCategoria').value,
        estado: document.querySelector('#editEstado').value,
        descripcion: document.querySelector('#editDescripcion').value
    };

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        });

        bootstrap.Modal.getInstance(
            document.querySelector('#editModal')
        ).hide();

        getProducts();

    } catch (error) {
        console.log(error);
    }
});

/* =========================
    OPEN DELETE MODAL
========================= */
function openDeleteModal(id){
    deleteProductId = id;
    const modal = new bootstrap.Modal(
        document.querySelector('#deleteModal')
    );
    modal.show();
}

/* =========================
    DELETE PRODUCT
========================= */
document.querySelector('#deleteModal .btn-danger').addEventListener('click', async () => {
    try {
        await fetch(`${API_URL}/${deleteProductId}`, {
            method: 'DELETE'
        });

        bootstrap.Modal.getInstance(
            document.querySelector('#deleteModal')
        ).hide();

        getProducts();

    } catch (error) {
        console.log(error);
    }
});

/* =========================
    SEARCH PRODUCT
========================= */
searchInput.addEventListener('keyup', () => {
    const text = searchInput.value.toLowerCase();

    const filteredProducts = productsData.filter(product =>
        product.nombre.toLowerCase().includes(text) ||
        product.categoria.toLowerCase().includes(text)
    );
    renderProducts(filteredProducts);
});

/* =========================
    INIT
========================= */
getProducts();