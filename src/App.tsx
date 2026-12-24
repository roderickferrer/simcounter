import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import CategoryPage from "./pages/CategoryPage";

export function App() {

  return (
   <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage/>}/>
        <Route path="/category/:id" element={<CategoryPage/>}/>
      </Routes>
    </BrowserRouter>
   </>
  )
}

export default App
