// Тип для одного заказа
type Order = {
    orderId: string;
    amount: number;
    status: 'pending' | 'shipped' | 'delivered';
};

// Массив заказов
const orders: Order[] = [
    { orderId: 'A001', amount: 100, status: 'pending' },
    { orderId: 'A002', amount: 250, status: 'shipped' },
    { orderId: 'A003', amount: 150, status: 'delivered' },
    { orderId: 'A004', amount: 300, status: 'pending' }
];

// Функция фильтрации по статусу
function filterOrdersByStatus(orders: Order[], status: 'pending' | 'shipped' | 'delivered'): Order[] {
    return orders.filter(order => order.status === status);
}

// Тест
console.log(filterOrdersByStatus(orders, 'pending'));

