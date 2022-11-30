import { Routes, Route } from 'react-router-dom';
import SingUp from './pages/singUp/singUp';
import SingIn from './pages/singIn/SingIn';
import Home from './pages/Home';
import Navbar from './components/Navbar';

function Routing() {
  return (
    <Routes>
      <Route path="/singUp" element={<SingUp />} />
      <Route path="/login" element={<SingIn />} />
      <Route element={<Navbar />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default Routing;
