# Автоматизация тестирования ExpandTesting

Проект содержит автоматизированные UI-тесты для учебного сайта [Expand Testing](https://practice.expandtesting.com).

## Используемые технологии

* TypeScript
* Playwright
* Node.js
* Page Object Model

## Реализованные сценарии

Проект покрывает следующие функциональные области:

* Login
* Inputs
* Forgot Password
* Checkboxes
* Key Presses
* Autocomplete

Всего реализовано 20 автоматизированных тестов.

## Структура проекта

```text
pages/          — Page Object-классы
tests/          — автоматизированные тесты
test-data/      — тестовые данные
```

## Установка

Для установки зависимостей выполните:

```bash
npm install
```

Для установки браузеров Playwright выполните:

```bash
npx playwright install
```

## Запуск всех тестов в Chromium

```bash
npx playwright test --project=chromium
```

## Запуск тестов с отображением браузера

```bash
npx playwright test --project=chromium --headed
```

## Запуск отдельного файла тестов

Пример запуска тестов страницы Login:

```bash
npx playwright test tests/login.spec.ts --project=chromium
```

## Просмотр HTML-отчёта

```bash
npx playwright show-report
```

## Результат выполнения

```text
20 passed
0 failed
```

Все обязательные сценарии, указанные в техническом задании, реализованы и успешно выполняются.

## Покрытые проверки

### Login

* успешный вход с валидными данными;
* вход с невалидным логином и валидным паролем;
* вход с валидным логином и невалидным паролем;
* вход с пустыми полями.

### Inputs

* заполнение всех полей различными типами данных;
* проверка значений в блоке Output;
* очистка всех полей.

### Forgot Password

* валидный email;
* пустое поле;
* email без символа `@`;
* email без локальной части.

### Checkboxes

* активация чекбокса;
* деактивация чекбокса;
* переключение нескольких чекбоксов;
* проверка состояния после перезагрузки страницы.

### Key Presses

Проверены клавиши:

* Escape;
* Control;
* Enter;
* Backspace.

### Autocomplete

* поиск страны Canada;
* выбор варианта из выпадающего списка;
* проверка выбранного значения в поле.
