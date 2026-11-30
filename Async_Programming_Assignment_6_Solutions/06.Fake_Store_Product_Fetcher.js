// Q6 – E-Commerce Dashboard: Product Card Fetcher
// Run with Node.js 18+ or in a modern browser.
// In a browser, add an element with id="products" to display optional cards.

const API_URL = "https://fakestoreapi.com/products";

async function fetchAndDisplayProducts() {
    try {
        const response = await fetch(API_URL);

        // fetch() does not reject automatically for HTTP error status codes.
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const products = await response.json();

        products.forEach((product) => {
            console.log(`Product: ${product.title}`);
            console.log(`Price: $${product.price}`);
            console.log(`Image: ${product.image}`);
            console.log("------------------------------");
        });

        // Optional bonus: create product cards when running in a browser.
        if (typeof document !== "undefined") {
            const productContainer = document.getElementById("products");

            if (productContainer) {
                products.forEach((product) => {
                    const card = document.createElement("div");
                    const title = document.createElement("h3");
                    const price = document.createElement("p");
                    const image = document.createElement("img");

                    title.textContent = product.title;
                    price.textContent = `$${product.price}`;
                    image.src = product.image;
                    image.alt = product.title;
                    image.style.width = "120px";

                    card.append(image, title, price);
                    productContainer.appendChild(card);
                });
            }
        }
    } catch (error) {
        console.error("Failed to load products. Please try again.", error);
    }
}

fetchAndDisplayProducts();
