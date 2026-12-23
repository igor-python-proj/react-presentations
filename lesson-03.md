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

В прошлый раз вызовы карточек были написаны вручную:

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
В VS Code: шаг 1 — создаём `src/data/students.js` с четырьмя объектами.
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

### В React то же самое, но возвращается JSX

<ZoomCode>

```tsx
students.map(student => (
  <ProfileCard name={student.name} />
))
```

</ZoomCode>

- Результат `map` — массив элементов.
- React умеет рендерить массив элементов как есть.
- Значит: один `map` — и карточек ровно столько, сколько объектов в массиве.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 2 — заменяем три вызова в `App.jsx` одним `map`.
</div>

---
layout: two-cols
class: compact
---

# Первый map в App.jsx

Импортируем данные и проходим по ним. Props пока передаём явно, как в уроке 2:

<ZoomCode>

```tsx
import { students } from './data/students.js'

<main>
  {students.map(student => (
    <ProfileCard
      key={student.id}
      name={student.name}
      group={student.group}
      level={student.level}
      online={student.online}
    />
  ))}
</main>
```

</ZoomCode>

::right::

### Что важно в записи

- `student` — текущий объект массива, имя переменной любое.
- Каждая карточка получает props из полей этого объекта.
- `key={student.id}` — метка элемента, о ней следующий слайд.
- Добавить студента теперь = добавить объект в `students.js`.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 3 — проверяем, что на экране четыре карточки.
</div>

---
layout: two-cols
class: compact
---

# Зачем нужен key

`key` — метка, по которой React понимает, какой элемент списка какой. Без метки React ругается в консоль:

```text
Warning: Each child in a list should have a unique "key" prop.
```

::right::

### Правила key

<ZoomCode>

```tsx
students.map(student => (
  <ProfileCard key={student.id} {...student} />
))
```

</ZoomCode>

- `key` ставится **элементу, который возвращает `map`** — у нас это `ProfileCard`.
- Метка должна быть уникальной внутри списка.
- Удобнее всего брать стабильное поле данных — наш `id`.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 4 — добавлен `key`, предупреждение в консоли исчезло.
</div>

---
layout: two-cols
class: compact
---

# Частые ошибки с key

- **Номер по порядку (`index`)** — работает, но метка меняется при перестановке списка. `id` из данных надёжнее.
- **Случайное число** (`Math.random()`) — новая метка при каждом рендере, React не узнает элементы.
- **Одинаковые `key`** у двух карточек — React не сможет их различить.
- **`key` не является props:** внутри компонента `props.key` не существует. `key` — только метка для React в месте вызова.

<ZoomCode>

```tsx
// плохо: метка зависит от позиции в списке
students.map((student, index) => (
  <ProfileCard key={index} {...student} />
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
// явно — как было
<ProfileCard
  key={student.id}
  name={student.name}
  group={student.group}
  level={student.level}
  online={student.online}
/>

// коротко — через spread
<ProfileCard key={student.id} {...student} />
```

</ZoomCode>

::right::

### Как это работает

- `{...student}` = «передай каждое поле объекта как отдельный props».
- `key` пишется отдельно и рядом со spread не теряется.
- Лишнее поле `id` прилетает в props тоже — карточка берёт только нужные поля при деструктуризации, лишнее игнорируется.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 5 — заменяем явную передачу на `{...student}`, результат тот же.
</div>

---
layout: two-cols
class: compact
---

# Условный рендеринг: тернарник

Экран может зависеть от данных. У студента есть `online` — показываем разный текст:

<ZoomCode>

```tsx
export function ProfileCard({ name, group, level, online }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Группа: {group}</p>
      <p>Уровень: {level}</p>
      {online ? <span>в сети</span> : <span>не в сети</span>}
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
- Поменял `online` в данных — карточка изменилась сама.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 6 — добавляем `online` в деструктуризацию и тернарник.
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

- `students.length === 0 && <p>…</p>` читается как «если длина равна нулю — показать сообщение».
- Условие `false` — ничего не показывается, пустота.
- Попробуй временно оставить в `students.js` пустой массив `[]` и сохрани файл — увидишь сообщение.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 7 — добавляем сообщение для пустого списка.
</div>

---
layout: two-cols
class: compact
---

# Собираем всё в VS Code

Сквозной пример по шагам — каждый шаг соответствует слайдам выше:

1. Создаём `src/data/students.js`: четыре объекта с `id`, `name`, `group`, `level`, `online`.
2. В `App.jsx` импортируем `students` и заменяем ручные вызовы одним `map`.
3. Передаём props явно и добавляем `key={student.id}`.
4. Заменяем явную передачу на `{...student}`.
5. В `ProfileCard` добавляем `online` и тернарник «в сети / не в сети».
6. В `App.jsx` добавляем сообщение для пустого списка через `&&`.

::right::

### После каждого шага

- Сохраняем файл, смотрим браузер и консоль.
- Пропала карточка — проверяем `map` и `key`.
- Появилось предупреждение про `key` — метка не на своём элементе.

<div class="mt-4 text-sm opacity-70">
Итоговый вид файлов — на следующем слайде.
</div>

---
layout: two-cols
class: compact
---

# Итоговая структура проекта

```text
src/
  App.jsx                  ← Header, Footer,
                             map по студентам
  main.jsx
  index.css
  data/
    students.js            ← массив объектов
  components/
    ProfileCard.jsx        ← карточка + бейдж online
```

::right::

### Финальный `App.jsx` целиком

<ZoomCode>

```tsx
import { students } from './data/students.js'
import { ProfileCard } from './components/ProfileCard.jsx'

function Header() {
  return <h1>Каталог студентов</h1>
}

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
```

</ZoomCode>

---
layout: two-cols
class: compact
---

# Частые ошибки со списками

- **Нет `key`** — предупреждение в консоли и путаница при обновлениях списка.
- **`key` внутри компонента читают как props** — `props.key` не существует, `key` не передаётся в компонент.
- **Нет возврата из стрелки:** `student => { <ProfileCard /> }` возвращает `undefined`. Либо круглые скобки вокруг JSX, либо явный `return` внутри фигурных скобок.
- **JSX без круглых скобок:** стрелка с переносом строки и без `return` вернёт `undefined` — оборачиваем JSX в `( )`.
- **Условие в тернарнике наоборот:** проверяем, что ветка за `?` — это случай `true`.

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
2. Поменяй `online` у одного студента с `true` на `false` — бейдж на карточке сменился?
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
Впереди в этом месяце: state и события —
поиск по студентам прямо на этом каталоге.
</div>

<div class="mt-4 text-sm opacity-70">
Источники: react.dev/learn — «Rendering Lists», «Conditional Rendering». React 19.3.
</div>
