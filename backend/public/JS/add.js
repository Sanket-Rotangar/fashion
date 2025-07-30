async function add(pid) {
  try {
    // other user ID for testing : '68851c31acf0064ad4c3c1bf'
    const userId = "68851c31acf0064ad4c3c1ef";
    await fetch("/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: userId,
        products: [{ productId: pid, quantity: 1 }],
      }),
    });
    // const data = await response.json();
    // console.log("Product added to cart:", data);
  } catch (err) {
    console.error("Error adding product to cart:", err);
  }
}
// This function is used to add a product to the cart by sending a POST request to the server with the product ID and user ID.
