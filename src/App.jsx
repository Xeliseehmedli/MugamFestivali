import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import About from "./about";
import Registration from "./Registration";
import FutureEvents from "./Future-events";
import MugamAlamiHomePage from "./MugamAlamiHomePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/events" element={<FutureEvents />} />
        <Route path="/mugam" element={<MugamAlamiHomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
