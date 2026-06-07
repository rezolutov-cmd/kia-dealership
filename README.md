# KIA Dealership Website - Karaganda 🚗

Официальный сайт автосалона KIA в Караганде

## Features ✨

- 🌍 **Многостраничный сайт** (10+ страниц)
- 🚗 **Каталог автомобилей** (7 моделей KIA)
- 💳 **Кредитный калькулятор** с интерактивными слайдерами
- 📝 **Формы заявок** (тест-драйв, trade-in, контакты)
- 📱 **Адаптивный дизайн** (desktop, tablet, mobile)
- 🎨 **Фирменный стиль KIA** (чёрный, белый, красный)
- 🎬 **Анимации** (Framer Motion)
- 🔍 **SEO оптимизация** на русском языке
- 🗺️ **Google Maps интеграция**

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Custom components
- **Icons**: React Icons
- **State Management**: Zustand
- **Notifications**: React Hot Toast

## Installation

```bash
git clone https://github.com/rezolutov-cmd/kia-dealership.git
cd kia-dealership
npm install
```

## Development

```bash
npm run dev
# Open http://localhost:3000
```

## Production Build

```bash
npm run build
npm run start
```

## Pages

- **/** - Главная страница
- **/catalog** - Каталог автомобилей
- **/catalog/[id]** - Страница автомобиля
- **/trade-in** - Trade-In (выкуп)
- **/credit** - Кредитный калькулятор
- **/test-drive** - Запись на тест-драйв
- **/promotions** - Акции
- **/service** - Сервис
- **/about** - О компании
- **/contacts** - Контакты

## Project Structure

```
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── (pages)/
│       ├── catalog/
│       ├── trade-in/
│       ├── credit/
│       └── ...
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   └── ...
├── data/
│   └── cars.ts
├── styles/
│   └── globals.css
└── public/
    └── images/
```

## Author

Created by Rezolutov

## License

MIT
