import logo from './logo.svg';
import './App.css';
import { Router, Route, Routes } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import AOS from 'aos'
import 'aos/dist/aos.css';
import AosInit from './Utils/AosInit';

function App() {
  return (
    <div className="App">
      <AosInit />
      <Routes>
        <Route path='/' element={<LandingPage />} />
      </Routes>

    </div>
  );
}

export default App;
