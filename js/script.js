
// ======================================
// PAWPAL - JAVASCRIPT
// ======================================


// 1. WELCOME MESSAGE AND TIME-BASED GREETING

alert("Welcome to PawPal! Your pet's happiness is our priority.");

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good Morning! Have a pawsome day!";
}
else if (currentHour < 17) {
    greeting.textContent = "Good Afternoon! Happy pet shopping!";
}
else {
    greeting.textContent = "Good Evening! Give your pets some love!";
}


// 2. AUTOMATIC FOOTER YEAR

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// 3. DARK AND LIGHT THEME TOGGLE

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀️ Light Mode";
    }
    else {
        themeButton.textContent = "🌙 Dark Mode";
    }

});


// 4. PRODUCT ARRAY

const products = [

    {
        name: "NutriPaws",
        description: "Nutritious food for happy and healthy pets.",
        price: 499,
        image: "images/food.jpg",
        category: "Food"
    },

    {
        name: "FurFresh",
        description: "Gentle shampoo for a clean and shiny coat.",
        price: 249,
        image: "images/shampoo.jpg",
        category: "Grooming"
    },

    {
        name: "PawToys",
        description: "Fun and colourful toys for your furry friends.",
        price: 199,
        image: "images/toys.jpg",
        category: "Toys"
    },

    {
        name: "FurCare",
        description: "Comfortable grooming brush for everyday care.",
        price: 299,
        image: "images/brush.jpg",
        category: "Grooming"
    },

    {
        name: "CozyPaws",
        description: "A soft and comfortable bed for your pets.",
        price: 899,
        image: "images/bed.jpg",
        category: "Accessories"
    },

    {
        name: "PawSpa",
        description: "Professional grooming service for your pets.",
        price: 599,
        image: "images/grooming.jpg",
        category: "Services"
    }

];


// 5. GENERATE PRODUCT CARDS USING A LOOP

const productContainer = document.getElementById("product-container");

products.forEach(function (product) {

    const card = document.createElement("article");

    card.classList.add("product-card");

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    image.onerror = function () {
        image.alt = product.name + " image unavailable";
    };

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.textContent = "₹" + product.price;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", function () {
        addToCart(product.name);
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(price);
    card.appendChild(button);

    productContainer.appendChild(card);

});


// 6. ADD TO CART FUNCTIONALITY

let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const cartMessage = document.getElementById("cart-message");

function addToCart(productName) {

    cartCount++;

    cartDisplay.textContent = "Cart (" + cartCount + ")";

    cartMessage.textContent =
        productName + " added to your cart!";

}


// 7. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name.length < 3) {

        formMessage.textContent =
            "Name must contain at least 3 characters.";

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }

    if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

        return;

    }

    formMessage.textContent =
        "Thank you! Your enquiry has been validated successfully.";

    contactForm.reset();

});


// 8. BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    }
    else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 9. CONFIRM BEFORE OPENING EXTERNAL LINKS

const externalLinks = document.querySelectorAll(
    'a[target="_blank"]'
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const permission = confirm(
            "You are leaving PawPal. Do you want to continue?"
        );

        if (!permission) {

            event.preventDefault();

        }

    });

});
