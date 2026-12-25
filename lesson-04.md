---
theme: default
title: State и события — урок 4 месяца 4
favicon: /favicon.svg
info: |
  ## State и события

  События onClick, хук useState и состояние компонента. Каталог студентов
  становится интерактивным: фильтр «Только онлайн», избранное с поднятием
  состояния в App и счётчик избранных. Сквозной пример месяца: каталог студентов.

  Материал сверен с актуальной документацией React (react.dev).
transition: slide-left
layout: cover
class: welcome-cover
---

<WelcomeArt />

---
layout: cover
---

# State и события

**Урок 4 месяца 4 · сквозной проект: каталог студентов**

<div class="text-lg opacity-70 mt-4">
Продолжаем приложение с уроков 1–3 — React · Vite
</div>

---
layout: two-cols
---

# Что разберём

1. **События** — кнопка и обработчик `onClick`.
2. **`useState`** — данные, которые меняются во время работы.
3. **Фильтр** — показываем только онлайн-студентов.
4. **`filter`** — отбираем подходящие элементы массива.
5. **Избранное** — state в `App` и кнопка в карточке.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center">
    <div class="text-8xl font-extrabold" style="color:#f59e0b">state</div>
    <div class="mt-4 opacity-70">память компонента,<br/>которая меняется по действиям</div>
  </div>
</div>

---
layout: two-cols
class: compact
---

# Вспомним урок 3

В конце урока 3 экран строился из данных: массив `students` превращался в карточки через `map`.

<ZoomCode>

```tsx
<main>
  {students.length === 0 && <p>Студентов пока нет</p>}
  {students.map(student => (
    <ProfileCard key={student.id} {...student} />
  ))}
</main>
```

</ZoomCode>

::right::

### Что уже есть и чего не хватает

- Данные — массив в `students.js`, карточки строит `map`, у каждой свой `key`.
- Экран полностью описан данными — но меняются они пока только правкой файла и сохранением (HMR).
- Хотим: кнопку «Только онлайн», кнопку избранного на карточке и счётчик избранных.
- Для этого нужны **события** (реакция на действия пользователя) и **state** (данные, которые меняются из интерфейса).

<div class="mt-4 p-4 rounded-xl" style="background:rgba(245,158,11,.12)">
Экран по-прежнему описывается данными — просто теперь они меняются по клику.
</div>

---
layout: two-cols
class: compact
---

# События: `onClick`

Чтобы компонент реагировал на клик, кнопке передают **функцию-обработчик**. В React имена событий пишутся с маленькой буквы после `on`: `onClick`, `onChange`.

<ZoomCode>

```tsx
function App() {
  function handleClick() {
    console.log('Клик!')
  }

  return (
    <button onClick={handleClick}>
      Нажми меня
    </button>
  )
}
```

</ZoomCode>

::right::

### Как передать обработчик

- `onClick={handleClick}` — правильно: React вызовет функцию при клике.
- `onClick={handleClick()}` — неправильно: функция вызовется сразу при рендере, а на клик попадёт её результат.
- Скобки `()` — это вызов, а без скобок — ссылка на функцию.
- React сам передаёт в обработчик объект события первым аргументом; нам он пока не нужен.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Пока это пример для понимания — в проект обработчики добавим на шаге 1.
</div>

---
layout: two-cols
class: compact
---

# `useState`: минимальный счётчик

`useState` даёт компоненту память: значение сохраняется между рендерами, а функция-сеттер просит React его обновить.

<ZoomCode>

```tsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
  }

  return (
    <button onClick={handleClick}>
      Нажатий: {count}
    </button>
  )
}
```

</ZoomCode>

::right::

### Разбираем по частям

- `useState(0)` — начальное значение: `0`.
- Возвращает пару: `count` — текущее значение, `setCount` — функция, которая его меняет.
- `[count, setCount]` — деструктуризация массива: React возвращает пару «значение и сеттер». Имена придумываем сами, но вторая переменная по соглашению начинается с `set...`.
- `setCount(count + 1)` — просим React заменить значение и перерисовать компонент.
- Можно коротко: `onClick={() => setCount(count + 1)}` — это тоже функция, она вызовется при клике.

<div class="mt-4 text-sm opacity-70">
Это отдельный пример — в проект его не вставляем. Тот же <code>useState</code> сейчас применим к каталогу.
</div>

---
layout: two-cols
class: compact
---

# Зачем нужен state

Если хранить счётчик в обычной переменной, экран не обновится.

<ZoomCode>

```tsx
function Counter() {
  let count = 0

  function handleClick() {
    count = count + 1
    console.log(count) // 1, 2, 3...
  }

  return (
    <button onClick={handleClick}>
      Нажатий: {count}
    </button>
  )
}
```

</ZoomCode>

::right::

### Обычная переменная vs state

- Обычная переменная меняется, но React о ней не знает: экран остаётся прежним.
- `useState` — **память компонента**: React хранит значение между рендерами.
- Вызов сеттера (`setCount`) говорит React: «данные изменились, перерисуй компонент».
- React заново вызывает функцию компонента, берёт новое значение из state и пересобирает JSX.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(245,158,11,.12)">
Клик → <code>setCount</code> → новый рендер → новый JSX на экране.
</div>

---
layout: two-cols
class: compact
---

# Правила `useState`

<ZoomCode>

```tsx
const [count, setCount] = useState(0)

// нельзя: React не увидит изменение
count = count + 1
count++

// можно: новое значение через setter
setCount(count + 1)

// надёжнее: взять предыдущее значение
setCount(prev => prev + 1)
```

</ZoomCode>

::right::

### Что важно запомнить

- `useState` вызываем только на верхнем уровне компонента: не внутри `if`, циклов и вложенных функций.
- State не присваивают напрямую: `count = ...` или `count++` React не замечает. Только `setCount(...)`.
- Начальное значение (`0`) используется один раз — при первом рендере; дальше React берёт сохранённое значение.
- Если новое значение зависит от предыдущего, передай функцию: `setCount(prev => prev + 1)`. `prev` — предыдущее значение state любого типа: число, boolean или массив.
- Сеттер не меняет переменную мгновенно — он запускает рендер с новым значением.

---
layout: two-cols
---

# План: каталог становится интерактивным

1. **`showOnline` и кнопка** — состояние фильтра в `App.jsx`.
2. **`filter`** — вычисляем `visibleStudents`.
3. **Пустой результат** — сообщение, если фильтр никого не нашёл.
4. **Локальное избранное** — пробуем `useState` в `ProfileCard`.
5. **Поднимаем избранное в `App`** — общий массив и счётчик.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center">
    <div class="text-7xl font-extrabold" style="color:#f59e0b">useState</div>
    <div class="mt-4 opacity-70">кнопка «Только онлайн»<br/>звёздочка на карточке<br/>«Избранных: N»</div>
  </div>
</div>

---
layout: two-cols
class: compact
---

# Шаг 1: состояние фильтра в `App`

Добавляем в `App.jsx` состояние `showOnline` и кнопку, которая его переключает.

<ZoomCode>

```tsx
import { useState } from 'react'

// внутри App — до return
const [showOnline, setShowOnline] = useState(false)

function handleToggleOnline() {
  setShowOnline(prev => !prev)
}

// в JSX — перед списком карточек
<button onClick={handleToggleOnline}>
  {showOnline ? 'Показать всех' : 'Только онлайн'}
</button>
```

</ZoomCode>

::right::

### Что здесь происходит

- `import { useState } from 'react'` — хук берём из React; без импорта не заработает.
- `showOnline` — `false` в начале: показываем всех студентов.
- `handleToggleOnline` — обработчик клика; `setShowOnline(prev => !prev)` переключает флаг.
- Надпись на кнопке — тернарник из урока 3: при `true` — «Показать всех», при `false` — «Только онлайн».
- Пока меняется только кнопка; список фильтруем на шаге 2.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 1 — импортируем <code>useState</code>, добавляем state и кнопку в <code>App.jsx</code>.
</div>

---
layout: two-cols
class: compact
---

# Шаг 2: `filter` — только онлайн

`filter` проходит по массиву и оставляет элементы, для которых стрелка вернула `true`. Возвращает **новый массив**.

<ZoomCode>

```tsx
// внутри App — вычисляем при каждом рендере
const visibleStudents = showOnline
  ? students.filter(student => student.online)
  : students

// в JSX — map теперь по visibleStudents
{visibleStudents.map(student => (
  <ProfileCard key={student.id} {...student} />
))}
```

</ZoomCode>

::right::

### `map` и `filter` рядом

- `map` — «превратить все»: из каждого элемента получается новый.
- `filter` — «отобрать подходящие»: остаются только те, где условие `true`.
- `student => student.online` возвращает `true` или `false`; сам объект не меняется.
- `showOnline === false` — берём весь `students`; `true` — только онлайн.
- `visibleStudents` — **вычисляемое значение**, а не state: оно выводится из `students` и `showOnline`. Отдельный `useState` для него не заводим.
- `key` снова сохраняет карточки при переключении фильтра.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 2 — вычисляем <code>visibleStudents</code> и передаём его в <code>map</code>.
</div>

---
layout: two-cols
class: compact
---

# Шаг 3: пустой результат фильтра

`filter` может вернуть пустой массив `[]` — например, если все студенты офлайн. Тогда `map` ничего не нарисует, и покажем сообщение.

<ZoomCode>

```tsx
// было в уроке 3
{students.length === 0 && <p>Студентов пока нет</p>}

// стало: проверяем то, что реально выводим
{visibleStudents.length === 0 && (
  <p>Нет подходящих студентов</p>
)}
```

</ZoomCode>

::right::

### Как это работает

- Проверять нужно `visibleStudents`, а не исходный `students`: фильтр мог скрыть всех.
- `visibleStudents.length === 0` — список на экране пуст.
- Условие `&&` из урока 3: слева `true` — показываем разметку справа.
- Проверка: временно поставь всем `online: false` и включи «Только онлайн» — появится сообщение.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 3 — замени проверку пустого списка на <code>visibleStudents.length === 0</code>.
</div>

---
layout: two-cols
class: compact
---

# Шаг 4: локальное избранное в карточке

Попробуем дать каждой карточке свою кнопку избранного. Для этого в `ProfileCard` появится собственный `useState`.

<ZoomCode>

```tsx
import { useState } from 'react'

// внутри ProfileCard — до return
const [isFavorite, setIsFavorite] = useState(false)

function handleToggleFavorite() {
  setIsFavorite(prev => !prev)
}

// в JSX — после подписи online
<button onClick={handleToggleFavorite}>
  {isFavorite ? '★ В избранном' : '☆ В избранное'}
</button>
```

</ZoomCode>

::right::

### У каждой карточки — своё состояние

- `isFavorite` — своя у каждой карточки: React хранит state каждого экземпляра `ProfileCard` отдельно.
- Нажал на первой — звёздочка поменялась только там, остальные не тронуты.
- `useState(false)` внутри `ProfileCard` — локальное состояние: `App` о нём не знает.
- Пока это проба. На следующем слайде проверим, что с ним происходит при фильтре.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 4 — добавляем <code>useState</code> и кнопку в <code>ProfileCard.jsx</code>.
</div>

---
layout: two-cols
class: compact
---

# Почему локального state мало

Проверь в браузере:

1. Поставь избранное Тимуру — он офлайн.
2. Нажми «Только онлайн» — карточка Тимура исчезла.
3. Нажми «Показать всех» — карточка вернулась, но звёздочка снова пустая.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(248,113,113,.12)">
Карточка исчезла из списка — React убрал её из дерева и забыл её локальный state.
</div>

::right::

### Поднимаем состояние вверх

- Локальный state живёт, пока компонент на экране. Скрыли карточку фильтром — при возврате состояние начинается с начального значения.
- И ещё: «Избранных: N» в `App` не посчитать — `App` не видит `isFavorite` карточек.
- Если данные нужны нескольким компонентам или должны пережить скрытие — state **поднимают вверх**, в общего родителя `App`.
- Карточка получает `isFavorite` (данные вниз) и `onToggle` (событие вверх) через props.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(245,158,11,.12)">
State живёт там, где данные нужны и где их меняют.
</div>

---
layout: two-cols
class: compact
---

# Шаг 5 (1 из 2): избранное в `App`

Теперь массив избранных `id` хранится в `App`. Один обработчик переключает избранное для любой карточки.

<ZoomCode>

```tsx
// внутри App — до return
const [favorites, setFavorites] = useState([])

function toggleFavorite(id) {
  setFavorites(prev =>
    prev.includes(id)
      ? prev.filter(favId => favId !== id)
      : [...prev, id]
  )
}

// в JSX — рядом с кнопкой фильтра
<p>Избранных: {favorites.length}</p>
```

</ZoomCode>

::right::

### Разбираем `toggleFavorite`

- `favorites` — массив `id` избранных, начальное значение `[]`. Счётчик `favorites.length` покажет `0`.
- `prev` — предыдущее значение state (здесь — массив `id`); React передаёт его в стрелку. Так надёжнее, когда новое значение зависит от старого.
- `prev.includes(id)` — уже в избранном? (`true` / `false`)
- `prev.filter(favId => favId !== id)` — убрать этот `id` из массива.
- `[...prev, id]` — добавить `id` в конец; spread массива создаёт новый массив.
- `favorites.push(id)` менять нельзя: React не увидит изменение. Только новый массив через `setFavorites`.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 5 (1 из 2) — добавляем <code>favorites</code>, <code>toggleFavorite</code> и счётчик в <code>App.jsx</code>.
</div>

---
layout: two-cols
class: compact
---

# Шаг 5 (2 из 2): карточка получает избранное

Свой `useState` из `ProfileCard` убираем: теперь `isFavorite` и `onToggle` приходят сверху как props.

<ZoomCode>

```tsx
// App.jsx — вызов карточки в map
<ProfileCard
  key={student.id}
  {...student}
  isFavorite={favorites.includes(student.id)}
  onToggle={() => toggleFavorite(student.id)}
/>
```

</ZoomCode>

<div class="mt-4 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
<code>favorites.includes(student.id)</code> — <code>true</code>, если студент в избранном.
Стрелка <code>() => toggleFavorite(student.id)</code> запоминает <code>id</code> и вызовется при клике.
</div>

::right::

<ZoomCode>

```tsx
// ProfileCard.jsx — без import useState
export function ProfileCard({
  name, group, level, online,
  isFavorite, onToggle,
}) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Группа: {group}</p>
      <p>Уровень: {level}</p>
      {online
        ? <span>в сети</span>
        : <span>не в сети</span>}
      <button onClick={onToggle}>
        {isFavorite ? '★ В избранном' : '☆ В избранное'}
      </button>
    </article>
  )
}
```

</ZoomCode>

---
layout: two-cols
class: compact
---

# Собираем всё в VS Code

Сквозной пример по шагам — каждый шаг соответствует слайдам выше:

1. В `App.jsx` импортируем `useState`, добавляем `showOnline`, `handleToggleOnline` и кнопку фильтра.
2. Там же вычисляем `visibleStudents` через `filter` и передаём его в `map`.
3. Меняем проверку пустого списка на `visibleStudents.length === 0`.
4. В `ProfileCard.jsx` добавляем локальные `isFavorite` и кнопку избранного — это проба.
5. В `App.jsx` добавляем `favorites`, `toggleFavorite(id)`, счётчик и props `isFavorite`/`onToggle` у карточки. В `ProfileCard.jsx` убираем локальный `useState`, кнопка вызывает `onToggle`.

::right::

### После каждого шага

- Сохраняем файл и проверяем экран.
- Кнопка фильтра не реагирует — проверь `onClick={handleToggleOnline}` (без вызова).
- Звёздочка не меняется — проверь, что `isFavorite` и `onToggle` доехали до `ProfileCard`.
- Счётчик стоит на месте — обновляй массив через `setFavorites`, а не `push`.
- Фрагменты на слайдах — части файлов; полные файлы — дальше.

---
layout: two-cols
class: compact
---

# Итоговая структура проекта

```text
src/
  main.jsx             ← из урока 1
  App.jsx              ← state, filter, избранное
  index.css
  data/
    students.js        ← массив объектов
  components/
    ProfileCard.jsx    ← карточка + избранное
  App.css, assets/     ← из шаблона Vite
```

- Новый файл не понадобился: изменения только в `App.jsx` и `ProfileCard.jsx`.
- `students.js` не трогали: фильтр и избранное — это state, а не новые данные.
- State живёт в памяти: после перезагрузки страницы фильтр и избранное сбросятся.

<div class="mt-4 text-sm opacity-70">
Справа — верхняя часть <code>App.jsx</code>: импорты, состояние и функции. Разметка — на следующем слайде.
</div>

::right::

### Финальный `App.jsx`: состояние и функции

<ZoomCode>

```tsx
import { useState } from 'react'
import { students } from './data/students.js'
import { ProfileCard } from './components/ProfileCard.jsx'
// Header — как в уроке 3
// Footer — «Урок 4 · State и события»
function App() {
  const [showOnline, setShowOnline] = useState(false)
  const [favorites, setFavorites] = useState([])

  const visibleStudents = showOnline
    ? students.filter(student => student.online)
    : students

  function handleToggleOnline() {
    setShowOnline(prev => !prev)
  }

  function toggleFavorite(id) {
    setFavorites(prev => prev.includes(id)
      ? prev.filter(favId => favId !== id)
      : [...prev, id])
  }
  // ... return с разметкой — на следующем слайде
```

</ZoomCode>

---
class: compact
---

# Сверь файлы: `App.jsx`

<ZoomCode>

```tsx
  return (
    <div>
      <Header />
      <main>
        <button onClick={handleToggleOnline}>
          {showOnline ? 'Показать всех' : 'Только онлайн'}
        </button>
        <p>Избранных: {favorites.length}</p>
        {visibleStudents.length === 0
          && <p>Нет подходящих студентов</p>}
        {visibleStudents.map(student => (
          <ProfileCard
            key={student.id}
            {...student}
            isFavorite={favorites.includes(student.id)}
            onToggle={() => toggleFavorite(student.id)}
          />
        ))}
      </main>
      <Footer />
    </div>
  )
}
export default App
```

</ZoomCode>

---
layout: two-cols
class: compact
---

# Сверь файлы: `ProfileCard.jsx`

<ZoomCode>

```tsx
export function ProfileCard({
  name, group, level, online,
  isFavorite, onToggle,
}) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Группа: {group}</p>
      <p>Уровень: {level}</p>
      {online
        ? <span>в сети</span>
        : <span>не в сети</span>}
      <button onClick={onToggle}>
        {isFavorite ? '★ В избранном' : '☆ В избранное'}
      </button>
    </article>
  )
}
```

</ZoomCode>

::right::

### Проверь в проекте

- В карточке нет `useState` и импорта из `react` — она получает всё через props.
- В деструктуризации появились `isFavorite` и `onToggle`.
- Кнопка вызывает `onToggle` без скобок: `onClick={onToggle}`.
- Надпись на кнопке — тернарник по `isFavorite`.
- В `App.jsx` в `map` стоят `key`, spread и оба новых props; в конце — `export default App`.

---
layout: two-cols
class: compact
---

# Частые ошибки state и событий

- **`onClick={handleClick()}`** — вызов при рендере, а не при клике. Нужна ссылка `onClick={handleClick}` или стрелка `onClick={() => ...}`.
- **`count = count + 1` или `count++`** — React не видит изменение. Только `setCount(...)`.
- **`useState` в условии или цикле** — хук должен вызываться на верхнем уровне компонента, всегда в одном порядке.
- **`favorites.push(id)`** — мутация массива. Нужен новый массив через `setFavorites`: `[...prev, id]` или `prev.filter(...)`.
- **Забыли `import { useState } from 'react'`** — в консоли `useState is not defined`.
- **Локальный state карточки для общего счётчика** — `App` его не видит, поэтому избранное подняли в `App`.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center p-6 rounded-xl" style="background:rgba(248,113,113,.12)">
    <div class="text-6xl font-extrabold" style="color:#f87171">set?</div>
    <div class="mt-4 opacity-70">state меняют<br/>только через setter</div>
  </div>
</div>

---
layout: center
---

# Первый эксперимент

### Попробуй сам в своём проекте

1. Поменяй `showOnline` в `useState` на `true` — после сохранения фильтр «Только онлайн» включён сразу.
2. Добавь кнопку «Очистить избранное» с `onClick={() => setFavorites([])}` — счётчик станет `0`, звёздочки погаснут.
3. Поставь избранное офлайн-студенту, включи фильтр и выключи — избранное сохранилось? Почему?

<div class="mt-6 p-4 rounded-xl" style="background:rgba(245,158,11,.12)">
Главный смысл урока: интерфейс меняется из данных, а данные меняются действиями пользователя.
State — память компонента, которую React отслеживает.
</div>

---
layout: two-cols
class: compact
---

# Итог урока

- **Событие** — `onClick`; в обработчик передаём функцию без вызова: `onClick={handleClick}`.
- **`useState`** — `const [value, setValue] = useState(start)`; сеттер запускает новый рендер.
- **State в компоненте** — если данные нужны нескольким компонентам или должны пережить скрытие, state поднимают в общего родителя.
- **Вычисляемые данные** — `filter` и `length` считаем при рендере, а не храним в state.
- **Массивы в state** — только новый массив через `prev`, spread и `filter`, а не `push`.

::right::

### Шпаргалка

```tsx
// state
const [showOnline, setShowOnline] = useState(false)
setShowOnline(prev => !prev)

// фильтр
const visible = showOnline
  ? students.filter(s => s.online)
  : students

// избранное
setFavorites(prev =>
  prev.includes(id)
    ? prev.filter(x => x !== id)
    : [...prev, id]
)
```

<div class="mt-4 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Фильтр и избранное живут в памяти до перезагрузки страницы.
</div>

<div class="mt-4 text-sm opacity-70">
Источники: react.dev/learn — «State: A Component's Memory», «Responding to Events», «Updating Arrays in State».
</div>
