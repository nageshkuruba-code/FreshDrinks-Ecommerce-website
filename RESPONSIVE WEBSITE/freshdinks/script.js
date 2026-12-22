


// Empty cart
let cart = [];

let buttons = document.querySelectorAll(".add-cart-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let card = button.closest(".product-card");

        let name = card.querySelector(".card-title").innerText;
        let price = parseInt(card.querySelector(".text-success").innerText.replace("₹", ""));

        cart.push({name: name, price: price});

        document.getElementById("cart-count").innerText = cart.length;

        let items = document.getElementById("cart-items");
        let total = 0;

        items.innerHTML = "";

        cart.forEach(function(item) {
            items.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
            total += item.price;
        });

        document.getElementById("cart-total").innerText = total;

    });

});

// Contact Form
let contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("success-message").innerText =
        "Thank you " + name + "! Your message has been submitted successfully.";

    contactForm.reset();

});
