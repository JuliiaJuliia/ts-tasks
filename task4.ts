// Кортеж: [название товара, цена, количество]
type ProductInfo = [string, number, number];

// Пример кортежа
const productInfo: ProductInfo = ['Apple', 10, 5];

// Функция для обновления склада
function updateStock(inventory: Record<string, number>, product: ProductInfo): Record<string, number> {
    const [name, , quantity] = product; // игнорируем цену
    if (inventory[name]) {
        inventory[name] += quantity;
    } else {
        inventory[name] = quantity;
    }
    return inventory;
}

// Пример инвентаря
let inventory: Record<string, number> = {
    'Banana': 10,
    'Apple': 3
};

// Тест
console.log(updateStock(inventory, productInfo)); 

