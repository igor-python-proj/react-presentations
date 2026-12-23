---
theme: default
title: Компоненты и Props — урок 2 месяца 4
favicon: /favicon.svg
info: |
  ## Компоненты и Props

  Что такое компонент, как его создать и вынести в файл, как собрать
  интерфейс из компонентов и как передавать данные через props.
  Сквозной пример месяца: каталог студентов.

  Материал сверен с документацией React 19.3 (react.dev).
transition: slide-left
layout: cover
class: welcome-cover
---

<WelcomeArt />

---
layout: cover
---

# Компоненты и Props

**Урок 2 месяца 4 · сквозной проект: каталог студентов**

<div class="text-lg opacity-70 mt-4">
Продолжаем приложение с урока 1 — React 19.3 · Vite 8
</div>

---
layout: two-cols
---

# Что разберём

1. **Компонент** — функция, возвращающая JSX.
2. **Файл компонента** — выносим карточку из `App.jsx` в `components/`.
3. **Структура интерфейса** — собираем страницу из `Header`, карточек и `Footer`.
4. **Переиспользование** — один компонент вызывается несколько раз.
5. **Props** — данные, которые компонент получает при вызове.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center">
    <div class="text-8xl font-extrabold" style="color:#06b6d4">Props</div>
    <div class="mt-4 opacity-70">данные, которые передают<br/>в компонент при вызове</div>
  </div>
</div>

---
layout: two-cols
class: compact
---

# Вспомним урок 1

В `App.jsx` карточка была написана прямо внутри компонента — данные лежали рядом:

<ZoomCode>

```tsx
const user = { name: 'Айгерим', group: 'FE-11', level: 3 }

function App() {
  return (
    <article>
      <h2>{user.name}</h2>
      <p>Группа: {user.group}</p>
      <p>Уровень: {user.level}</p>
    </article>
  )
}
```

</ZoomCode>

::right::

### Что здесь неудобно

- Нужны три студента? Копируем блок разметки три раза.
- Поменять имя — лезем внутрь разметки `App`.
- Карточка и страница смешаны в одном компоненте.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Этот урок: карточка станет отдельным компонентом,
а данные будут приходить снаружи.
</div>

---
layout: two-cols
class: compact
---

# Что такое компонент

Компонент — это **функция**, которая возвращает JSX. Имя — **с большой буквы**: так React отличает компонент от обычного тега.

<ZoomCode>

```tsx
function ProfileCard() {
  const user = { name: 'Айгерим', group: 'FE-11', level: 3 }

  return (
    <article>
      <h2>{user.name}</h2>
      <p>Группа: {user.group}</p>
      <p>Уровень: {user.level}</p>
    </article>
  )
}

function App() {
  return <ProfileCard />
}
```

</ZoomCode>

::right::

### Анатомия компонента

- Обычная функция из JavaScript (месяц 2).
- Внутри — свои данные и `return` с JSX (урок 1).
- Вызов компонента выглядит как тег: `<ProfileCard />`.
- Пока компонент сам знает свои данные.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 1 — создаём `ProfileCard` прямо в `App.jsx`.
</div>

---
layout: two-cols
class: compact
---

# Выносим компонент в свой файл

Компонент, который дальше будем переиспользовать, живёт в отдельном файле. `export` — «отдаю наружу», `import` — «забираю» (в `main.jsx` это уже встречалось).

`src/components/ProfileCard.jsx`:

<ZoomCode>

```tsx
export function ProfileCard() {
  const user = { name: 'Айгерим', group: 'FE-11', level: 3 }

  return (
    <article>
      <h2>{user.name}</h2>
      <p>Группа: {user.group}</p>
      <p>Уровень: {user.level}</p>
    </article>
  )
}
```

</ZoomCode>

::right::

### В `App.jsx` остался только вызов

<ZoomCode>

```tsx
import { ProfileCard } from './components/ProfileCard.jsx'

function App() {
  return <ProfileCard />
}
```

</ZoomCode>

- Файл компонента можно открывать и читать отдельно.
- `App.jsx` больше не знает, как карточка устроена внутри.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 2 — файл `ProfileCard.jsx` + импорт в `App.jsx`.
</div>

---
layout: two-cols
class: compact
---

# Структура интерфейса

Страница — это композиция компонентов. `App` собирает шапку, основную часть и подвал:

<ZoomCode>

```tsx
import { ProfileCard } from './components/ProfileCard.jsx'

function Header() {
  return <h1>Каталог студентов</h1>
}

function Footer() {
  return <footer>Урок 2 · Компоненты и Props</footer>
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <ProfileCard />
      </main>
      <Footer />
    </div>
  )
}
```

</ZoomCode>

::right::

### Как читать эту структуру

- `App` — главный компонент, он собирает страницу.
- `Header` и `Footer` — простые компоненты без своих данных, пока живут в `App.jsx`.
- `ProfileCard` импортирован из своего файла.
- Дерево на экране повторяет дерево компонентов.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 3 — добавляем `Header`, `main` и `Footer` в `App.jsx`.
</div>

---
layout: two-cols
class: compact
---

# Переиспользование: вызов × 3

Вызовем карточку три раза — и получим три карточки. Только данные внутри пока одни и те же:

<ZoomCode>

```tsx
<main>
  <ProfileCard />
  <ProfileCard />
  <ProfileCard />
</main>
```

</ZoomCode>

На экране три раза:

```text
Айгерим · FE-11 · уровень 3
Айгерим · FE-11 · уровень 3
Айгерим · FE-11 · уровень 3
```

::right::

### Вопрос

Компонент переиспользуется отлично. Но каждый студент — это **свои имя, группа и уровень**.

Как передать разные данные в один и тот же компонент?

<div class="mt-6 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Ответ — props. Это как параметры у функции:
функция одна, а значения при вызове — разные.
</div>

---
layout: two-cols
class: compact
---

# Props — данные при вызове

**Props** — обычный объект с данными, который компонент получает при вызове. У функции из месяца 2 были параметры — у компонента их роль играют props.

<ZoomCode>

```tsx
function ProfileCard(props) {
  return (
    <article>
      <h2>{props.name}</h2>
      <p>Группа: {props.group}</p>
      <p>Уровень: {props.level}</p>
    </article>
  )
}
```

</ZoomCode>

::right::

### Как это читается

- `props` — просто объект, как `user` в уроке 1.
- `props.name` — поле объекта через точку.
- Имя поля придумываем мы: важно, чтобы оно совпадало при передаче и при чтении.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 4 — компонент принимает `props` вместо локального `user`.
</div>

---
layout: two-cols
class: compact
---

# Передаём данные при вызове

Данные перечисляются прямо в теге вызова. Три вызова — три разных набора props:

<ZoomCode>

```tsx
<ProfileCard name="Айгерим" group="FE-11" level={3} />
<ProfileCard name="Тимур" group="FE-11" level={2} />
<ProfileCard name="Айдана" group="FE-12" level={4} />
```

</ZoomCode>

::right::

### Строка или число

- `name="Айгерим"` — строка в кавычках, как обычный атрибут HTML.
- `level={3}` — число в фигурных скобках: это уже JavaScript (урок 1).
- На экране оба варианта выглядят одинаково, но внутри это разные типы данных.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 5 — три вызова с разными props в `App.jsx`.
</div>

---
layout: two-cols
class: compact
---

# Используем все props в компоненте

Полная версия файла `src/components/ProfileCard.jsx`. Локальный `user` больше не нужен — все данные приходят снаружи:

<ZoomCode>

```tsx
export function ProfileCard(props) {
  return (
    <article>
      <h2>{props.name}</h2>
      <p>Группа: {props.group}</p>
      <p>Уровень: {props.level}</p>
    </article>
  )
}
```

</ZoomCode>

::right::

### Что изменилось

- Компонент стал универсальным: он описывает карточку вообще, а не одного студента.
- Конкретные студенты живут теперь в месте вызова — в `App.jsx`.
- Поменять данные студента — поправить одну строку вызова, компонент не трогаем.

<div class="mt-4 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Заметь: props компонент только читает.
Данные снаружи — ответственность места вызова.
</div>

---
layout: two-cols
class: compact
---

# Короткий способ: деструктуризация

`props.name`, `props.group`… — читается нормально, но можно достать поля объекта сразу в параметрах. Это называется деструктуризация объекта:

<ZoomCode>

```tsx
// было
function ProfileCard(props) {
  return <h2>{props.name}</h2>
}

// стало
function ProfileCard({ name, group, level }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Группа: {group}</p>
      <p>Уровень: {level}</p>
    </article>
  )
}
```

</ZoomCode>

::right::

### Как это понять

- `{ name, group, level }` в параметрах — «возьми из объекта props поля с такими именами».
- Дальше поля используются без `props.`: просто `{name}`.
- Это та же самая передача данных, только запись короче.
- Деструктуризацию встретим ещё не раз — пока достаточно узнать приём.

<div class="mt-4 text-sm opacity-70">
В VS Code: шаг 6 — переписываем параметры на деструктуризацию и проверяем, что экран тот же.
</div>

---
layout: two-cols
class: compact
---

# Собираем всё в VS Code

Повторяем сквозной пример по шагам — каждый шаг соответствует слайдам выше:

1. В проекте с урока 1 создаём `ProfileCard` в `App.jsx`.
2. Выносим карточку в `src/components/ProfileCard.jsx`, добавляем `export` и импорт.
3. В `App.jsx` добавляем `Header`, `main` и `Footer`.
4. Вызываем `ProfileCard` три раза.
5. Компонент начинает принимать `props`, вызовы получают разные данные.
6. Переходим на деструктуризацию в параметрах.

::right::

### После каждого шага

- Сохраняем файл — страница обновляется сама (HMR с урока 1).
- Смотрим результат в браузере, а не только код.
- Что-то сломалось — смотрим, на каком шаге изменилось поведение.

<div class="mt-4 text-sm opacity-70">
Итоговый вид приложения — на следующем слайде.
</div>

---
layout: two-cols
class: compact
---

# Итоговая структура проекта

```text
src/
  App.jsx                  ← Header, Footer,
                             вызовы ProfileCard
  main.jsx
  index.css
  components/
    ProfileCard.jsx        ← одна карточка студента
```

::right::

### Финальный `App.jsx` целиком

<ZoomCode>

```tsx
import { ProfileCard } from './components/ProfileCard.jsx'

function Header() {
  return <h1>Каталог студентов</h1>
}

function Footer() {
  return <footer>Урок 2 · Компоненты и Props</footer>
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <ProfileCard name="Айгерим" group="FE-11" level={3} />
        <ProfileCard name="Тимур" group="FE-11" level={2} />
        <ProfileCard name="Айдана" group="FE-12" level={4} />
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

# Частые ошибки с компонентами и props

- **Строчная буква:** `<profileCard />` React воспримет как обычный HTML-тег, а не компонент. Компоненты — с большой буквы.
- **Пропс не передали:** забыли `level={3}` — в карточке окажется пусто (`undefined`). Сверяем имя пропса с обоих сторон.
- **Число строкой:** `level="3"` — это строка. На экране не видно, внутри тип другой. Числа — в фигурных скобках.
- **Забыли `export`:** в файле компонента нет `export function` — импорт в `App.jsx` упадёт с ошибкой.
- **Прописные имена:** пропсы чувствительны к регистру. `Name` и `name` — разные поля.

::right::

<div class="h-full flex items-center justify-center">
  <div class="text-center p-6 rounded-xl" style="background:rgba(248,113,113,.12)">
    <div class="text-6xl font-extrabold" style="color:#f87171">props?</div>
    <div class="mt-4 opacity-70">ошибка почти всегда —<br/>в передаче или в чтении props</div>
  </div>
</div>

---
layout: center
---

# Первый эксперимент

### Попробуй сам в своём проекте

1. Добавь четвёртого студента — только новым вызовом `<ProfileCard ... />` в `App.jsx`, компонент не трогая.
2. Поменяй у одного студента уровень с `{2}` на `{5}` и сохрани файл.
3. Убери один пропс при вызове и посмотри, что покажет карточка. Верни пропс на место.

<div class="mt-6 p-4 rounded-xl" style="background:rgba(6,182,212,.12)">
Смысл эксперимента: компонент один и тот же,
а экран меняется только от данных при вызове.
</div>

---
layout: two-cols
class: compact
---

# Итог урока

- **Компонент** — функция, возвращающая JSX; имя с большой буквы.
- **Структура интерфейса** — `App` собирает страницу из компонентов.
- **Переиспользование** — один компонент вызывается сколько угодно раз.
- **Props** — данные при вызове: строка в кавычках, число в `{ }`.
- **Деструктуризация** — короткий способ достать поля из `props`.

::right::

### Шпаргалка

```text
компонент  = функция + JSX
вызов      = <ИмяКомпонента пропс={значение} />
props      = объект с данными внутри компонента
```

<div class="mt-4 p-4 rounded-xl" style="background:rgba(167,139,250,.14)">
Впереди в этом месяце: списки и условия,
state и события, формы, API, Router — всё на этом же каталоге студентов.
</div>

<div class="mt-4 text-sm opacity-70">
Источники: react.dev/learn — «Your First Component», «Passing Props to a Component». React 19.3.
</div>
