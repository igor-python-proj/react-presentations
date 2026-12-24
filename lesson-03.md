---
theme: default
title: Списки и условия — урок 3 месяца 4
favicon: /favicon.svg
info: |
  ## Списки и условия

  Данные студентов — массив объектов. Карточки выводятся через map,
  элементы списка получают key, а интерфейс меняется по условию
  (условный рендеринг). Сквозной пример месяца: каталог студентов.

  Материал сверен с документацией React 19.3 (react.dev).
transition: slide-left
layout: cover
class: welcome-cover
---

<WelcomeArt />

---
layout: cover
---

# Списки и условия

**Урок 3 месяца 4 · сквозной проект: каталог студентов**

<div class="text-lg opacity-70 mt-4">
Продолжаем приложение с уроков 1–2 — React 19.3 · Vite 8
</div>

---
layout: two-cols
---

# Что разберём

1. **Данные списком** — массив объектов вместо зашитых вызовов.
2. **`map`** — превращаем каждый объект в карточку.
3. **`key`** — у каждого элемента списка своя метка.
4. **Spread** — короткий способ передать все поля как props.
5. **Условный рендеринг** — экран зависит от условия.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center">
    <div class="text-8xl font-extrabold" style="color:#06b6d4">map</div>
    <div class="mt-4 opacity-70">один вызов —<br/>сколько нужно карточек</div>
  </div>
</div>

---
layout: two-cols
class: compact
---

# Вспомним урок 2

Карточка `ProfileCard` уже есть с урока 2 (props и деструктуризация). В прошлый раз вызовы карточек были написаны вручную:

<ZoomCode>

```tsx
<ProfileCard name="Айгерим" group="FE-11" level={3} />
<ProfileCard name="Тимур" group="FE-11" level={2} />
<ProfileCard name="Айдана" group="FE-12" level={4} />
```

</ZoomCode>

::right::

### Что здесь неудобно

- Студентов не три, а тридцать — тридцать вызовов руками.
- Данные разбросаны по разметке: имя — в вызове, уровень — рядом.
- Добавить студента = писать новый вызов и следить, чтобы ничего не забыть.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Решение: данные — одним списком,
а карточки пусть строит код.
</div>

---
layout: two-cols
class: compact
---

# Данные одним списком

Выносим студентов в файл данных. Каждый студент — объект, все вместе — массив (это мы проходили в месяце 2). `src/data/students.js`:

<ZoomCode>

```tsx
export const students = [
  { id: 1, name: 'Айгерим', group: 'FE-11', level: 3, online: true },
  { id: 2, name: 'Тимур', group: 'FE-11', level: 2, online: false },
  { id: 3, name: 'Айдана', group: 'FE-12', level: 4, online: true },
  { id: 4, name: 'Мирас', group: 'FE-12', level: 1, online: false },
]
```

</ZoomCode>

::right::

### Поля объекта

- `id` — номер студента, пригодится для `key`.
- `name`, `group`, `level` — уже знакомы по `ProfileCard`.
- `online` — новое поле: в сети человек или нет. Оно понадобится для условия.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 1 — создаём <code>src/data/students.js</code> с четырьмя объектами.
</div>

---
layout: two-cols
class: compact
---

# Идея map

`map` проходит по массиву и для каждого элемента возвращает новое значение. В JavaScript это уже встречалось:

<ZoomCode>

```tsx
const names = students.map(student => student.name)

// ['Айгерим', 'Тимур', 'Айдана', 'Мирас']
```

</ZoomCode>

::right::

### В React `map` возвращает JSX

<ZoomCode>

```tsx
students.map(student => (
  <ProfileCard
    name={student.name}
    group={student.group}
    level={student.level}
  />
))
```

</ZoomCode>

- Стрелка `=>` без фигурных скобок возвращает результат сразу (неявно). Круглые скобки `( )` — чтобы перенести JSX на несколько строк.
- Результат `map` — массив элементов; React выводит его как есть.
- Один `map` — и карточек ровно столько, сколько объектов в массиве.

---
layout: two-cols
class: compact
---

# Шаг 2: первый `map` без `key`

Фрагмент `App.jsx`: импортируем данные и заменяем три вызова одним `map`.

<ZoomCode>

```tsx
import { students } from './data/students.js'

// ... Header и Footer — как в уроке 2 ...

<main>
  {students.map(student => (
    <ProfileCard
      name={student.name}
      group={student.group}
      level={student.level}
    />
  ))}
</main>
```

</ZoomCode>

::right::

### После сохранения

- На экране — четыре карточки из `students.js`.
- Открой консоль браузера: **F12** (или правая кнопка → «Просмотреть код») → вкладка **Console**.
- Там предупреждение: `Each child in a list should have a unique "key" prop.`
- Это ожидаемо: `key` ещё не добавлен — исправим на шаге 3.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 2 — замени три вызова в <code>App.jsx</code> на <code>map</code>, сохрани и загляни в консоль.
</div>

---
layout: two-cols
class: compact
---

# Шаг 3: зачем нужен `key`

`key` — метка, по которой React отличает один элемент списка от другого при обновлениях. Без неё React пишет в консоль:

```text
Warning: Each child in a list should have a unique "key" prop.
```

::right::

### Добавляем метку

<ZoomCode>

```tsx
{students.map(student => (
  <ProfileCard
    key={student.id}
    name={student.name}
    group={student.group}
    level={student.level}
  />
))}
```

</ZoomCode>

- `key` ставится элементу, который возвращает `map`, — здесь `ProfileCard`.
- Метка уникальна внутри списка и стабильна: берём `id` из данных (1, 2, 3, 4).
- `key` не попадает в `props`: это служебный атрибут React, а не данные карточки.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 3 — добавь <code>key={student.id}</code>, сохрани: предупреждение в консоли исчезло.
</div>

---
layout: two-cols
class: compact
---

# Частые ошибки с key

- **Индекс вместо id:** `index` — второй аргумент `map` (позиция 0, 1, 2…). После перестановки студентов под той же позицией окажется другой — связь сломается. Стабильный `id` из данных надёжнее.
- **Случайное число (`Math.random()`):** новая метка при каждом рендере — React не узнаёт элементы.
- **Одинаковые `key`** у двух карточек — React не сможет их различить.
- **`key` не является props:** внутри карточки `props.key` не существует. `key` — только метка для React в месте вызова.

<ZoomCode>

```tsx
// плохо: метка — позиция, а не студент
students.map((student, index) => (
  <ProfileCard
    key={index}
    name={student.name}
    group={student.group}
    level={student.level}
  />
))
```

</ZoomCode>

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center p-6 rounded-xl" style="background:rgba(248,113,113,.12)">
    <div class="text-6xl font-extrabold" style="color:#f87171">key?</div>
    <div class="mt-4 opacity-70">стабильный id из данных —<br/>лучшая метка</div>
  </div>
</div>

---
layout: two-cols
class: compact
---

# Spread: короткий способ

Когда полей много, перечислять каждое вручную долго. Spread `{...student}` разворачивает объект в props:

<ZoomCode>

```tsx
// явно — как на шаге 3
<ProfileCard
  key={student.id}
  name={student.name}
  group={student.group}
  level={student.level}
/>

// коротко — через spread
<ProfileCard key={student.id} {...student} />
```

</ZoomCode>

::right::

### Как это работает

- `{...student}` = «передай каждое поле объекта как отдельный props».
- `key` пишется отдельно: это служебный атрибут, в `props` он не попадает.
- Лишнее поле `id` тоже уходит в props — но `ProfileCard` берёт только нужные поля при деструктуризации, остальное игнорирует.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 4 — заменяем явную передачу на <code>{...student}</code>, результат на экране тот же.
</div>

---
layout: two-cols
class: compact
---

# Условный рендеринг: тернарник

Экран может зависеть от данных. У студента есть `online` — показываем разный текст:

<ZoomCode>

```tsx
export function ProfileCard({
  name, group, level, online,
}) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Группа: {group}</p>
      <p>Уровень: {level}</p>
      {online
        ? <span>в сети</span>
        : <span>не в сети</span>}
    </article>
  )
}
```

</ZoomCode>

::right::

### Как читается

- `online ? … : …` — обычный тернарник из JavaScript.
- Условие `true` — показывается первая разметка, иначе вторая.
- Условие живёт внутри фигурных скобок `{ }` — это снова выражение из урока 1.
- Благодаря spread (шаг 4) `online` уже передаётся из `App.jsx` — добавляем его только в деструктуризацию.
- Поменял `online` в данных — карточка изменилась сама.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 5 — добавляем <code>online</code> в деструктуризацию и тернарник в <code>ProfileCard.jsx</code>.
</div>

---
layout: two-cols
class: compact
---

# Условный рендеринг: && при пустом списке

Вторая форма условия — «показать только если». Если студентов нет, `map` вернёт пустой массив, а сообщение покажем через `&&`:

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

### Как это работает

- `students.length` — количество элементов массива; `students.length === 0` — «список пуст».
- `условие && разметка` — логическое «и»: если условие `true`, покажется разметка; если `false` — ничего.
- Попробуй временно оставить в `students.js` пустой массив `[]` и сохрани файл — увидишь сообщение.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 6 — добавляем сообщение для пустого списка в <code>App.jsx</code>.
</div>

---
layout: two-cols
class: compact
---

# Собираем всё в VS Code

Сквозной пример по шагам — каждый шаг соответствует слайдам выше:

1. Создаём `src/data/students.js`: четыре объекта с `id`, `name`, `group`, `level`, `online`.
2. В `App.jsx` импортируем `students` и заменяем ручные вызовы одним `map` с явными props — пока без `key` (в консоли появится предупреждение).
3. Добавляем `key={student.id}` на `ProfileCard` в `map` — предупреждение исчезает.
4. Заменяем явную передачу props на `{...student}`.
5. В `ProfileCard.jsx` добавляем `online` в деструктуризацию и тернарник «в сети / не в сети».
6. В `App.jsx` добавляем сообщение для пустого списка через `&&`.

::right::

### После каждого шага

- Сохраняем файл и смотрим браузер; на шагах 2–3 — ещё и консоль (F12 → Console).
- Пропала карточка — проверяем `map` и `key`.
- Появилось предупреждение про `key` — метка не на своём элементе.
- Фрагменты кода на слайдах — части `App.jsx`; полный файл — на следующем слайде.

<div class="mt-4 text-sm opacity-70">
Итоговый вид обоих файлов — на следующих двух слайдах.
</div>

---
layout: two-cols
class: compact
---

# Итоговая структура проекта

```text
src/
  main.jsx             ← из урока 1
  App.jsx              ← Header, Footer, map
  index.css
  data/
    students.js        ← массив объектов
  components/
    ProfileCard.jsx    ← карточка + online
  App.css, assets/     ← из шаблона Vite
```

::right::

### Финальный `App.jsx` целиком

<ZoomCode>

```tsx
import { students } from './data/students.js'
import { ProfileCard } from './components/ProfileCard.jsx'

function Header() { return <h1>Каталог студентов</h1> }
function Footer() {
  return <footer>Урок 3 · Списки и условия</footer>
}

function App() {
  return (
    <div>
      <Header />
      <main>
        {students.length === 0 && <p>Студентов пока нет</p>}
        {students.map(student => (
          <ProfileCard key={student.id} {...student} />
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

Финальный вид компонента после шага 5:

<ZoomCode>

```tsx
export function ProfileCard({
  name, group, level, online,
}) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Группа: {group}</p>
      <p>Уровень: {level}</p>
      {online
        ? <span>в сети</span>
        : <span>не в сети</span>}
    </article>
  )
}
```

</ZoomCode>

::right::

### Проверь в проекте

- `export function` на месте — импорт в `App.jsx` находит компонент.
- В `App.jsx` в конце есть `export default App`.
- В `map` стоит `key={student.id}` и spread `{...student}`.
- В деструктуризации есть `online`: благодаря spread он уже приходит из `App.jsx`.
- В `App.jsx` есть строка с `&&` для пустого списка.

---
layout: two-cols
class: compact
---

# Частые ошибки со списками

- **Нет `key`** — предупреждение в консоли и путаница при обновлениях списка.
- **`key` читают внутри компонента** — `props.key` не существует: `key` — служебная метка только для React.
- **Стрелка с фигурными скобками без `return`:** `student => { <ProfileCard /> }` вернёт `undefined` — нужен `return` или запись `student => ( <ProfileCard /> )`.
- **Условие в тернарнике наоборот:** ветка после `?` показывается при `true`, после `:` — при `false`.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center p-6 rounded-xl" style="background:rgba(248,113,113,.12)">
    <div class="text-6xl font-extrabold" style="color:#f87171">map?</div>
    <div class="mt-4 opacity-70">вернул элемент?<br/>поставил key?</div>
  </div>
</div>

---
layout: center
---

# Первый эксперимент

### Попробуй сам в своём проекте

1. Добавь пятого студента — только новой строкой-объектом в `students.js`, компоненты не трогая.
2. Поменяй `online` у одного студента с `true` на `false` — подпись на карточке сменилась?
3. Временно сделай массив пустым (`[]`) — появилось сообщение «Студентов пока нет»? Верни данные обратно.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Главный смысл урока: экран полностью описывается данными.
Меняешь данные — меняется интерфейс, разметку руками не правим.
</div>

---
layout: two-cols
class: compact
---

# Итог урока

- **Данные списком** — массив объектов в отдельном файле.
- **`map`** — массив объектов превращается в массив карточек.
- **`key`** — стабильная метка (`id`), не является props.
- **Spread** — `{...student}` как короткий способ передачи props.
- **Условия:** тернарник `? :` для выбора разметки, `&&` — «только если».
- **Консоль браузера** — F12 → Console: туда React пишет предупреждения.

::right::

### Шпаргалка

```text
карточки из данных:
{items.map(item => <Card key={item.id} {...item} />)}

условия:
{online ? <span>в сети</span> : <span>не в сети</span>}
{items.length === 0 && <p>Пусто</p>}
```

<div class="mt-4 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Данные пока меняются только правкой файла и сохранением (HMR).
Дальше в месяце: state и события — каталог станет интерактивным;
формы, API, Router.
</div>

<div class="mt-4 text-sm opacity-70">
Источники: react.dev/learn — «Rendering Lists», «Conditional Rendering». React 19.3.
</div>
