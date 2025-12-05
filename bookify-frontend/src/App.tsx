import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";

import { Dashboard } from "./pages/Dashboard";
import { Hotels } from "./pages/Hotels";
import { Rooms } from "./pages/Rooms";
import { Customers } from "./pages/Customers";
import { Bookings } from "./pages/Bookings";
import { Wizard } from "./pages/BookingWizard";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/hotels" element={<Hotels />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/bookings" element={<Bookings />} />

          <Route path="/wizard" element={<Wizard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
