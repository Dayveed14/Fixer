import { BrowserRouter, Routes, Route  } from 'react-router-dom';
import "./components/css/App.css";
// import PrivateRoutes from "./components/PrivateRoutes";
// import UserPrivateRoutes from "./components/UserPrivateRoutes";
import Home from "./components/Home"
import Diagnosis from "./components/Diagnosis"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/diagnosis" element={<Diagnosis />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;