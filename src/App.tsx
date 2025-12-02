import { BrowserRouter as Router, Routes, Route } from "react-router";
import NotFound from "./pages/OtherPage/NotFound";
import Users from "./pages/Users";
import Fields from "./pages/Fields";
import MapView from "./pages/MapView";

import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Home />} />

            {/* Others Page */}
            <Route path="/profile" element={<Users />} />
            <Route path="/fields" element={<Fields />} />
            <Route path="/Map" element={<MapView />} />

          </Route>


          {/* Fallback Route */}
        </Routes>
      </Router>
    </>
  );
}
