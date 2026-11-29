import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeHub from './pages/HomeHub';
import WordleGame from './games/wordle/WordleGame';
import MinesweeperGame from './games/minesweeper/MinesweeperGame';
import SnakeGame from './games/snake/SnakeGame';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeHub />} />
        <Route path="/wordle" element={<WordleGame />} />
        <Route path="/buscaminas" element={<MinesweeperGame />} />
        <Route path="/snake" element={<SnakeGame />} />
      </Routes>
    </BrowserRouter>
  );
}
