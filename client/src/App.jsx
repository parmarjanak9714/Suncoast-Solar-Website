
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Residential from "./pages/Residential";
import Commercial from "./pages/Commercial";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/residential-solar"
          element={<Residential />}
        />
        <Route
          path="/commercial-solar"
          element={<Commercial />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
