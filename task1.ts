function calculateTotal(price: number, quantity: number, discount: number = 0): number {
    const total = price * quantity;
    const discountedTotal = total - discount;
    return discountedTotal;
}

console.log(calculateTotal(100, 2));       
console.log(calculateTotal(50, 5, 20));    

