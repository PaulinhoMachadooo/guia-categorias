import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Categories from "./pages/Categories";
import CategoryDetail from "./pages/CategoryDetail";
import ComercioDetail from "./pages/ComercioDetail";

import TagManager from "react-gtm-module";
import CategoryComida from "./pages/CategoryComida";
const tagManagerArgs = {
  gtmId: "<ID do GTM tipo (GTM-XXXXXXX)>",
};
TagManager.initialize(tagManagerArgs);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Categories />} />
        <Route path="/categoria/:id" element={<CategoryDetail />} />
        <Route path="/comercio/:id" element={<ComercioDetail />} />
        <Route path="/comidas/:id" element={<CategoryComida />} />
      </Routes>
    </Router>
  );
}

export default App;
