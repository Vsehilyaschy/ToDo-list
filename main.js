var form = document.querySelector('#addForm');
var itemsList = document.getElementById('items');
var filter = document.getElementById('filter');

// Добавление новой задачи прослушка события
form.addEventListener('submit', addItem);

// Удаление элемента - прослушка клика
itemsList.addEventListener('click', removeItem);

// Фильтрация списка дел - прослушка ввода
filter.addEventListener('keyup', filterItems);

// 1. Добавление новой задачи
function addItem (event) {
    // Отменяем отправку формы
    event.preventDefault();

    // Находим инпут с текстом для новой задачи
    var newItemInput = document.querySelector('#newItemText');
    // Получаем текст из инпута
    var newItemText = newItemInput.value;

    // Создаём элемент для новой задачи
    var newElement = document.createElement('li');
    newElement.className = 'list-group-item';

    // Добавим текст в новый элемент
    var newTextNode = document.createTextNode(newItemText);
    newElement.appendChild(newTextNode);

    // Создаём кнопку
    var deleteBtn = document.createElement('button');

    // Добавляем текст в кнопку
    deleteBtn.appendChild(document.createTextNode('Удалить'));

    // Добавляем CSS класс в кнопку
    deleteBtn.className = 'btn btn-light btn-sm float-right';

    // Добавляем data атрибут в кнопку
    deleteBtn.dataset.action = 'delete';

    // Помещаем кнопку внутрь тега <li>
    newElement.appendChild(deleteBtn);

    // Добавляем новую задачу в список со всеми задачами
    itemsList.prepend(newElement);

    // Очистим поле добавления новой задачи
    newItemInput.value = '';
}

// Удаление элемента - функция
function removeItem (event) {
    if (event.target.hasAttribute('data-action') && event.target.getAttribute('data-action') =='delete') {
        if (confirm('Удалить задачу?')) {
            event.target.parentNode.remove();
        }
    }
}

// Фильтрация списка дел - функция
function filterItems (event) {
    // Получаем фразу для поиска и переводим её в нижний регистр
    var searchedText = event.target.value;

    // 1. Получаем список всех задач
    var items = itemsList.querySelectorAll('li');

    // 2. Перебираем циклом все найденные теги <li> с задачами
    items.forEach(function (item) {
        // Получаем текст задачи из списка и переводим его в нижний регистр
        var itemText = item.firstChild.textContent.toLowerCase();
        // Проверяем вхождение искомой подстроки в текст задачи
        if (itemText.indexOf(searchedText) != -1) {
            // Если вхождение есть - показываем элемент с задачей
            item.style.display = 'block';
        } else {
            // Если вхождение нет - скрываем элемент с задачей
            item.style.display = 'none';
        }
    })
}