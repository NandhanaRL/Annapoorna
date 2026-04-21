// src/App.js
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Vmenu } from './Components/vmenu/vmenu';
import { Amenu } from './Components/amenu/amenu';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/viewmenu" element={<Vmenu />} />
        <Route path="/addmenu" element={<Amenu />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
