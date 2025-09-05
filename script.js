const products = document.querySelectorAll('.card-body');
const totalDisplay = document.querySelector('.total');

function updateTotal() {
    let total = 0;
    products.forEach(product => {
        const quantity = parseInt(product.querySelector('.quantity').textContent);
        const unitPrice = parseFloat(product.querySelector('.unit-price').textContent.replace('$', ''));
        total += quantity * unitPrice;
    });
    totalDisplay.textContent = `${total} $`;
}

products.forEach(product => {
    const plusBtn = product.querySelector('.fa-plus-circle');
    const minusBtn = product.querySelector('.fa-minus-circle');
    const quantitySpan = product.querySelector('.quantity');
    const trashBtn = product.querySelector('.fa-trash-alt');
    const heartBtn = product.querySelector('.fa-heart');

    plusBtn.addEventListener('click', () => {
        quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
        updateTotal();
    });

    minusBtn.addEventListener('click', () => {
        let quantity = parseInt(quantitySpan.textContent);
        if (quantity > 0) {
            quantitySpan.textContent = quantity - 1;
            updateTotal();
        }
    });

    trashBtn.addEventListener('click', () => {
        product.remove();
        updateTotal();
    });

    heartBtn.addEventListener('click', () => {
        heartBtn.classList.toggle('text-danger');
    });
});
