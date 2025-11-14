Aitkan Diana MT-2405
# **White Bouquet - Wedding Dresses E-commerce**

## **Project Description**

**White Bouquet** is an e-commerce platform where customers can explore and purchase wedding dresses. The website offers various features like filtering products, viewing product details, reading customer reviews, and adding items to the shopping cart.

# **Class Descriptions**

# **1. PRODUCTS Class**

* **Purpose**: This class contains all the product data (i.e., wedding dresses) for the store. Each dress is described by key details such as the name, style, fabric, price, description, image, and customer reviews.
* **Functionality**: It stores all product-related information and is used to dynamically display product details, reviews, and other product information on the website.

### **2. getCart and setCart Classes**

* **Purpose**: These functions manage the cart data stored in the **localStorage**.

  * **`getCart`** retrieves the current items in the shopping cart.
  * **`setCart`** saves the cart items to **localStorage** so that the cart persists across page reloads.
* **Functionality**: They allow the website to keep track of what products are in the cart, even if the user refreshes the page.

### **3. addToCart Class**

* **Purpose**: This function adds a selected product (wedding dress) to the user's shopping cart.
* **Functionality**: When a user selects a product and clicks the "Add to Cart" button, this function ensures that the item is added to the cart. It updates the **localStorage** and the cart item count displayed on the website.

### **4. renderCart Class**

* **Purpose**: This function is responsible for displaying the contents of the shopping cart.
* **Functionality**: It reads the cart data stored in **localStorage** and updates the **Cart** page, showing the products the user has added, along with their details like size and price. If the cart is empty, it shows a message to the user.

### **5. removeFromCart Class**

* **Purpose**: This function removes an item from the shopping cart.
* **Functionality**: When a user clicks on a "Remove" button next to an item in the cart, this function ensures that the product is removed from the cart. It also updates **localStorage** and refreshes the cart display.

### **6. displayQuickView Class**

* **Purpose**: This function displays the details of a product in a **Quick View** modal.
* **Functionality**: When a user clicks the "Quick View" button, this function loads the product's information (like the description, price, reviews, and image) into a modal window. The modal allows users to see all the details without leaving the product list page.

### **7. addReview Class**

* **Purpose**: This function allows users to add a new review for a product.
* **Functionality**: It captures the user's review (including their comment and rating) and adds it to the product's list of reviews. After a review is submitted, the list of reviews is updated and displayed on the product page or in the **Quick View** modal.

## **Other Important Project Features**

* **Quick View**: Users can view product details without navigating away from the main product page. The **Quick View** modal shows key information such as product name, description, price, reviews, and available sizes.
* **Customer Reviews**: Each product has a section where customers can read reviews from previous buyers and submit their own feedback. This helps future customers make informed purchasing decisions.
* **Cart Management**: Users can add, remove, and clear items in their shopping cart. The cart is saved to **localStorage**, ensuring that the cart items persist even after the user reloads the page or returns later.
* **Product Filtering**: Customers can filter products by style or fabric, making it easier to find the perfect dress.


## **Technologies Used**

* **HTML5**: Structure and layout of the website.
* **CSS3**: Styling and design elements, including responsive layouts.
* **JavaScript**: Dynamic functionality, including adding/removing products from the cart, displaying product details in the **Quick View** modal, and managing the shopping cart.
* **localStorage**: Storing cart data so that it persists even when the page is refreshed.

