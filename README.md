# CircleNotes 📝

Веб-приложение для хранения и управления конспектами с уникальной круговой навигацией.

## 🎯 Особенности

- **Круговая навигация** - уникальный интерфейс с вращающимся кругом для навигации между разделами
- **Rich-text редактор** - TipTap редактор с форматированием текста
- **Загрузка файлов** - поддержка PDF и TXT файлов
- **Аутентификация** - JWT токены для безопасной авторизации
- **Тёмная тема** - поддержка тёмного режима

## 🛠️ Технологии

| Компонент | Технология |
|-----------|------------|
| Frontend | React + Vite + TypeScript |
| UI Framework | Tailwind CSS |
| Редактор | TipTap |
| Backend | Node.js + Express |
| База данных | PostgreSQL |
| Аутентификация | JWT |

## 🚀 Запуск

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

### База данных
```sql
CREATE DATABASE circlenotes;
```

## 📝 Переменные окружения

### Backend (.env)
```
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/circlenotes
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
│   └── ...
└── README.md
```

## 📄 Лицензия

MIT