import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CreateOrder from './pages/CreateOrder';
import Tracking from './pages/Tracking';
import Orders from './pages/Orders';
import Deliveries from './pages/Deliveries';
import Calendar from './pages/Calendar';
import AboutUs from './pages/AboutUs';
import Settings from './pages/Settings';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-order" element={<CreateOrder />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/deliveries" element={<Deliveries />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
  );
}

export default App;
