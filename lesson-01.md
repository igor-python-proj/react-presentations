---
theme: default
title: Введение в React — JSX, отличие от обычных страниц с JS и запуск через Vite
favicon: /favicon.svg
info: |
  ## Введение в React

  Что такое React и JSX, чем React отличается от обычных страниц с JS,
  как запустить проект через Vite и что лежит в его папках.

  Материал сверен с документацией React 19.3 (react.dev) и актуальным шаблоном Vite.
transition: slide-left
layout: cover
class: welcome-cover
---

<WelcomeArt />

---
layout: cover
---

# Введение в React

**JSX, чем React отличается от обычных страниц с JS, и запуск через Vite**

<div class="text-lg opacity-70 mt-4">
Актуальная стабильная версия на момент подготовки: <strong>React 19.3</strong> · Vite 8
</div>

---
layout: two-cols
---

# Что разберём

1. **Обычная страница на JS** — как работают привычные HTML + `<script>`.
2. **Идея React** — декларативный UI: описываем экран, а не шаги.
3. **JSX** — разметка внутри JavaScript и её правила.
4. **Запуск проекта** — Vite: создание, установка, `npm run dev`.
5. **Структура проекта** — какие файлы трогать новичку, а какие нет.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center">
    <div class="text-8xl font-extrabold" style="color:#06b6d4">React</div>
    <div class="mt-4 opacity-70">библиотека для построения интерфейсов<br/>из компонентов</div>
  </div>
</div>

---
layout: two-cols
---

# Обычная страница на JS

HTML задаёт статичную разметку, а JavaScript ищет элементы и вручную меняет их содержимое:

<ZoomCode>

```html
<p>Кликнуто: <span id="counter">0</span></p>
<button id="btn">Нажми</button>

<script>
  let count = 0
  const counter = document.querySelector('#counter')

  document.querySelector('#btn').addEventListener('click', () => {
    count++
    counter.textContent = count   // ← обновляем DOM вручную
  })
</script>
```

</ZoomCode>

::right::

### Как это работает

**DOM** — дерево элементов страницы, которое браузер строит из HTML.

- Разметка лежит в **HTML**, данные и логика — в **JS**: они в разных файлах.
- Код сам находит элемент по `id` и сам решает, что поменять на экране.
- Поменялось значение → **ты обязан не забыть** обновить DOM.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Для одной кнопки это просто. Для списка из 100 карточек — уже нет.
</div>

---
layout: two-cols
---

# Где начинаются трудности

- **Синхронизация вручную.** Забыл вызвать `textContent = ...` — экран показал старые данные.
- **Разметка в HTML, данные в JS.** Чтобы вывести список, приходится собирать строки в цикле и вставлять их через `innerHTML`.
- **Дублирование.** Одинаковые карточки, кнопки и блоки копируются в разметке снова и снова.
- **Хрупкие связи.** Опечатка в `id` — и `querySelector` вернёт `null`, ошибок может долго не быть видно.

::right::

<ZoomCode>

```javascript
// собираем список вручную — больно и небезопасно*
const names = ['Айгерим', 'Тимур', 'Айдана']
const list = document.querySelector('#list')
list.innerHTML = names.map(n => `<li>${n}</li>`).join('')
```

</ZoomCode>

<div class="mt-4 text-sm opacity-70">
<code>map</code> — пройти по массиву и собрать новый список.<br/>
*если в данных окажется текст с тегами — он выполнится как разметка
</div>

<div class="mt-6 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Хочется писать интерфейс «как он должен выглядеть при данных X»,
а не «как пошагово менять DOM».
</div>

---
layout: two-cols
class: compact
---

# Идея React: описывай результат, а не шаги

React — библиотека для интерфейсов. Её подход один:

> **UI (экран) = функция от данных**

- Ты описываешь, **что** должно быть на экране при текущих данных.
- Данные изменились → React пересчитывает интерфейс и обновляет **только изменившуюся часть** DOM.

```text
данные изменились
  ──► React пересчитал UI
  ──► обновил нужные узлы DOM
```

::right::

### Тот же экран — из данных

<ZoomCode>

```tsx
const user = { name: 'Айгерим', clicks: 3 }

function App() {
  return <p>{user.name}: кликов {user.clicks}</p>
}
```

</ZoomCode>

<div class="mt-4 text-sm opacity-70">
Поменялись данные <code>user</code> — компонент описывает уже другой экран. DOM вручную при этом править не нужно.
</div>

---
layout: two-cols
class: compact
---

# Компоненты — кирпичики интерфейса

Компонент — это **JavaScript-функция**, которая возвращает разметку:

```tsx
function Greeting() {
  const name = 'Айгерим'
  return <p>Привет, {name}!</p>
}
```

Собираем страницу из компонентов, как конструктор. Этот синтаксис — JSX, о нём следующий слайд:

<ZoomCode>

```tsx
function App() {
  return (
    <div>
      <Greeting />
      <Greeting />
    </div>
  )
}
```

</ZoomCode>

::right::

- Один и тот же компонент можно использовать **много раз**.
- Разметка карточки живёт в одном месте — поправил в одном, изменилось везде.
- Вложенность компонентов читается как «дерево» интерфейса.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Аналогия: страница — не «простыня HTML», а набор карточек, кнопок и форм,
каждая из которых — отдельная функция.
</div>

---
layout: two-cols
---

# Что такое JSX

**JSX** — синтаксическое расширение JavaScript: разметка пишется прямо внутри `.js`/`.jsx`-файла, как будто это HTML:

```tsx
const element = <h1>Привет, React!</h1>
```

Слева — то, что пишет разработчик. Справа — что из этого получается.

::right::

<div class="mt-2 p-4 rounded-xl font-mono text-sm" style="background:rgba(15,23,42,.06)">
React.createElement('h1', null, 'Привет, React!')
</div>

- Так JSX превратится в обычный JavaScript под капотом.
- Вручную `createElement` почти никто не пишет — JSX читается проще.
- JSX **необязателен**, но его поддерживают все рекомендованные React инструменты, включая Vite.
- В современном шаблоне Vite импортировать `React` в файлах не нужно: JSX автоматически превращается в обычный JS.

<div class="mt-4 text-sm opacity-70">
Источник: react.dev/learn — «Writing markup with JSX», «JavaScript in JSX with curly braces»
</div>

---
layout: two-cols
---

# Выражения в JSX: фигурные скобки

Внутри `{ }` можно писать любое **выражение** JavaScript:

<ZoomCode>

```tsx
function Profile() {
  const user = { name: 'Айгерим', level: 3, online: true }
  const clicks = 41
  return (
    <section>
      <h2>{user.name}</h2>
      <p>Уровень: {user.level}</p>
      <p>Кликов будет: {clicks + 1}</p>
      <p>Статус: {user.online ? 'в сети' : 'не в сети'}</p>
    </section>
  )
}
```

</ZoomCode>

::right::

- `{user.name}` — подставится значение из данных.
- `{clicks + 1}` — считается прямо в разметке.
- Тернарник `{cond ? 'да' : 'нет'}` — выбор текста по условию.
- Циклов «for» в JSX нет — списки собирают через `.map(...)` (подробно — в следующих темах).

<div class="mt-6 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Правило простое: в фигурных скобках — выражение JS,
а HTML-подобная часть остаётся разметкой.
</div>

---
layout: two-cols
---

# Правила JSX, о которых надо знать сразу

- `class` нельзя — будет `className`, а `for` превратится в `htmlFor` (слова, которые JS уже использует сам).
- Возвращать можно только **один корневой элемент** — несколько рядом оберни в `<div>` или фрагмент `<></>`.
- Теги без содержимого закрываются сами: `<img src={...} alt="" />`.
- Стили через `style` — объект: внешние `{ }` — значение из JS, внутренние `{ }` — сам объект: `style={{ color: 'red' }}`.
- Комментарии — только в фигурных скобках: `{/* текст */}`.

::right::

```tsx
// ОШИБКА: два корня рядом
return (
  <h1>Заголовок</h1>
  <p>Текст</p>
)
```

```tsx
// ПРАВИЛЬНО: фрагмент — невидимая обёртка
return (
  <>
    <h1>Заголовок</h1>
    <p>Текст</p>
  </>
)
```

---
layout: two-cols
class: compact
---

# Примеры: атрибуты в JSX

**Обычный HTML:**

<ZoomCode>

```html
<label for="email">Почта</label>
<div class="card">Карточка</div>
<p style="color: red">Текст</p>
```

</ZoomCode>

::right::

**JSX в React:**

<ZoomCode>

```tsx
<label htmlFor="email">Почта</label>
<div className="card">Карточка</div>
<p style={{ color: 'red' }}>Текст</p>
```

</ZoomCode>

- `class` и `for` — зарезервированные слова JS: нужны `className` и `htmlFor`.
- `style` — объект: свойство → значение; имена — camelCase: первое слово строчное, остальные с большой (`fontSize`).

---
layout: two-cols
class: compact
---

# Примеры: теги, компоненты, комментарии

**Частые ошибки:**

<ZoomCode>

```tsx
<img src={logo} alt="">
<card />
<div>
  // это не комментарий, а текст
  Привет
</div>
```

</ZoomCode>

::right::

**Правильно:**

<ZoomCode>

```tsx
<img src={logo} alt="" />
<Card />
<div>
  {/* комментарий пишется так */}
  Привет
</div>
```

</ZoomCode>

- Теги без содержимого обязательно закрываются: `<img ... />` — иначе ошибка синтаксиса JSX.
- С большой буквы пишется ваш компонент, со строчной — обычный HTML-тег: `<Card />`, а не `<card />`.
- Комментарий в разметке — только `{/* ... */}`, иначе он станет видимым текстом.
- Здесь `logo` — картинка из `assets`, а `Card` — любой ваш компонент (импорт — на слайде про файлы ниже).

---
layout: two-cols
class: compact
---

# React против обычной страницы

|  | Обычная страница | React |
|---|---|---|
| Где разметка | В HTML | В компонентах (JSX) |
| Как обновляется | Вручную меняем DOM | Описывает экран из данных |
| Повтор блоков | Копипаст в HTML | Один компонент — много раз |
| Связка данных и вида | JS ищет элементы по `id` | Данные рядом с разметкой |

Тот же экран на React — просто разметка из данных:

::right::

<ZoomCode>

```tsx
const clicks = 3

function CounterView() {
  return (
    <section>
      <h2>Счётчик</h2>
      <p>Кликнуто: {clicks}</p>
    </section>
  )
}
```

</ZoomCode>

Никакого `querySelector` и ручного `textContent`: разметка просто описывает экран при текущих данных.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
React не заменяет HTML и CSS — он меняет способ организации интерфейса.
</div>

---
layout: two-cols
class: compact
---

# Что такое Vite и зачем он нужен

**Vite** — локальный сервер для разработки и сборщик проекта:

```text
твой код (JSX, импорты npm-пакетов)
        │
        ▼
Vite + plugin-react превращают его в обычный JS
        │
        ▼
браузер на localhost:5173  (+ HMR: сохранил файл — страница обновилась)
```

- Браузер не понимает JSX — его нужно преобразовать. Это и делает связка **Vite + `@vitejs/plugin-react`** из шаблона.
- В разработке Vite отдаёт файлы браузеру почти как есть, поэтому старт и обновление страницы (HMR) очень быстрые.
- Для публикации Vite собирает проект в статические файлы (`npm run build`).

::right::

<div class="p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
<b>Почему именно Vite?</b><br/>
Документация React 19.3 рекомендует Vite для новых проектов.
</div>

<div class="mt-4 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Vite нужен на всём проекте, а не только для React:
он одинаково работает с обычным JS, TypeScript и фреймворками.
</div>

---
layout: two-cols
class: compact
---

# Создание проекта одной командой

Нужен **Node.js** `^20.19.0` или `>=22.12.0` (Vite 8):

```bash
node -v   # например v24.x
npm -v
```

<div class="p-4 rounded-xl" style="background:rgba(251,191,36,.16)">
<b>Шаг 0 — если <code>node -v</code> не работает:</b> скачай Node.js LTS (версия с долгой поддержкой) с
<b>nodejs.org</b> и установи как обычную программу. Node — JavaScript вне браузера;
<b>npm</b> — менеджер пакетов по списку из <code>package.json</code>.
Vite отдельно не нужен — его поставит команда ниже.
</div>

Дальше — четыре команды:

<ZoomCode>

```bash
npm create vite@latest my-app -- --template react   # создать проект
cd my-app                                            # зайти в папку
npm install                                          # поставить зависимости
npm run dev                                          # запустить dev-сервер
```

</ZoomCode>

::right::

- `npm create vite@latest my-app` — генератор Vite создаст папку проекта; имя папки можно своё.
- `-- --template react` — всё после `--` передаётся генератору: шаблон именно React.
- `npm install` — установить всё из `package.json` (React, Vite, плагины).
- `npm run dev` — поднять сервер, обычно на `http://localhost:5173`.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(52,211,153,.14)">
После <code>npm run dev</code> открой localhost:5173 в браузере —
там уже работает стартовый React-проект.
</div>

---
layout: two-cols
class: compact
---

# Что происходит после `npm run dev`

- Браузер открывает `index.html`, Vite подхватывает скрипты из `src/`.
- Сохраняешь файл — срабатывает **HMR** (обновление без перезагрузки): страница обновляется мгновенно, без сброса введённого.
- Ошибки Vite показывает в терминале и в браузере.

| Команда | Что делает |
|---|---|
| `npm run dev` | dev-сервер (localhost:5173) |
| `npm run build` | сборка для продакшена (`dist/`) |
| `npm run preview` | просмотр собранной версии |
| `npm run lint` | поиск ошибок в коде (oxlint) |

::right::

<div class="p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Основной цикл новичка: <b>1.</b> поправил <code>App.jsx</code> → <b>2.</b> сохранил → <b>3.</b> результат в браузере. Пересборка вручную не нужна.
</div>

---
layout: two-cols
---

# Структура Vite-проекта

<ZoomCode>

```text
my-app/
├── index.html        ← точка входа (страница)
├── package.json      ← зависимости и скрипты
├── vite.config.js    ← настройки Vite + plugin-react
├── .gitignore
├── public/           ← файлы «как есть» (favicon.svg)
└── src/
    ├── main.jsx      ← старт приложения
    ├── App.jsx       ← главный компонент
    ├── App.css       ← стили компонента App
    ├── index.css     ← глобальные стили
    └── assets/       ← картинки, импортируемые из кода
```

</ZoomCode>

::right::

Это **весь** проект после генерации — ничего лишнего: восемь с небольшим файлов, и приложение уже запускается.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Главная точка входа — <code>index.html</code> в корне (не в папке <code>public</code>!),
а весь код приложения живёт в <code>src/</code>.
</div>

---
layout: two-cols
class: compact
---

# Два главных файла: `index.html` и `src/main.jsx`

```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

`index.html` почти пуст: пустая `<div id="root">` — контейнер, куда React «вставит» приложение, и один скрипт с `type="module"` — файл, который может импортировать другие файлы.

::right::

<ZoomCode>

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

</ZoomCode>

- `createRoot(...)` — современный способ запуска React-приложения (React 18+).
- `StrictMode` — помощник разработчика: в режиме разработки подсвечивает потенциальные проблемы.
- `import './index.css'` — стили подключаются обычным импортом.
- `import App from './App.jsx'` — компонент целиком, а `{ StrictMode }` — по имени из пакета React.

---
layout: two-cols
class: compact
---

# Остальные файлы: что трогать, а что нет

- **`src/App.jsx`** — главный компонент, разметка приложения.
- **`src/App.css` / `src/index.css`** — обычные CSS; подключаются импортом.
- **`src/assets/`** — картинки из кода (`import logo from './assets/react.svg'`); пути обработает Vite.
- **`public/`** — файлы «как есть» с корня сайта (`/favicon.svg`), без импорта.
- **`vite.config.js`** — плагин React (`plugins: [react()]`). Новичку не трогать.
- **`.gitignore`** — что не попадать в git (в т.ч. `node_modules`).

::right::

`package.json` — список пакетов и команд проекта:

<ZoomCode>

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "oxlint"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  }
}
```

</ZoomCode>

- `dependencies` — пакеты, нужные приложению для работы.
- Знак `^`: версия `^19.3.1` может обновляться внутри ветки 19.x.

---
layout: center
---

# Первый эксперимент и итог

### Попробуй сам

1. Открой `src/App.jsx` и измени текст заголовка.
2. Сохрани — изменится и страница (это HMR).
3. Нажми кнопку счётчика на стартовой странице — она уже работает из коробки.

### Шпаргалка

```bash
npm create vite@latest my-app -- --template react
cd my-app && npm install && npm run dev
```

### Частые первые ошибки

- Забыл `npm install` — Vite не найдёт пакеты.
- Не установлен Node или версия ниже требуемой (`^20.19.0 || >=22.12.0`).
- Редактируешь не тот файл — страница «не реагирует».

<div class="text-sm opacity-70 mt-6">
Источники: react.dev/learn (React 19.3): Installation, Writing markup with JSX, JavaScript in JSX with curly braces · vite.dev<br/>
Версии шаблона проверены на практике: React 19.3.1, Vite 8 (декабрь 2026)
</div>
