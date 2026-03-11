function addToCart(cart, productName, amount) {
    
    if (cart[productName] === undefined) {
        
        cart[productName] = amount;
    } else {
        
        cart[productName] = cart[productName] + amount;
    }
    
    return cart;
}