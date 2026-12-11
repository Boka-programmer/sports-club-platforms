# Sportly — універсальна платформа спортивних клубів

MVP багатоклубної платформи: React + TypeScript + Vite + Supabase + PostgreSQL.

## Що вже є

- Публічна адаптивна сторінка клубу.
- Каталог секцій з пошуком і простим фільтром.
- Блоки тренерів, локацій і форма заявки.
- Вхід адміністратора через Supabase Auth.
- Адмінпанель: огляд, CRUD-додавання/видалення секцій, тренерів і локацій, перегляд заявок, зміна назви клубу.
- SQL-схема з окремими `club_id` та Row Level Security (RLS).
- Демонстраційні дані, щоб переглянути сайт без Supabase.

## 1. Вимоги

- Node.js 20 або новіший (рекомендовано LTS).
- npm.
- Обліковий запис Supabase для підключення бази даних.

Перевір:
```bash
node -v
npm -v
```

## 2. Запуск frontend

У корені проєкту:
```bash
npm install
cp .env.example .env.local
npm run dev
```

Відкрий URL, який покаже Vite (зазвичай http://localhost:5173).

Без ключів Supabase публічна сторінка працює в demo-режимі. Вхід та запис до бази даних потребують налаштування Supabase.

## 3. Налаштування Supabase

1. Створи проєкт у Supabase.
2. Відкрий SQL Editor.
3. Скопіюй і виконай весь файл `supabase/schema.sql`.
4. У Project Settings → API скопіюй Project URL та publishable/anon key.
5. Встав їх у `.env.local`:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```
6. Перезапусти Vite (`Ctrl+C`, потім `npm run dev`).

Використовуй лише publishable/anon key у браузері. **Ніколи не додавай `service_role` key до `VITE_...` або frontend.**

## 4. Створення першого клубу та адміністратора

Спочатку створи користувача в Supabase Dashboard → Authentication → Users → Add user (email + password). Підтверди email у Dashboard, якщо це потрібно.

Потім відкрий SQL Editor і виконай запит, замінивши значення email та інформацію клубу:

```sql
-- Знайти UUID користувача, якого щойно створили:
select id, email from auth.users where email = 'admin@example.com';

-- Створити клуб:
insert into public.clubs (name, slug, description, phone, email, address)
values (
  'Мій спортивний клуб',
  'my-club',
  'Спорт, розвиток та нові можливості.',
  '+380000000000',
  'info@example.com',
  'Львів, Україна'
)
returning id;

-- Додати членство власника.
-- Підстав UUID з першого запиту та club UUID з попереднього INSERT:
insert into public.club_members (club_id, user_id, role)
values ('CLUB_UUID', 'AUTH_USER_UUID', 'owner');
```

Після цього:
- зайди на `/login`;
- увійди email і паролем;
- відкрий `/admin`.

## 5. Адреси клубів

У цій початковій версії публічна сторінка відкривається за `/` (демо) або `/<slug>` (наприклад `/my-club`). Для клубу зі slug `my-club` відкрий `/my-club`. Для production рекомендується додати явний маршрут `/club/:slug` і власні домени/піддомени для кожного клубу.

## 6. Production перед запуском

Це стартовий MVP, а не завершений SaaS-продукт. Перед публічним запуском обов'язково:
- додати перевірку slug і маршрутизацію клубів;
- додати rate limiting / CAPTCHA до публічної форми заявок;
- перевірити RLS політики та ролі на тестових акаунтах;
- обмежити редагування клубних налаштувань ролями owner/admin (зараз базова політика дозволяє членам клубу оновлювати профіль);
- додати управління розкладом та статусами заявок в UI;
- додати валідацію форм, обробку помилок і логування;
- налаштувати резервне копіювання, домени, HTTPS та моніторинг.

## 7. Збірка

```bash
npm run typecheck
npm run build
npm run preview
```

## Структура

```text
src/
  components/    UI-компоненти
  context/       авторизація
  lib/           клієнт Supabase
  pages/         публічна сторінка, login, admin
  types.ts       типи TypeScript
  styles.css     стилі
supabase/
  schema.sql     PostgreSQL + RLS
```
