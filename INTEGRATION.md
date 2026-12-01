# Подключение хедера и футера БК-Студии

1. Скопируйте папки `src/widgets` и `src/shared` из этого архива в `src` вашего Vite + React проекта.
2. Установите зависимости из корня проекта:

```bash
npm install react-router-dom sass
```

3. В `src/App.jsx` используйте компоненты так:

```jsx
import { BrowserRouter } from 'react-router-dom';
import Header from './widgets/header/ui/Header';
import Footer from './widgets/footer/ui/Footer';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <main className="page-content">
          <h1>БК-Студия</h1>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
```

4. Добавьте базовые стили в `src/App.css`:

```css
* { box-sizing: border-box; }
html, body, #root { min-height: 100%; margin: 0; }
body { font-family: Arial, Helvetica, sans-serif; }
.app-shell { min-height: 100vh; display: flex; flex-direction: column; }
.page-content { flex: 1; }
```

Ссылки на внутренние страницы (`/catalog`, `/about`, `/news`, `/reviews`, `/contacts`) предполагают, что маршруты будут добавлены позднее. Поиск и кнопка заявки пока являются элементами интерфейса без подключённой логики.
