# Dell Inventory Management System

## Project Overview

The Dell Inventory Management System is a web-based inventory management application developed using HTML, CSS, and JavaScript. The project manages a catalog of Dell products using a JavaScript array as the primary data structure.

The system allows users to view products, add new products, update existing products, remove products, search products, and check product availability. The application demonstrates the implementation of CRUD operations, JavaScript functions, event handling, arrays, conditionals, and front-end web development concepts.

---

## Objectives

* Manage Dell product inventory using JavaScript arrays.
* Implement CRUD operations.
* Provide a user-friendly interface using HTML and CSS.
* Demonstrate JavaScript event handling.
* Practice conditional statements and array manipulation.
* Integrate HTML, CSS, and JavaScript into a complete web application.

---

## Technologies Used

### HTML

Used for creating the structure of the application.

### CSS

Used for designing the user interface and improving user experience.

### JavaScript

Used for implementing inventory management logic and handling user interactions.

---

## Features

### Display Inventory

Displays all Dell products currently available in the inventory.

### Add Product

Allows users to add a new Dell product to the inventory.

### Update Product

Allows users to modify an existing product name.

### Remove Product

Allows users to remove products using a dropdown selection menu.

### Check Availability

Checks whether a product exists in the inventory and displays its stock status.

### Search Inventory

Provides search suggestions and filters products dynamically.

### Dashboard

Displays:

* Total Products
* Available Products
* Out of Stock Products

---

## Data Structure Used

The project uses a JavaScript array to store product names.

Example:

var inventory = [
"Dell Inspiron 15",
"Dell XPS 13",
"Dell Latitude 5440",
"Dell Alienware M16",
"Dell Vostro 3520"
];

Each element in the array is a string representing a Dell product.

---

## CRUD Operations

### Create

Adds a new product using the push() method.

### Read

Displays inventory using loops and DOM manipulation.

### Update

Modifies product names using array indexing.

### Delete

Removes products using splice().

---

## Functions Used

### displayInventory()

Displays all products.

### updateDashboard()

Updates dashboard statistics.

### addProduct()

Adds a product.

### removeProduct()

Removes a selected product.

### updateProduct()

Updates an existing product.

### checkAvailability()

Checks stock status.

### searchInventory()

Filters products based on search input.

### loadSuggestions()

Creates search suggestions.

### loadRemoveDropdown()

Populates the remove-product dropdown.

---

## Event Handling

The application uses button click events and keyboard input events to perform inventory operations.

Examples:

* Add Product Button
* Update Product Button
* Remove Product Button
* Check Stock Button
* Search Input Keyup Event

---

## Testing Results

### Test Case 1.1

Load application with initial products.

Expected Result:
All products are displayed.

Result:
Passed

### Test Case 1.2

Add a new product.

Expected Result:
Product appears in inventory.

Result:
Passed

### Test Case 1.3

Remove a product.

Expected Result:
Product is removed from inventory.

Result:
Passed

### Test Case 4.1

Search for an existing product.

Expected Result:
In Stock message displayed.

Result:
Passed

### Test Case 4.2

Search for a non-existing product.

Expected Result:
Out Of Stock message displayed.

Result:
Passed

---

## Learning Outcomes

* JavaScript Arrays
* JavaScript Functions
* Event Handling
* CRUD Operations
* DOM Manipulation
* Conditional Statements
* HTML/CSS/JavaScript Integration
* Problem Solving

---

## Conclusion

The Dell Inventory Management System successfully manages Dell products using JavaScript arrays and provides an interactive user interface for inventory operations. The project fulfills all functional and technical requirements while demonstrating fundamental web development and JavaScript concepts.
