import { BrowserRouter, Routes, Route } from "react-router-dom";

import Om from "./page_om/om";
import Emp from "./emp_1/emp";
import Hor from "./Hor_1/hor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Om />} />
        <Route path="/om" element={<Om />} />
        <Route path="/emp" element={<Emp />} />
        <Route path="/hor" element={<Hor />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;