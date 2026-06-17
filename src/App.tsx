import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import TodoPage from "./pages/TodoPage";
import TimerPage from "./pages/TimerPage";
import JournalPage from "./pages/JournalPage";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <nav
          style={{
            display: "flex",
            gap: 20,
            marginBottom: 20,
          }}
        >
          <Link to="/">计划</Link>
          <Link to="/timer">计时器</Link>
          <Link to="/journal">心得</Link>
        </nav>

        <Routes>
          <Route path="/" element={<TodoPage />} />
          <Route path="/timer" element={<TimerPage />} />
          <Route path="/journal" element={<JournalPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;