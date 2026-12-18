// Industry Management System

let products = 120;
let customers = 85;
let employees = 45;
let orders = 12;

console.log("Industry Management System Started!");

function updateDashboard() {
    const productElement = document.getElementById("products");

    if (productElement) {
        productElement.innerText = products;
    }
}

function showWelcome() {
    alert("Welcome to Real-Time Industry Operations Management System!");
}

function checkStock(quantity) {
    if (quantity < 10) {
        alert("LOW STOCK ALERT! Please restock immediately.");
    } else {
        alert("Stock level is normal.");
    }
}

function updateStock(amount) {
    products += amount;

    if (products < 0) {
        products = 0;
    }

    updateDashboard();

    checkStock(products);
}

updateDashboard();
