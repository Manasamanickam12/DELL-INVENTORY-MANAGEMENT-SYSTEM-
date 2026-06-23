
var inventory = [
    "Dell Inspiron 15",
    "Dell XPS 13",
    "Dell Latitude 5440",
    "Dell Alienware M16",
    "Dell Vostro 3520"
];


function displayInventory(products) {

    if (!products) {
        products = inventory;
    }

    var inventoryList = document.getElementById("inventoryList");

    inventoryList.innerHTML = "";

    for (var i = 0; i < products.length; i++) {

        var li = document.createElement("li");

        li.textContent = products[i];

        inventoryList.appendChild(li);
    }
}



function updateDashboard() {

    document.getElementById("totalProducts").textContent =
        inventory.length;

    document.getElementById("availableProducts").textContent =
        inventory.length;

    document.getElementById("outOfStockProducts").textContent =
        0;
}


function loadRemoveDropdown() {

    var select =
        document.getElementById("removeProductSelect");

    if (!select) return;

    select.innerHTML = "";

    for (var i = 0; i < inventory.length; i++) {

        var option = document.createElement("option");

        option.value = inventory[i];
        option.textContent = inventory[i];

        select.appendChild(option);
    }
}

// Load Search Suggestions

function loadSuggestions() {

    var suggestions =
        document.getElementById("productSuggestions");

    if (!suggestions) return;

    suggestions.innerHTML = "";

    for (var i = 0; i < inventory.length; i++) {

        var option = document.createElement("option");

        option.value = inventory[i];

        suggestions.appendChild(option);
    }
}

// Add Product

function addProduct() {

    var product =
        document.getElementById("addProductInput")
        .value
        .trim();

    if (product === "") {

        alert("Please enter a product name");
        return;
    }

    if (inventory.includes(product)) {

        alert("Product already exists");
        return;
    }

    inventory.push(product);

    displayInventory();

    updateDashboard();

    loadRemoveDropdown();

    loadSuggestions();

    document.getElementById("addProductInput").value = "";

    alert("Product Added Successfully");
}

// Remove Product

function removeProduct() {

    var product =
        document.getElementById("removeProductSelect").value;

    if (product === "") {

        alert("Select a product");
        return;
    }

    var confirmDelete =
        confirm("Delete " + product + " ?");

    if (!confirmDelete) {
        return;
    }

    var index =
        inventory.indexOf(product);

    if (index !== -1) {

        inventory.splice(index, 1);

        displayInventory();

        updateDashboard();

        loadRemoveDropdown();

        loadSuggestions();

        alert("Product Removed Successfully");
    }
}

// Update Product

function updateProduct() {

    var oldProduct =
        document.getElementById("oldProductInput")
        .value
        .trim();

    var newProduct =
        document.getElementById("newProductInput")
        .value
        .trim();

    if (oldProduct === "" || newProduct === "") {

        alert("Fill all fields");
        return;
    }

    var index =
        inventory.indexOf(oldProduct);

    if (index === -1) {

        alert("Product not found");
        return;
    }

    inventory[index] = newProduct;

    displayInventory();

    updateDashboard();

    loadRemoveDropdown();

    loadSuggestions();

    document.getElementById("oldProductInput").value = "";
    document.getElementById("newProductInput").value = "";

    alert("Product Updated Successfully");
}

// Check Availability

function checkAvailability() {

    var product =
        document.getElementById("checkProductInput")
        .value
        .trim();

    var result =
        document.getElementById("availabilityResult");

    if (product === "") {

        result.textContent =
            "Please enter a product name";

        result.className = "out-stock";

        return;
    }

    if (inventory.includes(product)) {

        result.textContent =
            product + " is In Stock";

        result.className = "in-stock";

    } else {

        result.textContent =
            product + " is Out Of Stock";

        result.className = "out-stock";
    }
}

// Search Inventory

function searchInventory() {

    var keyword =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    var filteredProducts = [];

    for (var i = 0; i < inventory.length; i++) {

        if (
            inventory[i]
                .toLowerCase()
                .includes(keyword)
        ) {

            filteredProducts.push(
                inventory[i]
            );
        }
    }

    displayInventory(filteredProducts);
}

// Initial Load

window.onload = function () {

    displayInventory();

    updateDashboard();

    loadRemoveDropdown();

    loadSuggestions();
};