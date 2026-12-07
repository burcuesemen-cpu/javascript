'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Счётчик кликов
  const clickButton = document.querySelector('#click-button');
  const resetButton = document.querySelector('#reset-counter');
  const clickCount = document.querySelector('#click-count');
  let count = 0;

  clickButton.addEventListener('click', () => {
    count += 1;
    clickCount.textContent = count;
  });

  resetButton.addEventListener('click', () => {
    count = 0;
    clickCount.textContent = count;
  });

  // 2. Фильтрация списка фруктов
  const filterInput = document.querySelector('#filter');
  const fruitItems = document.querySelectorAll('#fruit-list li');
  const filterEmpty = document.querySelector('#filter-empty');

  filterInput.addEventListener('input', () => {
    const searchText = filterInput.value.trim().toLowerCase();
    let visibleItems = 0;

    fruitItems.forEach((item) => {
      const fruitName = item.textContent.toLowerCase();
      const isMatch = fruitName.includes(searchText);
      item.style.display = isMatch ? '' : 'none';
      if (isMatch) visibleItems += 1;
    });

    filterEmpty.hidden = visibleItems !== 0;
  });

  // 3. Создание динамической карточки товара
  const productsContainer = document.querySelector('#products');
  const purchaseMessage = document.querySelector('#purchase-message');

  function createProductCard(name, price, imageUrl) {
    const card = document.createElement('article');
    card.className = 'product-card';

    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = name;
    image.loading = 'lazy';

    const info = document.createElement('div');
    info.className = 'product-info';

    const title = document.createElement('h3');
    title.textContent = name;

    const priceText = document.createElement('p');
    priceText.className = 'product-price';
    priceText.textContent = `${price.toLocaleString('ru-RU')} ₽`;

    const buyButton = document.createElement('button');
    buyButton.type = 'button';
    buyButton.textContent = 'Купить';
    buyButton.addEventListener('click', () => {
      purchaseMessage.textContent = `Товар «${name}» добавлен в корзину (демонстрация).`;
    });

    info.append(title, priceText, buyButton);
    card.append(image, info);
    return card;
  }

  const products = [
    {
      name: 'Наушники',
      price: 3490,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
    },
    {
      name: 'Умные часы',
      price: 5990,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
    },
    {
      name: 'Фотоаппарат',
      price: 24990,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600'
    }
  ];

  // Исправленный адрес изображения для первой карточки.
  products[0].image = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600';

  products.forEach((product) => {
    productsContainer.append(
      createProductCard(product.name, product.price, product.image)
    );
  });

  // 4. Список задач с делегированием событий
  const todoForm = document.querySelector('#todo-form');
  const taskInput = document.querySelector('#task-input');
  const todoList = document.querySelector('#todo-list');
  const todoEmpty = document.querySelector('#todo-empty');

  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    const listItem = document.createElement('li');
    const taskLabel = document.createElement('span');
    taskLabel.textContent = taskText;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Удалить';
    deleteButton.setAttribute('aria-label', `Удалить задачу: ${taskText}`);

    listItem.append(taskLabel, deleteButton);
    todoList.append(listItem);

    taskInput.value = '';
    taskInput.focus();
    updateTodoEmptyMessage();
  });

  // Один обработчик на весь список, а не отдельный обработчик на каждую кнопку.
  todoList.addEventListener('click', (event) => {
    const deleteButton = event.target.closest('.delete-btn');

    if (deleteButton) {
      const listItem = deleteButton.closest('li');
      listItem.remove();
      updateTodoEmptyMessage();
    }
  });

  function updateTodoEmptyMessage() {
    todoEmpty.hidden = todoList.children.length !== 0;
  }
});
