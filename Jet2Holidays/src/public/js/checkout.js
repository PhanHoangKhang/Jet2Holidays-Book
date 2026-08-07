// Render items from cart
const cartContainer = document.getElementById('cart-items')
const totalDisplay = document.getElementById('cart-total')

const items = JSON.parse(localStorage.getItem('cartItems')) || []

function renderCheckout() {
    cartContainer.innerHTML = ''
    let total = 0

    items.forEach(item => {
        const itemTotal = item.price * item.quantity
        total+=itemTotal

        const div = document.createElement('div')
        div.className = 'cart-item'
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <p>${item.title}</p>
            <p>${item.price.toLocaleString()} VND</p>
            <p>x ${item.quantity}</p>
            <p>${itemTotal.toLocaleString()} VND</p>
        `
        cartContainer.appendChild(div)
    })

    totalDisplay.textContent = total.toLocaleString() + " VND";
}

renderCheckout()

// Validation
document.addEventListener('DOMContentLoaded', () => {
    const email = document.getElementById("email");
    const phone = document.getElementById('phone')

    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");

    email.addEventListener('input', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(email.value)) {
            emailError.textContent = "The email address must be in the valid format";
            email.classList.add("invalid");
            email.classList.remove("valid");
            emailError.classList.remove('success')
        }
        else {
            email.classList.remove("invalid");
            email.classList.add("valid");
            emailError.classList.add('success')
        }
    })

    phone.addEventListener('input', () => {
        const phoneRegex = /^0\d{9}$/;

        if(!phoneRegex.test(phone.value)) {
            phoneError.textContent = "Phone number must start with 0 and have 10 digits";
            phone.classList.add("invalid");
            phone.classList.remove("valid");
            phoneError.classList.remove('success')
        }
        else {
            phone.classList.remove("invalid");
            phone.classList.add("valid");
            phoneError.classList.add('success')
        }
    })

})