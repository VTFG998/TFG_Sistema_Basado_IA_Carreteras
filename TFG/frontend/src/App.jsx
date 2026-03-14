import { Routes, Route } from 'react-router-dom';
import FirstView from './components/FirstView';
import SecondView from './components/SecondView';
import ThirdView from './components/ThirdView';
import './index.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<FirstView />} />
      <Route path="/tramos" element={<SecondView />} />
      <Route path="/auscultaciones" element={<ThirdView />} />
    </Routes>
  );
}

export default App;
