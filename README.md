# TypeScript Browser Project

Скелет проекта TypeScript, который запускается в браузере с использованием Webpack.

## Структура проекта

```
game/
├── src/
│   └── index.ts          # Основной TypeScript файл
├── dist/
│   ├── index.html        # HTML страница
│   └── bundle.js         # Сгенерированный бандл (после сборки)
├── package.json          # Конфигурация npm
├── tsconfig.json         # Конфигурация TypeScript
├── webpack.config.js     # Конфигурация Webpack
└── README.md             # Этот файл
```

## Установка

1. Установите зависимости:
```bash
npm install
```

## Команды

- **`npm run dev`** - Запуск dev сервера с горячей перезагрузкой на http://localhost:8080
- **`npm run build`** - Сборка проекта для production
- **`npm run watch`** - Режим watch для разработки

## Начало разработки

1. Запустите сервер разработки:
```bash
npm run dev
```

2. Откройте браузер на `http://localhost:8080`

3. Начните редактировать файлы в папке `src/` - они будут автоматически пересобраны

## Возможности

- TypeScript с strict режимом
- Webpack для сборки и бандлинга
- Webpack Dev Server с горячей перезагрузкой
- Source maps для удобной отладки
- Поддержка DOM API типов

## Изображения и ассеты

- Поместите изображения в папку `src/assets` (или любую другую внутри `src`).
- В TypeScript файлах импортируйте их как модули, например:

```ts
import logo from './assets/logo.svg';

const img = document.createElement('img');
img.src = logo;
document.body.appendChild(img);
```

- Webpack настроен так, чтобы инлайнить маленькие файлы (<= 8kb) и эмитить большие в `dist/assets`.

