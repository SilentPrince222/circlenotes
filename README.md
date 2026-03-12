# CircleNotes 📝

Веб-приложение для хранения и управления конспектами с уникальной круговой навигацией.

## 🎯 Особенности

- **Круговая навигация** - уникальный интерфейс с вращающимся кругом для навигации между разделами
- **Rich-text редактор** - TipTap редактор с форматированием текста
- **Загрузка файлов** - поддержка PDF и TXT файлов
- **Аутентификация** - JWT токены для безопасной авторизации
- **Тёмная тема** - поддержка тёмного режима
- **SQLite база данных** - не требует установки отдельного сервера БД

## 🛠️ Технологии

| Компонент | Технология |
|-----------|------------|
| Frontend | React + Vite + TypeScript |
| UI Framework | Tailwind CSS |
| Редактор | TipTap |
| Backend | Node.js + Express |
| База данных | SQLite (sql.js) |
| Аутентификация | JWT |

## 🚀 Запуск

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📝 Переменные окружения

### Backend (.env)
```
PORT=5000
JWT_SECRET=your-secret-key
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 📁 Структура проекта

```
├── frontend/           # React приложение
│   ├── src/
│   │   ├── components/ # UI компоненты
│   │   ├── pages/      # Страницы
│   │   ├── services/   # API сервисы
│   │   ├── store/      # Zustand store
│   │   └── types/      # TypeScript типы
│   └── ...
├── backend/            # Express сервер
│   ├── src/
│   │   ├── controllers/# Контроллеры
│   │   ├── middleware/ # Middleware
│   │   ├── routes/     # Маршруты
│   │   └── services/   # Сервисы
│   ├── data/           # SQLite база данных
│   └── uploads/        # Загруженные файлы
└── README.md
```

## 💾 База данных

Проект использует SQLite (через sql.js), что означает:
- ✅ Не нужно устанавливать PostgreSQL или другой сервер БД
- ✅ База данных хранится в файле `backend/data/circlenotes.db`
- ✅ Автоматически создаётся при первом запуске

## 📄 Лицензия

MIT