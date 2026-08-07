const quantityValue = document.getElementById('quantity-value')
const minusBtn = document.getElementById('minus-btn')
const plusBtn = document.getElementById('plus-btn')

// Adjust the quantity of an item
let count = 1

minusBtn.addEventListener('click', () => {
    if (count > 1) {
        count--;
        quantityValue.textContent = count;
    }
})

plusBtn.addEventListener('click', () => {
    count++
    quantityValue.textContent = count;
})

const addToCartBtn = document.getElementById('add-to-cart-btn')

// Add item to cart
addToCartBtn.addEventListener('click', () => {
    const quantity = parseInt(document.getElementById('quantity-value').innerText);
    const newItem = {
        // include both id and productId for compatibility with server-side mapping
        productId: item._id,
        title: item.title,
        image: item.image,
        price: item.price,
        quantity,
    }

    let cart = JSON.parse(localStorage.getItem('cartItems')) || []

    const existing = cart.find(item => item.title === newItem.title)

    if (existing) {
        existing.quantity+=newItem.quantity
    }
    else {
        cart.push(newItem)
    }
    // save back
    localStorage.setItem("cartItems", JSON.stringify(cart));
})
