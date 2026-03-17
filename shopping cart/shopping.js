// Cart array
    var cart = [
      { name: "Laptop", quantity: 1, price: 800 },
      { name: "Phone", quantity: 2, price: 500 },
      { name: "Headphones", quantity: 3, price: 50 }
    ];

    // Calculate total
    function calculateTotal() {
      var sum = 0;
      for (var i = 0; i < cart.length; i++) {
        sum += cart[i].quantity * cart[i].price;
      }
      return sum;
    }

    // Display cart
    function renderCart() {
      var cartList = document.getElementById("cart-items");
      cartList.innerHTML = "";

      for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var li = document.createElement("li");
        li.innerHTML = item.quantity + " × " + item.name + " @ $" + item.price +
          " <button onclick='removeItem(" + i + ")'>Remove</button>";
        cartList.appendChild(li);
      }

      document.getElementById("total").textContent = calculateTotal();
    }

    // Add item
    function addItem() {
      var name = document.getElementById("name").value;
      var quantity = parseInt(document.getElementById("qty").value);
      var price = parseFloat(document.getElementById("price").value);

      if (name && quantity && price) {
        cart.push({ name: name, quantity: quantity, price: price });
        renderCart();
      }
    }

    // Remove item
    function removeItem(index) {
      cart.splice(index, 1);
      renderCart();
    }

    // Initial render
    renderCart();