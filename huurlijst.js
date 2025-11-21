function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
function updateCounter() {
    const counter = document.querySelector("#counter");
    counter.innerText = getCart().reduce((t, p) => t + p.quantity, 0);
}
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

/* -------------------- RENDER CART -------------------- */

const cartList = document.getElementById("cart-list");

function renderCart() {
    const cart = getCart();
    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = "<p>Je winkelmand is leeg.</p>";
        document.getElementById("totaal-prijs").textContent =
            "Totaalprijs: €0.00";
        return;
    }

    cart.forEach(p => {
        const div = document.createElement("div");
        div.className = "cartItem";
        div.innerHTML = `
            <img class="huurlijstfoto" src="${p.image}" alt="foto">
            <h3 class="huurlijstnaam">${p.name}</h3>
            <p class="beschrijvinghuurlijst">${p.beschrijving}</p>
            <p class="aantal">Aantal: ${p.quantity}</p>
            <p class="huurlijstprijs">x ${p.price} = <span class="bold">€${(p.price * p.quantity).toFixed(2)}/weekend</span></p>
            <button class="toevoegen" data-id="${p.id}">+</button>
            <p class="slash">/</p>
            <button class="verwijder" data-id="${p.id}">-</button>
        `;
        cartList.appendChild(div);
    });

    const total = calculateTotal(cart);
    document.getElementById("totaal-prijs").textContent =
        "Totaalprijs: €" + total.toFixed(2);
}

/* -----------------------TOTAAL-----------------------------*/

function calculateTotal(cart) {
    let total = 0;

    cart.forEach(p => {
        total += p.price * p.quantity;
    });

    return total;
}

/* -------------------- VERWIJDEREN (–1) -------------------- */

function removeProduct(id) {
    let cart = getCart();
    const product = cart.find(p => p.id === id);

    if (!product) return;

    if (product.quantity > 1) {
        product.quantity -= 1;
    } else {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart(cart);
    updateCounter();
    renderCart();
    melding("Verwijderd!");
}

function addProduct(id){
    let cart = getCart();
    const product = cart.find(p => p.id === id);

    if (!product) return;

    if (product.quantity >= 1) {
        product.quantity = product.quantity + 1;
    } else {
        cart = cart.filter(p => p.id !== id);
    }
    saveCart(cart);
    updateCounter();
    renderCart();
    melding("Toegevoegd!");
}

/* -------------------- CLICK EVENT -------------------- */

document.addEventListener("click", (e) => {
    const btn = e.target.closest(".verwijder");
    if (btn) {
        removeProduct(Number(btn.dataset.id));
    }
});
document.addEventListener("click", (e) => {
    const btn2 = e.target.closest(".toevoegen");
    if (btn2) {
        addProduct(Number(btn2.dataset.id));
    }
})

/* -------------------- MELDING -------------------- */

function melding(message) {
    const toast = document.getElementById("toast2");
    toast.textContent = message;

    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1500);
}


document.getElementById("bestellen-btn").addEventListener("click", () => {
    const cart = getCart();
    if (cart.length === 0) {
        melding("Niets in het winkelmandje.");
        return;
    }

    let tekst = "Beste,\n\nIk wil graag de volgende producten huren:\n\n";

    cart.forEach(p => {
        tekst += `• ${p.name} (x${p.quantity}) - €${p.price}/weekend\n`;
    });

    const total = calculateTotal(cart);
    tekst += `\nTotaalprijs: €${total.toFixed(2)}\n\n`;
    tekst += "Met vriendelijke groeten";

    const mailto = `mailto:tijmenloix@icloud.com?subject=Nieuwe Huur Aanvraag&body=${encodeURIComponent(tekst)}`;
    window.location.href = mailto;
});
/* -------------------- START -------------------- */

renderCart();
updateCounter();