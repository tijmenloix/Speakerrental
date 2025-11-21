const products = [
    {
        id: 1,
        name: "HK Audio Premium PRO 12a",
        price: 79.99,
        category: ["audio", "professioneel"],
        image: "img/hkpro121.png",
        beschrijving: "12 inch topkast geschikt voor middel tot grote evenementen."
    },
    {
        id: 2,
        name: "HK Audio Premium PRO 18Sa",
        price: 139.99,
        category: ["audio", "professioneel"],
        image: "img/hkpro181.png",
        beschrijving: "18 inch subkast geschikt voor middel tot grote evenementen."
    },
    {
        id: 3,
        name: "JBL Partybox 120",
        price: 39.99,
        category: ["audio", "partyspeakers"],
        image: "img/partybox120.png",
        beschrijving: "JBL partybox met indrukwekkende lichtshow en 12 uur luisterplezier.",
    },
    {
        id: 4,
        name: "HK Audio Premium Pro SET",
        price: 319.99,
        category: ["audio", "professioneel", "set"],
        image: "img/hkset.png",
        beschrijving: "Heerlijk setje van HK Audio geschikt voor middel tot grote evenementen."
    },
    {
        id: 5,
        name: "JBL Partybox 320",
        price: 49.99,
        category: ["audio", "partyspeakers"],
        image: "img/jbl320.png",
        beschrijving: "De populaire JBL partybox met 18 uur luisterplezier, wielen en krachtige bas."
    },
    {
        id: 6,
        name: "Ayra ComPar Kit 1",
        price: 49.99,
        category: ["licht", "spots"],
        image: "img/Ayra.png",
        beschrijving: "Mobiele 4-par LED-lichtset geschikt voor elke drive-in dj."
    },
    {
        id: 7,
        name: "Devine Onyx 18Sa",
        price: 79.99,
        category: ["audio", "professioneel"],
        image: "img/devine1.png",
        beschrijving: "18 inch subkast geschikt voor middelgrote evenementen."
    },
    {
        id: 8,
        name: "The Box PA 252",
        price: 89.99,
        category: ["audio", "professioneel"],
        image: "img/thebox.png",
        beschrijving: "15 inch fullrange kast geschikt voor kleine tot middelgrote evenementen."
    },
    {
        id: 9,
        name: "Pioneer DDJ-FLX6",
        price: 69.99,
        category: ["extra", "controllers"],
        image: "img/flx6.png",
        beschrijving: "4 kanaals dj-controller van Pioneer."
    },
    {
        id: 10,
        name: "The Box PA 252 SET",
        price: 159.99,
        category: ["professioneel", "set"],
        image: "img/theboxSET.png",
        beschrijving: "Leuk setje voor je verjaardag of gewoonweg met de vrienden aan het zwembad."
    },
    {
        id: 11,
        name: "E 835-S Microfoon Sennheiser",
        price: 19.99,
        category: ["audio", "microfoons"],
        image: "img/microfoon.jpg",
        beschrijving: "Dynamische microfoon met een hele <br>goede klankweergave."
    }
];


/*-----------------------------------PRODUCTEN-----------------------------------------------------*/


const productList = document.getElementById("product-list");
let currentCategory = "all";

function renderProducts() {
    productList.innerHTML = "";

    productList.style.display = "flex";
    productList.style.flexWrap = "wrap";
    productList.style.justifyContent = "flex-start";


    let filtered = products;
    if (currentCategory !== "all") {
        filtered = products.filter(p => {
            return p.category.includes(currentCategory)
        });
    }
    if (filtered.length === 0) {
        productList.innerHTML = "<p>Geen producten in deze categorie.</p>";
        return;
    }
    filtered.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
                <img src=${p.image} alt="foto" class="productfoto">
                <h3 class="naam">${p.name}</h3>
                <p class="beschrijving">${p.beschrijving}</p>
                <p class="prijs">€${p.price}/weekend</p>
                <h3 class="bestel" data-id="${p.id}"><img src="/img/shoppingwit.png" alt="winkelmand"></h3>
                
            `;

        div.style.boxSizing = "border-box";
        div.style.border = "2px solid black";
        div.style.width = "300px";
        div.style.height = "420px";
        div.style.margin = "20px";
        div.style.padding = "10px 20px 10px 20px";


        productList.appendChild(div);
    });
}

function updateCounter() {
    const counter = document.querySelector("#counter");
    counter.innerText = getCart().reduce((t, p) => t + p.quantity , 0);
}

document.addEventListener("click", (e) => {
    if (e.target.matches("span[data-category]")) {
        currentCategory = e.target.dataset.category;
        document.querySelectorAll("span[data-category]").forEach(s => s.classList.remove("active"));
        document.querySelectorAll(`span[data-category="${currentCategory}"]`)
            .forEach(s => s.classList.add("active"));

        renderProducts();
    }
});


const sortSelect = document.getElementById("sortSelect");

const originalProducts = [...products]

function sortProducts() {
    const sort = sortSelect.value;

    if (sort === "prijslaaghoog") {
        products.sort((a, b) => a.price - b.price);
    } else if (sort === "prijshooglaag") {
        products.sort((a, b) => b.price - a.price);
    } else if (sort === "none") {
        products.length = 0;
        products.push(...originalProducts)
    } else if (sort === "alfabetisch") {
        products.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts();
}

sortSelect.addEventListener("change", sortProducts);


function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
function saveCart(cart){
    localStorage.setItem("cart", JSON.stringify(cart));
}
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    let cart = getCart();

    // Bestaat product al?
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1  // nieuw item krijgt quantity
        });
    }

    saveCart(cart);
    updateCounter();
    melding("Toegevoegd aan huurlijst!");
}

function melding (message) {
    const toast = document.getElementById("toast")
    toast.textContent = message;

    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1500);
}

const modal = document.getElementById("product-modal");
const modalImage = document.getElementById("modal-image");
const modalName = document.getElementById("modal-name");
const modalDescription = document.getElementById("modal-description");
const modalPrice = document.getElementById("modal-price");
const closeModal = document.querySelector(".close");


// Klik op productkaart → modal openen
document.addEventListener("click", (e) => {
    const productDiv = e.target.closest(".product");
    const bestelBtn = e.target.closest(".bestel");


    if (bestelBtn) {
        // Als je op bestel klikt, voeg product direct toe
        const id = Number(bestelBtn.dataset.id);
        addToCart(id);
        return; // voorkomt dat modal opent
    }

    if (productDiv) {
        const id = Number(productDiv.querySelector(".bestel").dataset.id);
        const product = products.find(p => p.id === id);
        if (!product) return;

        modalImage.src = product.image;
        modalName.textContent = product.name;
        modalDescription.textContent = product.beschrijving;
        modalPrice.textContent = "€" + product.price + "/weekend";

        modal.style.display = "block";
    }
});

// Sluit modal
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Sluit modal bij klikken buiten content
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

updateCounter();
renderProducts();