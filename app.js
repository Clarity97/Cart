// Данные
const cartItemsTag = document.querySelector('#cart-items');
const buyer = { name: "Астелина", bonuses: 120 };
const products = [400, 1000, 600];

// Находим элементы на странице
const nameTag = document.querySelector('#user-name');
const bonusesTag = document.querySelector('#user-bonuses');
const priceTag = document.querySelector('#final-price');
const button = document.querySelector('#calc-btn');

// Функция расчета (твоя, проверенная!)
function calculateOrder(customer, items) {
    let totalPrice = 0;
    for (let item of items) {
        totalPrice += item; 
    }
    let discount = 0;
    if (customer.bonuses > 100) {
        discount = 15;
    } else if (customer.bonuses >= 50) {
        discount = 10;
    }
    return totalPrice * (1 - discount / 100);
}

// Слушаем клик по кнопке
button.addEventListener('click', () => {
    // 1. Выведи имя Астелины в nameTag.textContent
    nameTag.textContent = `${buyer.name}`;

    // 2. Выведи её бонусы в bonusesTag.textContent
    bonusesTag.textContent = `${buyer.bonuses}`;

    // 3. Вызови функцию calculateOrder, сохрани результат в переменную
    let result = calculateOrder(buyer, products);

    // 4. Запиши результат в priceTag.textContent, используя косые кавычки и слово "рублей"
    priceTag.textContent = `${result} рублей`;
});

// 1. Находим новые элементы на странице
const priceInput = document.querySelector('#product-price');
const addButton = document.querySelector('#add-btn');

// 2. Слушаем клик по кнопке "Добавить"
addButton.addEventListener('click', () => {
    // Получаем текст из инпута
    let inputValue = priceInput.value;

    // Проверяем, что инпут не пустой
    if (inputValue !== '') {
        // Превращаем текст в настоящее число
        let newPrice = Number(inputValue);

        // Добавляем это число в наш существующий массив products
        products.push(newPrice);
        // Обновляем список товаров на экране
        cartItemsTag.textContent = products.join('₽, ') + '₽';

        // Очищаем поле ввода, чтобы пользователю было удобно вводить следующий товар
        priceInput.value = '';

        // Выведем массив в консоль, чтобы проверить, добавляются ли товары
        console.log("Текущая корзина:", products);
    }
});

