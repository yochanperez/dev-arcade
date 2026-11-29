import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeHub from './pages/HomeHub';
import WordleGame from './games/wordle/WordleGame';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeHub />} />
        <Route path="/wordle" element={<WordleGame />} />
      </Routes>
    </BrowserRouter>
  );
}