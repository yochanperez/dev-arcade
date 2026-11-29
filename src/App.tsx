import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeHub from './pages/HomeHub';
import PrivacyPolicy from './pages/PrivacyPolicy';
import WordleGame from './games/wordle/WordleGame';
import MinesweeperGame from './games/minesweeper/MinesweeperGame';
import SnakeGame from './games/snake/SnakeGame';
import Match3Game from './games/match3/Match3Game';
import DashGame from './games/dash/DashGame';
import TetrisGame from './games/tetris/TetrisGame';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeHub />} />
        <Route path="/wordle" element={<WordleGame />} />
        <Route path="/buscaminas" element={<MinesweeperGame />} />
        <Route path="/snake" element={<SnakeGame />} />
        <Route path="/match3" element={<Match3Game />} />
        <Route path="/dash" element={<DashGame />} />
        <Route path="/tetris" element={<TetrisGame />} />
        <Route path="/privacidad" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}
